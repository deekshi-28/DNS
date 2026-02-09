import asyncio
import aiohttp
import json
import random
from datetime import datetime, timedelta
from typing import List, Dict
from utils.helpers import generate_transaction_id

# Sample users and merchants
SAMPLE_USERS = [f"user_{i:03d}" for i in range(1, 101)]
SAMPLE_MERCHANTS = [f"merchant_{i:03d}" for i in range(1, 51)]
SAMPLE_PEERS = [f"peer_{i:03d}" for i in range(1, 31)]

# Sample locations
LOCATIONS = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Pune", "Ahmedabad"]

# Sample device IDs
DEVICE_IDS = [f"device_{i:04d}" for i in range(1, 1001)]

def generate_sample_transaction() -> Dict:
    """Generate a sample transaction"""
    # Randomly select sender (90% users, 10% peers)
    if random.random() < 0.9:
        sender = random.choice(SAMPLE_USERS)
    else:
        sender = random.choice(SAMPLE_PEERS)
    
    # Randomly select receiver (80% merchants, 20% peers)
    if random.random() < 0.8:
        receiver = random.choice(SAMPLE_MERCHANTS)
    else:
        receiver = random.choice(SAMPLE_PEERS)
    
    # Generate amount (log-normal distribution for realism)
    amount = round(random.lognormvariate(8, 1), 2)
    
    # Generate timestamp (within last 24 hours)
    now = datetime.now()
    past_time = now - timedelta(seconds=random.randint(0, 86400))
    timestamp = past_time.isoformat()
    
    # Select random location and device
    location = random.choice(LOCATIONS)
    device_id = random.choice(DEVICE_IDS)
    
    return {
        "txn_id": generate_transaction_id(),
        "sender_id": sender,
        "receiver_id": receiver,
        "amount": amount,
        "timestamp": timestamp,
        "device_id": device_id,
        "location": location
    }

async def send_transaction(session: aiohttp.ClientSession, transaction: Dict, api_url: str):
    """Send transaction to the fraud detection API"""
    try:
        async with session.post(f"{api_url}/score_transaction", json=transaction) as response:
            if response.status == 200:
                result = await response.json()
                print(f"Transaction {transaction['txn_id']} scored: {result['risk_score']:.2f}")
                return result
            else:
                print(f"Error sending transaction {transaction['txn_id']}: {response.status}")
                return None
    except Exception as e:
        print(f"Exception sending transaction {transaction['txn_id']}: {str(e)}")
        return None

async def stream_transactions(api_url: str = "http://127.0.0.1:8000", tps: int = 100):
    """Stream transactions to the fraud detection API"""
    async with aiohttp.ClientSession() as session:
        while True:
            # Generate and send batch of transactions
            tasks = []
            for _ in range(tps):
                transaction = generate_sample_transaction()
                task = send_transaction(session, transaction, api_url)
                tasks.append(task)
            
            # Wait for all transactions in batch to complete
            results = await asyncio.gather(*tasks)
            
            # Print summary
            high_risk_count = sum(1 for r in results if r and r['risk_score'] > 80)
            print(f"Batch sent: {tps} transactions, High risk: {high_risk_count}")
            
            # Wait before sending next batch (adjust for desired TPS)
            await asyncio.sleep(1)

if __name__ == "__main__":
    print("Starting transaction stream simulation...")
    print("Press Ctrl+C to stop")
    
    try:
        # Run the streaming simulation
        asyncio.run(stream_transactions(tps=100))
    except KeyboardInterrupt:
        print("\nStreaming stopped by user")