# Test Datasets for Fraud Detection System

This directory contains several CSV datasets that can be used for testing the fraud detection system locally.

## Dataset Files

### 1. sample_data.csv
- **Size**: 10 transactions
- **Purpose**: Minimal dataset for basic testing
- **Features**: Small, lightweight dataset for quick tests

### 2. enhanced_sample_data.csv
- **Size**: 200 transactions
- **Purpose**: Extended dataset with more varied data
- **Features**: More users, merchants, and transaction patterns

### 3. local_test_data.csv
- **Size**: 205 transactions
- **Purpose**: Comprehensive dataset for local development and testing
- **Features**: 
  - 200 unique users (user_001 to user_200)
  - 50 merchants (merchant_001 to merchant_050)
  - 200 devices (device_001 to device_200)
  - Various locations across India
  - Transaction amounts ranging from ₹300 to ₹6000
  - Transactions spanning from January to March 2024

### 4. fraud_test_data.csv
- **Size**: 215 transactions
- **Purpose**: Dataset including both normal and potentially fraudulent transactions
- **Features**:
  - All data from local_test_data.csv
  - 10 additional high-value transactions flagged as potentially fraudulent
  - Fraud transactions use special user IDs (fraud_user_001 to fraud_user_005)
  - Fraud transactions use special device IDs (device_f001 to device_f005)
  - High-value transactions (₹15,000 to ₹60,000) for fraud detection testing
  - Unusual timing patterns (early morning transactions) to trigger alerts

## Data Schema

All datasets follow the same schema:

| Column | Description | Example |
|--------|-------------|---------|
| txn_id | Unique transaction ID | txn_00001 |
| sender_id | User initiating the transaction | user_001 |
| receiver_id | Recipient of the transaction | merchant_001 or peer_001 |
| amount | Transaction amount in INR | 500.00 |
| timestamp | ISO format timestamp | 2024-01-15T10:30:00 |
| device_id | Device used for transaction | device_001 |
| location | Geographic location | Mumbai |

## Usage Instructions

1. **Default Loading Order**: The system will automatically load datasets in this priority:
   - fraud_test_data.csv (highest priority)
   - local_test_data.csv
   - enhanced_sample_data.csv
   - sample_data.csv (fallback)

2. **To use a specific dataset**:
   - Ensure only the desired CSV file exists in the data directory
   - Or modify the loading priority in `backend/api/router.py`

3. **Testing Fraud Detection**:
   - Use fraud_test_data.csv to test fraud detection capabilities
   - High-value transactions should trigger risk alerts
   - Check the alerts endpoint to see flagged transactions

## Generating Custom Datasets

You can create your own test datasets by following the schema above. Ensure:
- All required columns are present
- Timestamps are in ISO format
- Amounts are numeric
- Unique transaction IDs

## Example Queries for Testing

1. **Get user DNA**:
   ```
   GET /user/user_001/dna
   ```

2. **Get fraud alerts**:
   ```
   GET /alerts
   ```

3. **Get analytics**:
   ```
   GET /analytics
   ```

4. **Score a transaction**:
   ```
   POST /score_transaction
   {
     "sender_id": "user_001",
     "receiver_id": "merchant_001",
     "amount": 5000.00
   }
   ```