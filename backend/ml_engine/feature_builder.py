import numpy as np
from datetime import datetime

class FeatureBuilder:
    def __init__(self, unified_dna):
        self.unified_dna = unified_dna

    def build_features(self, sender, receiver, amount, timestamp, location):

        dna = self.unified_dna.get_unified_dna(sender)
        send_dna = dna.get("send_DNA", {})

        avg_send_amount = send_dna.get("avg_send_amount", 0)
        frequency_score = send_dna.get("frequency_score", 0)
        top_receivers = send_dna.get("top_receivers", [])

        dna_match = self.compute_dna_match_score(sender, amount)

        trust_score = dna["trust_graph"].get("trust_score", 0)

        amount_dev = abs(amount - avg_send_amount) / (avg_send_amount + 1)

        try:
            hour = datetime.fromisoformat(timestamp.replace("Z", "+00:00")).hour
            time_dev = 1.0 if (hour < 6 or hour > 22) else 0.0
        except:
            time_dev = 0.0

        top_ids = [r.get("id") for r in top_receivers]
        is_new_receiver = 0.0 if receiver in top_ids else 1.0

        if "merchant" in receiver:
            recv_cat = 1
        elif "peer" in receiver:
            recv_cat = 2
        else:
            recv_cat = 0

        return [
            dna_match / 100,
            trust_score / 100,
            amount_dev,
            time_dev,
            0.0,
            is_new_receiver,
            0.0,
            recv_cat
        ]

    def compute_dna_match_score(self, sender_id, amount):
        dna = self.unified_dna.get_unified_dna(sender_id)
        avg = dna["send_DNA"].get("avg_send_amount", 0)

        if avg == 0:
            return 50

        ratio = amount / (avg + 1)
        score = max(0, 100 - abs(1 - ratio) * 40)

        freq = dna["send_DNA"].get("frequency_score", 0)

        return (score * 0.6) + (freq * 0.4)
