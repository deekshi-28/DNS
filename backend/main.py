from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import numpy as np
import uuid
import os
from datetime import datetime, timedelta
import logging

# ------------------------------
# LOGGING
# ------------------------------
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("moneydna")

# ------------------------------
# IMPORT INTERNAL MODULES
# ------------------------------
from dna_engine.sender_dna import SenderDNA
from dna_engine.receiver_dna import ReceiverDNA
from dna_engine.trust_graph import TrustGraph
from dna_engine.unified_dna import UnifiedDNA

from ml_engine.feature_builder import FeatureBuilder
from ml_engine.model_loader import ModelLoader

# ------------------------------
# FASTAPI APP
# ------------------------------
app = FastAPI(title="UPI Fraud Detection API", version="2.0.0")

# ------------------------------
# CORS FOR FRONTEND
# ------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------------------
# INITIALIZE COMPONENTS
# ------------------------------
sender_dna = SenderDNA()
receiver_dna = ReceiverDNA()
trust_graph = TrustGraph()

unified_dna = UnifiedDNA(sender_dna, receiver_dna, trust_graph)
feature_builder = FeatureBuilder(unified_dna)
model_loader = ModelLoader()

alerts_storage = []
analytics_cache = None
last_analytics_time = None

# ------------------------------
# LOAD CSV DATA ON STARTUP
# ------------------------------
def load_real_data():
    try:
        csv_path = os.path.join(os.path.dirname(__file__), "data", "sample_data.csv")
        df = pd.read_csv(csv_path)
        logger.info(f"[DATA] Loaded {len(df)} real transactions")
        return df
    except Exception as e:
        logger.error(f"[ERROR] Failed to load dataset: {e}")
        return pd.DataFrame()

real_transactions_df = load_real_data()

# ------------------------------
# SAFE RISK PREDICTION WRAPPER
# ------------------------------
def safe_predict_risk(features):
    """Ensures model always returns a valid risk score (0–100)"""
    try:
        risk = model_loader.predict_risk(features)
        risk = float(risk)

        if np.isnan(risk) or np.isinf(risk):
            raise ValueError("Invalid risk value")

        return int(max(0, min(100, risk)))

    except Exception as e:
        logger.warning(f"[MODEL WARNING] {e} — using fallback")

        dna_match = features[0] * 100
        trust = features[1] * 100
        amt_dev = features[2]

        fallback = (100 - dna_match) * 0.4 + (100 - trust) * 0.3 + min(50, amt_dev * 50) * 0.3
        return int(max(0, min(100, fallback)))

# ------------------------------
# REQUEST MODEL
# ------------------------------
class Transaction(BaseModel):
    txn_id: str
    sender_id: str
    receiver_id: str
    amount: float
    timestamp: str
    device_id: str
    location: str

# ------------------------------
# ROUTES
# ------------------------------

@app.get("/")
def root():
    return {"message": "MoneyDNA Backend Running"}

@app.get("/health")
def health():
    return {"status": "OK"}

# ------------------------------
# SCORE SINGLE TRANSACTION
# ------------------------------
@app.post("/score_transaction")
async def score_transaction(txn: Transaction):

    features = feature_builder.build_features(
        txn.sender_id,
        txn.receiver_id,
        txn.amount,
        txn.timestamp,
        txn.location
    )

    risk_score = safe_predict_risk(features)
    dna_match = feature_builder.compute_dna_match_score(txn.sender_id, txn.amount)
    trust_score = trust_graph.compute_trust_score(txn.sender_id, txn.receiver_id)

    base_credit = 750
    penalty = (risk_score / 100) * 200
    credit_score = int(max(300, min(850, base_credit - penalty + np.random.randint(-20, 20))))

    label = "HIGH_RISK" if risk_score > 90 else "MEDIUM_RISK" if risk_score > 70 else "LOW_RISK"

    reason_tags = []
    if dna_match < 30: reason_tags.append("UNUSUAL_SPENDING_PATTERN")
    if trust_score < 50: reason_tags.append("LOW_TRUST_SCORE")
    if txn.amount > 50000: reason_tags.append("HIGH_AMOUNT_TRANSACTION")

    if risk_score > 80:
        alerts_storage.append({
            "txn_id": txn.txn_id,
            "sender_id": txn.sender_id,
            "receiver_id": txn.receiver_id,
            "amount": txn.amount,
            "risk_score": risk_score,
            "credit_score": credit_score,
            "label": label,
            "reason_tags": reason_tags,
            "dna_match_score": dna_match,
            "trust_score": trust_score,
            "timestamp": txn.timestamp
        })

    return {
        "risk_score": risk_score,
        "credit_score": credit_score,
        "label": label,
        "reason_tags": reason_tags
    }

