import numpy as np
from typing import Dict, Any
from collections import defaultdict

class ReceiverDNA:
    def __init__(self):
        self.receiver_data = self._initialize_sample_data()

    def _initialize_sample_data(self) -> Dict[str, Any]:
        return {
            "merchant_001": {
                "transactions": [
                    {"amount": 500, "timestamp": "2023-12-01T10:30:00", "sender": "user_001"},
                    {"amount": 1500, "timestamp": "2023-12-02T13:45:00", "sender": "user_002"},
                    {"amount": 300, "timestamp": "2023-12-03T11:15:00", "sender": "user_003"},
                ]
            }
        }

    def get_receiver_dna(self, receiver_id: str) -> Dict[str, Any]:
        if receiver_id not in self.receiver_data:
            return {
                "avg_receive_amount": 0,
                "main_senders": [],
                "pattern_type": "LOW_VALUE",
                "receive_time_pattern": "UNKNOWN"
            }

        transactions = self.receiver_data[receiver_id]["transactions"]

        amounts = [tx["amount"] for tx in transactions]
        avg_receive_amount = np.mean(amounts) if amounts else 0

        sender_counts = defaultdict(int)
        for tx in transactions:
            sender_counts[tx["sender"]] += 1

        main_senders = sorted(
            [{"id": k, "frequency": v} for k, v in sender_counts.items()],
            key=lambda x: x["frequency"], reverse=True
        )[:5]

        return {
            "avg_receive_amount": float(avg_receive_amount),
            "main_senders": main_senders,
            "pattern_type": "LOW_VALUE",
            "receive_time_pattern": "UNKNOWN"
        }
