import numpy as np
from typing import Dict, Any
from collections import defaultdict

class SenderDNA:
    def __init__(self):
        self.sender_data = self._initialize_sample_data()

    def _initialize_sample_data(self) -> Dict[str, Any]:
        return {
            "user_001": {
                "transactions": [
                    {"amount": 500, "timestamp": "2023-12-01T10:30:00", "receiver": "merchant_001"},
                    {"amount": 1200, "timestamp": "2023-12-02T14:15:00", "receiver": "merchant_002"},
                    {"amount": 800, "timestamp": "2023-12-03T09:45:00", "receiver": "merchant_001"},
                    {"amount": 2000, "timestamp": "2023-12-04T18:20:00", "receiver": "peer_001"},
                ]
            },
            "user_002": {
                "transactions": [
                    {"amount": 3000, "timestamp": "2023-12-01T11:20:00", "receiver": "merchant_003"},
                    {"amount": 1500, "timestamp": "2023-12-02T13:45:00", "receiver": "merchant_001"},
                    {"amount": 750, "timestamp": "2023-12-03T20:10:00", "receiver": "peer_002"},
                ]
            }
        }

    def get_sender_dna(self, sender_id: str) -> Dict[str, Any]:
        if sender_id not in self.sender_data:
            return {
                "avg_send_amount": 0,
                "frequency_score": 0,
                "time_of_day_pattern": "UNKNOWN",
                "top_receivers": [],
                "location_pattern": "UNKNOWN"
            }

        transactions = self.sender_data[sender_id]["transactions"]

        amounts = [tx["amount"] for tx in transactions]
        avg_send_amount = np.mean(amounts) if amounts else 0

        frequency_score = min(len(transactions) * 10, 100)

        hours = [int(tx["timestamp"].split("T")[1].split(":")[0]) for tx in transactions]
        if not hours:
            time_of_day_pattern = "UNKNOWN"
        elif np.mean(hours) < 12:
            time_of_day_pattern = "MORNING"
        elif np.mean(hours) < 18:
            time_of_day_pattern = "AFTERNOON"
        else:
            time_of_day_pattern = "EVENING"

        receiver_counts = defaultdict(int)
        for tx in transactions:
            receiver_counts[tx["receiver"]] += 1

        top_receivers = sorted(
            [{"id": k, "frequency": v} for k, v in receiver_counts.items()],
            key=lambda x: x["frequency"], reverse=True
        )[:5]

        return {
            "avg_send_amount": float(avg_send_amount),
            "frequency_score": frequency_score,
            "time_of_day_pattern": time_of_day_pattern,
            "top_receivers": top_receivers,
            "location_pattern": "UNKNOWN"
        }
