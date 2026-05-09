import os
import joblib
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split
from sklearn.neighbors import NearestNeighbors
from sklearn.preprocessing import LabelEncoder

BASE_DIR = os.path.dirname(__file__)
DATA_PATH = os.path.join(BASE_DIR, "data", "Training.csv")
MODEL_DIR = os.path.join(BASE_DIR, "models")


def clean_dataset(path):
    data = pd.read_csv(path)
    data = data.loc[:, ~data.columns.str.contains("^Unnamed")]
    data = data.fillna(0)
    data.columns = [column.strip() for column in data.columns]
    return data


def main():
    os.makedirs(MODEL_DIR, exist_ok=True)
    data = clean_dataset(DATA_PATH)
    features = [column for column in data.columns if column != "prognosis"]
    x = data[features].astype(int)

    encoder = LabelEncoder()
    y = encoder.fit_transform(data["prognosis"])

    x_train, x_test, y_train, y_test = train_test_split(x, y, test_size=0.2, random_state=42, stratify=y)

    forest = RandomForestClassifier(n_estimators=300, random_state=42, class_weight="balanced", n_jobs=-1)
    forest.fit(x_train, y_train)

    predictions = forest.predict(x_test)
    print("Random Forest accuracy:", round(accuracy_score(y_test, predictions), 4))
    print(classification_report(y_test, predictions, target_names=encoder.classes_))

    similarity = NearestNeighbors(n_neighbors=5, metric="cosine")
    similarity.fit(x)

    joblib.dump(forest, os.path.join(MODEL_DIR, "disease_model.pkl"))
    joblib.dump(encoder, os.path.join(MODEL_DIR, "encoder.pkl"))
    joblib.dump(similarity, os.path.join(MODEL_DIR, "similarity_model.pkl"))
    joblib.dump(features, os.path.join(MODEL_DIR, "features.pkl"))
    joblib.dump(data[features + ["prognosis"]], os.path.join(MODEL_DIR, "case_bank.pkl"))
    print("Models saved to", MODEL_DIR)


if __name__ == "__main__":
    main()
