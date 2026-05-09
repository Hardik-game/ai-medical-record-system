import joblib

class Predictor:

    def __init__(self):

        self.model = joblib.load("../models/disease_model.pkl")
        self.encoder = joblib.load("../models/encoder.pkl")

    def predict(self, symptoms):

        prediction = self.model.predict([symptoms])

        disease = self.encoder.inverse_transform(prediction)

        return disease[0]