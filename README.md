# Real-Time UPI Fraud Detection System

A cutting-edge fraud detection platform that leverages Money DNA profiling and Trust Graph intelligence to identify suspicious UPI transactions in real-time.

## 🎯 Project Overview

This system detects fraudulent UPI-like transactions by analyzing behavioral patterns and relationship networks using advanced machine learning techniques. Built with a modern tech stack, it provides real-time monitoring, comprehensive analytics, and intuitive visualization.

## 🏗️ Architecture

### Frontend (React + Vite + TailwindCSS)
- **Landing Page**: Engaging hero section with clear value proposition
- **Dashboard**: Intuitive interface with sidebar navigation
- **Live Alerts**: Real-time fraud detection feed with auto-refresh
- **User DNA Profiles**: Detailed behavioral analysis for individual users
- **Analytics Dashboard**: Comprehensive charts and metrics

### Backend (FastAPI + Python)
- **Money DNA Engine**: Behavioral profiling system
- **Trust Graph Intelligence**: Relationship network analysis
- **ML Risk Scoring**: XGBoost-powered fraud prediction
- **RESTful API**: Clean, well-documented endpoints

## 🧬 Core Components

### Money DNA Engine
Analyzes user spending patterns to establish behavioral baselines:
- **Sender DNA**: Average amounts, frequency patterns, time preferences
- **Receiver DNA**: Transaction profiles, sender relationships
- **Unified DNA**: Comprehensive user behavioral fingerprint

### Trust Graph Intelligence
Maps relationship networks using NetworkX:
- **Direct Connections**: Explicit transaction history
- **Indirect Relationships**: Multi-hop network analysis
- **Trust Scoring**: Quantified relationship strength metrics

### Machine Learning Engine
XGBoost-powered fraud detection:
- **Feature Engineering**: 8-dimensional risk factors
- **Real-time Scoring**: Millisecond-latency predictions
- **Continuous Learning**: Adaptive model updates

## 🚀 Key Features

### Real-time Monitoring
- Live transaction scoring
- Instant fraud alerts
- Continuous system health checks

### Advanced Analytics
- Fraud trend visualization
- Risk distribution analysis
- Merchant risk profiling

### User-centric Design
- Intuitive dashboard interface
- Responsive layout for all devices
- Interactive data visualizations

## 📊 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | System status check |
| `/score_transaction` | POST | Fraud risk assessment |
| `/alerts` | GET | Suspicious transaction feed |
| `/user/{id}/dna` | GET | User behavioral profile |
| `/analytics` | GET | Fraud metrics and trends |

## 🛠️ Technology Stack

### Frontend
- **React 18** with **Vite** for blazing-fast development
- **TailwindCSS** for modern, responsive UI
- **Recharts** for data visualization
- **React Router** for client-side navigation

### Backend
- **FastAPI** for high-performance API
- **XGBoost** for machine learning
- **NetworkX** for graph analysis
- **Pydantic** for data validation

## 📁 Project Structure

```
DNS/
├── frontend/                 # React + Vite + Tailwind frontend
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API service layer
│   │   ├── styles/          # Global styles
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
└── backend/                 # FastAPI backend
    ├── main.py
    ├── dna_engine/
    │   ├── __init__.py
    │   ├── sender_dna.py
    │   ├── receiver_dna.py
    │   ├── trust_graph.py
    │   └── unified_dna.py
    ├── ml_engine/
    │   ├── __init__.py
    │   ├── feature_builder.py
    │   ├── train_model.py
    │   └── model_loader.py
    ├── utils/
    │   ├── __init__.py
    │   └── helpers.py
    ├── models/
    │   ├── __init__.py
    │   └── transaction.py
    ├── data/
    │   └── sample_data.csv
    ├── streaming/
    │   ├── __init__.py
    │   └── txn_stream.py
    └── requirements.txt
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Python (v3.8 or higher)
- npm or yarn

### Installation

1. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

2. **Backend Setup**:
   ```bash
   cd backend
   pip install -r requirements.txt
   python main.py
   ```

### Running the Application
1. Start the backend server (http://localhost:8000)
2. Start the frontend development server (http://localhost:5173)
3. Access the dashboard at http://localhost:5173/dashboard

### Streaming Simulation
To simulate real-time transaction streaming:
```bash
cd backend/streaming
python txn_stream.py
```

## 🧪 Development

### Frontend Development
- Component-based architecture
- Responsive design with TailwindCSS
- API service layer for backend communication

### Backend Development
- Modular engine design
- RESTful API endpoints
- Extensible ML pipeline

## 📈 Future Enhancements
- Real-time streaming integration
- Advanced anomaly detection algorithms
- Multi-language support
- Mobile-responsive design enhancements

## 🤝 Contributing
1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments
- XGBoost team for the excellent ML library
- NetworkX community for graph analysis tools
- React and FastAPI communities for outstanding frameworks