import pandas as pd

def load_data(path):

    print("Loading dataset...")

    df = pd.read_csv(path)

    print("Dataset shape:", df.shape)

    return df