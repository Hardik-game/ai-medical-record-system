from sklearn.neighbors import NearestNeighbors

class SymptomSimilarityEngine:

    def __init__(self):

        self.knn = NearestNeighbors(
            n_neighbors=3,
            metric="cosine"
        )

    def train(self, X):

        print("Training similarity engine...")

        self.knn.fit(X)

    def find_similar_cases(self, symptom_vector):

        distances, indices = self.knn.kneighbors([symptom_vector])

        return distances, indices