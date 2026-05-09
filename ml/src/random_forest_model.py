from sklearn.ensemble import RandomForestClassifier

class DiseaseClassifier:

    def __init__(self):

        self.model = RandomForestClassifier(
            n_estimators=300,
            max_depth=None,
            random_state=42,
            n_jobs=-1
        )

    def train(self, X_train, y_train):

        print("Training Random Forest model...")

        self.model.fit(X_train, y_train)

    def predict(self, symptoms):

        return self.model.predict([symptoms])

    def predict_probabilities(self, symptoms):

        return self.model.predict_proba([symptoms])