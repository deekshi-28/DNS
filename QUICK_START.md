# Quick Start Guide - UPI Fraud Detection System

## 🚀 Setup Instructions

### Step 1: Install Frontend Dependencies

Open a terminal in the `frontend` directory:

```bash
cd frontend
npm install
```

### Step 2: Install Backend Dependencies

Open another terminal in the `backend` directory:

```bash
cd backend
pip install -r requirements.txt
```

### Step 3: Start the Backend Server

In the backend terminal:

```bash
python main.py
```

The backend API will start at: **http://127.0.0.1:8000**

You can verify it's running by visiting: **http://127.0.0.1:8000/health**

### Step 4: Start the Frontend Development Server

In the frontend terminal:

```bash
npm run dev
```

The frontend will start at: **http://localhost:5173**

### Step 5: Access the Application

1. Open your browser and navigate to: **http://localhost:5173**
2. You'll see the landing page
3. Click **"Open Dashboard"** to access the main application

## 📊 Testing the System

### View User DNA Profile

1. Go to the "User DNA" page from the sidebar
2. Enter a user ID (e.g., `user_001` or `user_002`)
3. Click "Fetch DNA" to see the user's behavioral profile

### View Analytics

1. Navigate to the "Analytics" page
2. View fraud trends, risky merchants, and distribution charts

### View Live Alerts

1. Go to the "Live Alerts" page
2. The page will auto-refresh every 3 seconds
3. Initially, no alerts will be shown until transactions are scored

### Generate Sample Alerts (Optional)

To simulate real-time transactions and generate alerts:

1. Open a third terminal in the `backend/streaming` directory
2. Run the transaction simulator:

```bash
cd backend/streaming
python txn_stream.py
```

This will generate sample transactions and score them in real-time!

## 🔧 Troubleshooting

### VS Code CSS Warnings

The warnings about `@tailwind` directives are normal and have been suppressed with VS Code settings. If you still see them:

1. Reload VS Code window: Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
2. Type "Reload Window" and press Enter

### Backend Connection Issues

If the frontend can't connect to the backend:

1. Ensure the backend is running on port 8000
2. Check CORS settings in `backend/main.py`
3. Verify the API URL in `frontend/src/services/api.js` is `http://127.0.0.1:8000`

### Missing Dependencies

If you see import errors:

**Frontend:**
```bash
cd frontend
npm install
```

**Backend:**
```bash
cd backend
pip install -r requirements.txt
```

## 🎯 API Endpoints

- `GET /health` - Health check
- `POST /score_transaction` - Score a transaction for fraud
- `GET /alerts` - Get suspicious transactions (risk_score > 80)
- `GET /user/{user_id}/dna` - Get user behavioral profile
- `GET /analytics` - Get fraud analytics and metrics

## 📝 Notes

- The system uses sample data for demonstration
- User IDs available: `user_001`, `user_002`, `user_003`, `user_004`, `user_005`
- Merchant IDs: `merchant_001`, `merchant_002`, `merchant_003`
- Peer IDs: `peer_001`, `peer_002`

## 🎉 You're All Set!

Your Real-Time UPI Fraud Detection System is now running successfully!