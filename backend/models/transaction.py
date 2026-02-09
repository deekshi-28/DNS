from pydantic import BaseModel
from typing import List

class Transaction(BaseModel):
    txn_id: str
    sender_id: str
    receiver_id: str
    amount: float
    timestamp: str
    device_id: str
    location: str

class FraudAlert(BaseModel):
    txn_id: str
    sender_id: str
    receiver_id: str
    amount: float
    risk_score: float
    label: str
    reason_tags: List[str]
    dna_match_score: float
    trust_score: float
    timestamp: str