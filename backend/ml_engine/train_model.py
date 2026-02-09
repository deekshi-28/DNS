import pandas as pd
import xgboost as xgb
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
import joblib
import os

from dna_engine.sender_dna import SenderDNA
from dna_engine.receiver_dna import ReceiverDNA
from dna_engine.trust_graph import TrustGraph
from dna_engine.unified_dna import UnifiedDNA

from ml_engine.feature_builder import FeatureBuilder


def build_feature_dataframe(df):

    sender = SenderDNA()
    receiver = ReceiverDNA()
    trust = TrustGraph()

    unified = UnifiedDNA(sender, receiver, trust)
    fb = FeatureBuilder(unified)

    feature_rows = []

    for _, row in df.iterrows():
        features = fb.build_features(
            row["sender_id"],
            row["receiver_id"],
            float(row["amount"]),
            row["timestamp"],
            row["location"]
        )
        feature_rows.append(features)

    return pd.DataFrame(feature_rows, columns=[
        "dna_match_score",
        "trust_score",
        "amount_deviation",
        "time_deviation",
        "location_deviation",
        "is_new_receiver",
        "velocity",
        "receiver_category"
    ])


def train_xgboost_model():

    data_path = os.path.join("data", "enhanced_sample_data.csv")
    df = pd.read_csv(data_path)

    print("Building features...")
    feature_df = build_feature_dataframe(df)

    feature_df["label"] = (df["amount"] > 3000).astype(int)

    X = feature_df.drop(columns=["label"])
    y = feature_df["label"]

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

    model = xgb.XGBClassifier(n_estimators=150, max_depth=6)
    model.fit(X_train, y_train)

    preds = model.predict(X_test)

    print("Accuracy:", accuracy_score(y_test, preds))
    print(classification_report(y_test, preds))

    joblib.dump(model, "models/fraud_detection_model.pkl")
    print("\nModel saved successfully!")


if __name__ == "__main__":
    train_xgboost_model()
