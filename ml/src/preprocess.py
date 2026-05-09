from sklearn.preprocessing import LabelEncoder

def preprocess_data(df):

    print("Preprocessing dataset...")

    X = df.drop("prognosis", axis=1)
    y = df["prognosis"]

    encoder = LabelEncoder()

    y_encoded = encoder.fit_transform(y)

    return X, y_encoded, encoder