# ------------------------------
# GET ALL ALERTS
# ------------------------------
@app.get("/alerts")
def get_alerts():
    return alerts_storage[::-1]

# ------------------------------
# USER DNA
# ------------------------------
@app.get("/user/{user_id}/dna")
def get_user_dna(user_id: str):
    return unified_dna.get_unified_dna(user_id)

# ------------------------------
# BULK INGEST TRANSACTIONS
# ------------------------------
@app.post("/ingest_and_score_all")
async def ingest_and_score_all(limit: int = 0):
    global alerts_storage
    if len(real_transactions_df) == 0:
        return {"status": "no_data"}

    processed = 0

    for _, row in real_transactions_df.iterrows():

        if limit and processed >= limit:
            break

        txn = Transaction(
            txn_id=str(row.get("txn_id", uuid.uuid4())),
            sender_id=row["sender_id"],
            receiver_id=row["receiver_id"],
            amount=float(row["amount"]),
            timestamp=row["timestamp"],
            device_id=row.get("device_id", "unknown"),
            location=row.get("location", "unknown")
        )

        features = feature_builder.build_features(
            txn.sender_id, txn.receiver_id, txn.amount, txn.timestamp, txn.location
        )

        risk_score = safe_predict_risk(features)

        if risk_score > 80:
            alerts_storage.append({
                "txn_id": txn.txn_id,
                "sender_id": txn.sender_id,
                "receiver_id": txn.receiver_id,
                "amount": txn.amount,
                "risk_score": risk_score,
                "timestamp": txn.timestamp
            })

        processed += 1

    logger.info(f"[BULK] Processed={processed}, Alerts={len(alerts_storage)}")

    return {"processed": processed, "alerts": len(alerts_storage)}

# ------------------------------
# ANALYTICS ENDPOINT
# ------------------------------
@app.get("/analytics")
def analytics():

    total_transactions = len(real_transactions_df)
    suspicious = len(alerts_storage)

    # Fraud trend by hour
    hourly = []
    counts = {}

    for alert in alerts_storage:
        hour = pd.to_datetime(alert["timestamp"]).hour
        k = f"{hour:02d}:00"
        counts[k] = counts.get(k, 0) + 1

    for h in range(24):
        k = f"{h:02d}:00"
        hourly.append({
            "hour": k,
            "fraud_count": counts.get(k, 0)
        })

    # Risky merchants
    merchant_scores = {}

    for alert in alerts_storage:
        r = alert["receiver_id"]
        if "merchant" in r:
            merchant_scores.setdefault(r, []).append(alert["risk_score"])

    risky_merchants = [
        {"merchant_id": m, "risk_score": int(sum(v)/len(v))}
        for m, v in merchant_scores.items()
    ]

    risky_merchants = sorted(risky_merchants, key=lambda x: x["risk_score"], reverse=True)[:3]

    fraud_distribution = [
        {"level": "High", "count": len([a for a in alerts_storage if a["risk_score"] >= 90])},
        {"level": "Medium", "count": len([a for a in alerts_storage if 80 <= a["risk_score"] < 90])},
        {"level": "Low", "count": len([a for a in alerts_storage if a["risk_score"] < 80])},
    ]

    return {
        "total_transactions": total_transactions,
        "suspicious_transactions": suspicious,
        "hourly_fraud_trend": hourly,
        "risky_merchants": risky_merchants,
        "fraud_distribution": fraud_distribution
    }


# ------------------------------
# RUN SERVER
# ------------------------------
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
