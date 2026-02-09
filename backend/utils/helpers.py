import uuid
from datetime import datetime
from typing import Dict, Any

def generate_transaction_id() -> str:
    """Generate a unique transaction ID"""
    return f"txn_{uuid.uuid4().hex[:8]}"

def parse_timestamp(timestamp_str: str) -> datetime:
    """Parse timestamp string to datetime object"""
    try:
        return datetime.fromisoformat(timestamp_str.replace("Z", "+00:00"))
    except ValueError:
        return datetime.now()

def format_currency(amount: float) -> str:
    """Format amount as currency string"""
    return f"₹{amount:,.2f}"

def calculate_time_difference(timestamp1: str, timestamp2: str) -> float:
    """Calculate time difference in seconds between two timestamps"""
    dt1 = parse_timestamp(timestamp1)
    dt2 = parse_timestamp(timestamp2)
    return abs((dt1 - dt2).total_seconds())

def is_suspicious_amount(amount: float, threshold: float = 50000) -> bool:
    """Check if amount is above suspicious threshold"""
    return amount > threshold

def get_hour_from_timestamp(timestamp: str) -> int:
    """Extract hour from timestamp"""
    dt = parse_timestamp(timestamp)
    return dt.hour

def is_night_time(hour: int) -> bool:
    """Check if hour is considered night time (before 6 AM or after 10 PM)"""
    return hour < 6 or hour > 22

def normalize_score(score: float, max_value: float = 100) -> float:
    """Normalize score to 0-1 range"""
    return max(0, min(1, score / max_value))