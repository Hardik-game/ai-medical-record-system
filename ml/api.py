import os
import joblib
import numpy as np
import pandas as pd
from flask import Flask, jsonify, request
from flask_cors import CORS

BASE_DIR = os.path.dirname(__file__)
MODEL_DIR = os.path.join(BASE_DIR, "models")
DATA_DIR = os.path.join(BASE_DIR, "data")

app = Flask(__name__)
CORS(app)

model = joblib.load(os.path.join(MODEL_DIR, "disease_model.pkl"))
encoder = joblib.load(os.path.join(MODEL_DIR, "encoder.pkl"))
similarity_model = joblib.load(os.path.join(MODEL_DIR, "similarity_model.pkl"))
features = joblib.load(os.path.join(MODEL_DIR, "features.pkl"))
case_bank = joblib.load(os.path.join(MODEL_DIR, "case_bank.pkl"))

PRECAUTIONS = {
    "Fungal infection": ["Keep skin dry", "Avoid sharing towels", "Consult a dermatologist"],
    "Allergy": ["Avoid known triggers", "Use prescribed antihistamines", "Seek help for breathing issues"],
    "Diabetes": ["Monitor glucose", "Follow meal planning", "Exercise regularly"],
    "Hypertension": ["Reduce salt", "Track BP", "Follow medication schedule"],
    "Common Cold": ["Hydrate", "Rest", "Use steam inhalation"],
    "Pneumonia": ["Get medical evaluation", "Complete antibiotics if prescribed", "Monitor oxygen levels"],
}


def vectorize(symptoms):
    normalized = {str(item).strip().lower().replace(" ", "_") for item in symptoms}
    return np.array([1 if feature.lower() in normalized else 0 for feature in features])


def default_precautions(disease):
    return PRECAUTIONS.get(disease, ["Consult a qualified doctor", "Stay hydrated", "Track symptoms for changes"])


@app.get("/health")
def health():
    return jsonify({"status": "ok", "features": len(features)})


@app.post("/predict")
def predict():
    payload = request.get_json(force=True)
    symptoms = payload.get("symptoms", [])
    if not symptoms:
        return jsonify({"message": "symptoms are required"}), 400

    vector = vectorize(symptoms)
    predicted = model.predict([vector])[0]
    disease = encoder.inverse_transform([predicted])[0]
    probabilities = model.predict_proba([vector])[0]
    confidence = float(np.max(probabilities))

    return jsonify({
        "predicted_disease": disease,
        "confidence": confidence,
        "precautions": default_precautions(disease),
    })


@app.post("/similarity")
def similarity():
    payload = request.get_json(force=True)
    vector = vectorize(payload.get("symptoms", []))
    distances, indices = similarity_model.kneighbors([vector], n_neighbors=min(5, len(case_bank)))
    cases = []
    for distance, index in zip(distances[0], indices[0]):
        row = case_bank.iloc[int(index)]
        active_symptoms = [feature for feature in features if row[feature] == 1][:8]
        cases.append({
            "disease": row["prognosis"],
            "similarity": float(max(0, 1 - distance)),
            "symptoms": active_symptoms,
        })
    return jsonify({"similar_cases": cases, "similarity_scores": [case["similarity"] for case in cases]})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("FLASK_PORT", "5001")), debug=os.getenv("FLASK_DEBUG") == "1")
