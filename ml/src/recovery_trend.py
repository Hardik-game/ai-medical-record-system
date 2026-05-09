import numpy as np
from sklearn.linear_model import LinearRegression

class RecoveryTrendAnalyzer:

    def __init__(self):

        self.model = LinearRegression()

    def train(self, days, symptom_severity):

        days = np.array(days).reshape(-1,1)

        self.model.fit(days, symptom_severity)

    def predict_next(self, day):

        return self.model.predict([[day]])