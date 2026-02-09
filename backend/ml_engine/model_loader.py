import numpy as np
import xgboost as xgb
from typing import List

class ModelLoader:
    def __init__(self):
        # In a real implementation, we would load a trained model
        # For demo, we'll simulate a model with random weights
        self.model = self._initialize_dummy_model()
    
    def _initialize_dummy_model(self):
        """Initialize a dummy model for demonstration"""
        # Create a simple XGBoost classifier with random weights
        # In reality, this would be loaded from a trained model file
        return None  # We'll use a heuristic approach instead
    
    def predict_risk(self, features: List[float]) -> float:
        """Predict risk score using the model"""
        # In a real implementation, we would use:
        # prediction = self.model.predict(xgb.DMatrix([features]))[0]
        
        # For demo, we'll use a heuristic approach based on features
        # This simulates what a trained model might do
        dna_match_score = features[0] * 100  # De-normalize
        trust_score = features[1] * 100      # De-normalize
        amount_deviation = features[2]
        time_deviation = features[3]
        is_new_receiver = features[5]
        
        # Heuristic risk calculation
        # High DNA mismatch increases risk
        risk_from_dna = max(0, 100 - dna_match_score) * 0.3
        
        # Low trust increases risk
        risk_from_trust = max(0, 100 - trust_score) * 0.25
        
        # High amount deviation increases risk
        risk_from_amount = amount_deviation * 20  # Scale up
        
        # Unusual time increases risk
        risk_from_time = time_deviation * 15
        
        # New receiver increases risk
        risk_from_receiver = is_new_receiver * 20
        
        # Combine all risk factors
        total_risk = (
            risk_from_dna + 
            risk_from_trust + 
            risk_from_amount + 
            risk_from_time + 
            risk_from_receiver
        )
        
        # Add some randomness to make it more realistic
        import random
        total_risk += random.uniform(-5, 5)
        
        # Ensure risk is between 0 and 100
        return max(0, min(100, total_risk))