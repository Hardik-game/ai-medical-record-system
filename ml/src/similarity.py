from sklearn.neighbors import NearestNeighbors

class SymptomSimilarity:

    def __init__(self):
        self.knn = NearestNeighbors(
            n_neighbors=3,
            metric="cosine"
        )

    def fit(self, X):
        self.knn.fit(X)

    def find_similar(self, vector):
        distances, indices = self.knn.kneighbors([vector])
        return distances, indices