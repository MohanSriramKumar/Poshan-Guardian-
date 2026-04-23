import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier, IsolationForest
import pickle
import os

def train_malnutrition_model():
    print("Training Malnutrition Risk Model (RandomForest)...")
    # Synthetic Data Generation
    np.random.seed(42)
    n_samples = 1000
    
    data = pd.DataFrame({
        'age': np.random.randint(6, 60, n_samples),
        'weight': np.random.uniform(5.0, 20.0, n_samples),
        'height': np.random.uniform(60.0, 110.0, n_samples),
        'muac': np.random.uniform(10.0, 16.0, n_samples),
        'diet_score': np.random.uniform(1.0, 10.0, n_samples),
        'illness_history': np.random.choice([0, 1], n_samples),
        'attendance_rate': np.random.uniform(30.0, 100.0, n_samples)
    })
    
    # Simple heuristic to create target variable
    def determine_risk(row):
        score = 0
        if row['muac'] < 11.5: score += 3
        elif row['muac'] < 12.5: score += 1
        
        if row['diet_score'] < 4: score += 2
        if row['illness_history'] == 1: score += 1
        if row['attendance_rate'] < 50: score += 1
        
        if score >= 4: return 2 # High
        elif score >= 2: return 1 # Medium
        return 0 # Low

    data['risk_level'] = data.apply(determine_risk, axis=1)
    
    X = data.drop('risk_level', axis=1)
    y = data['risk_level']
    
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X, y)
    
    os.makedirs('models', exist_ok=True)
    with open('models/rf_model.pkl', 'wb') as f:
        pickle.dump(model, f)
    print("Saved -> models/rf_model.pkl")

def train_anomaly_model():
    print("Training Fund Anomaly Model (IsolationForest)...")
    np.random.seed(42)
    n_samples = 500
    
    # Normal spending patterns
    beneficiaries = np.random.randint(20, 100, n_samples)
    fund_allocated = beneficiaries * np.random.uniform(150, 200, n_samples)
    # Most use exactly what allocated +- 5%
    fund_used = fund_allocated * np.random.uniform(0.95, 1.05, n_samples)
    
    # Inject anomalies (overspending massively or underspending completely)
    anomalies_idx = np.random.choice(n_samples, 25, replace=False)
    fund_used[anomalies_idx] = fund_allocated[anomalies_idx] * np.random.uniform(1.5, 3.0, 25)
    
    data = pd.DataFrame({
        'fund_allocated': fund_allocated,
        'fund_used': fund_used,
        'beneficiaries': beneficiaries
    })
    
    model = IsolationForest(contamination=0.05, random_state=42)
    model.fit(data)
    
    os.makedirs('models', exist_ok=True)
    with open('models/if_model.pkl', 'wb') as f:
        pickle.dump(model, f)
    print("Saved -> models/if_model.pkl")

if __name__ == "__main__":
    train_malnutrition_model()
    train_anomaly_model()
    print("Training complete!")
