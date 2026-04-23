# Poshan Guardian

Poshan Guardian is an AI-powered comprehensive management system for Anganwadi centers. It brings together Parents, Anganwadi Workers (AWWs), and Supervisors onto a single platform, offering transparency, real-time tracking, and AI-driven insights to improve child nutrition and center operations.

## Features

*   **Multi-Role Dashboards**: Tailored interfaces for Parents, AWWs, and Supervisors.
*   **"Serene Scholar" UI**: A calming, professional, and accessible design aesthetic emphasizing clarity and trust.
*   **AI-Powered Insights** (via FastAPI ML Backend):
    *   **High-Risk Tracking**: Predictive analytics to identify children at risk of malnutrition based on growth data.
    *   **Center Scoring**: Automated scoring of Anganwadi centers based on performance and resource utilization.
    *   **Fraud Detection**: Anomaly detection in fund usage and inventory reporting.
    *   **Voice Dictation**: Voice-to-text functionality for easier data entry by AWWs.
    *   **Personalized Diet Plans**: AI-generated weekly diet recommendations.
*   **Offline Support**: Designed to work seamlessly even in areas with limited connectivity.

## Tech Stack

*   **Frontend**: React (Vite), TypeScript, Tailwind CSS, Recharts
*   **Backend**: Python, FastAPI
*   **Machine Learning**: Scikit-Learn, Pandas (for data processing and predictive models)

## Project Structure

*   `/src`: React frontend application source code.
*   `/ml_backend`: Python FastAPI application hosting the machine learning models.

## Getting Started

### Prerequisites

*   Node.js (v18+)
*   Python 3.10+

### Running the Frontend

1.  Navigate to the project root: `cd poshan-guardian`
2.  Install dependencies: `npm install`
3.  Start the development server: `npm run dev`

### Running the Backend

1.  Navigate to the ML backend directory: `cd ml_backend`
2.  Create a virtual environment: `python -m venv venv`
3.  Activate the environment:
    *   Windows: `venv\Scripts\activate`
    *   Mac/Linux: `source venv/bin/activate`
4.  Install dependencies: `pip install -r requirements.txt`
5.  Train the models (if needed): `python train.py`
6.  Start the FastAPI server: `uvicorn app.main:app --reload --port 8000`
