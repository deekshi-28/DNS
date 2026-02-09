import hashlib
import json
from datetime import datetime

class DNACodeGenerator:
    def __init__(self, unified_dna):
        self.unified_dna = unified_dna

    def generate_code(self, user_id: str):
        dna = self.unified_dna.get_unified_dna(user_id)

        base_data = {
            "avg_send_amount": dna["send_DNA"]["avg_send_amount"],
            "frequency_score": dna["send_DNA"]["frequency_score"],
            "trust_score": dna["trust_graph"]["trust_score"],
            "time_pattern": dna["send_DNA"]["time_of_day_pattern"],
            "top_receivers": [r["id"] for r in dna["send_DNA"]["top_receivers"]],
        }

        # Convert to stable string
        dna_string = json.dumps(base_data, sort_keys=True)

        # Hash
        hash_value = hashlib.sha256(dna_string.encode()).hexdigest()

        # Keep first 8 characters
        short_hash = hash_value[:8].upper()

        dna_code = f"DNA-{user_id.upper()}-{short_hash}"
        return dna_code
