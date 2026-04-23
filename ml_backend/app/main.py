from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import pickle
import numpy as np
import re
import os

app = FastAPI(title="Poshan Guardian ML API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load Models Safely
rf_model = None
if_model = None
try:
    with open('models/rf_model.pkl', 'rb') as f:
        rf_model = pickle.load(f)
    with open('models/if_model.pkl', 'rb') as f:
        if_model = pickle.load(f)
except FileNotFoundError:
    print("Warning: Models not found. Run train.py first.")

# --- Pydantic Schemas ---
class MalnutritionInput(BaseModel):
    age: int
    weight: float
    height: float
    muac: float
    diet_score: float
    illness_history: int
    attendance_rate: float

class DietInput(BaseModel):
    age: int
    weight: float
    risk_level: str
    food_availability: List[str]
    allergies: List[str]

class VoiceInput(BaseModel):
    text: str

class CenterInput(BaseModel):
    malnutrition_rate: float
    attendance_rate: float
    stock_availability: float
    fund_utilization: float
    activity_completion: float

class FundInput(BaseModel):
    fund_allocated: float
    fund_used: float
    beneficiaries: int

# --- Endpoints ---

@app.post("/predict/malnutrition")
def predict_malnutrition(data: MalnutritionInput):
    if not rf_model:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
    input_data = np.array([[
        data.age, data.weight, data.height, data.muac,
        data.diet_score, data.illness_history, data.attendance_rate
    ]])
    
    prediction = rf_model.predict(input_data)[0]
    probabilities = rf_model.predict_proba(input_data)[0]
    
    risk_map = {0: "Low", 1: "Medium", 2: "High"}
    risk_level = risk_map[prediction]
    confidence = float(max(probabilities))
    
    reasons = []
    if data.muac < 12.5: reasons.append("Low MUAC")
    if data.diet_score < 4: reasons.append("Poor diet score")
    if data.illness_history == 1: reasons.append("Recent illness")
    if data.attendance_rate < 50: reasons.append("Low attendance")
    
    return {
        "risk_level": risk_level,
        "confidence": round(confidence, 2),
        "reason": ", ".join(reasons) if reasons else "Normal vital signs"
    }

@app.post("/recommend/diet")
def recommend_diet(data: DietInput):
    # Model 2: Rule + ML hybrid mapping logic
    diet_plan = []
    nutrient_focus = "General Maintenance"
    calorie_target = "1200 kcal"
    
    if data.risk_level in ["Medium", "High"]:
        calorie_target = "1500 kcal"
        nutrient_focus = "Protein & Iron Heavy"
        diet_plan = [
            "Morning: Milk + Boiled Egg (Protein)",
            "Lunch: Ragi Mudde / Dal Khichdi (Iron + Carbs)",
            "Snack: Roasted Chana / Groundnut Chikki",
            "Dinner: Green leaf dal + Rice"
        ]
    else:
        diet_plan = [
            "Morning: Milk + Poha/Upma",
            "Lunch: Rice + Dal + Veg Sabzi",
            "Snack: Seasonal Fruit",
            "Dinner: Roti + Dal"
        ]
    
    return {
        "diet_plan": diet_plan,
        "nutrient_focus": nutrient_focus,
        "calorie_target": calorie_target
    }

@app.post("/parse/voice")
def parse_voice(data: VoiceInput):
    # Model 3: NLP parsing via RegEx Entities
    text = data.text.lower()
    
    weight_match = re.search(r"weight\s*(\d+\.?\d*)", text)
    height_match = re.search(r"height\s*(\d+\.?\d*)", text)
    muac_match = re.search(r"muac\s*(\d+\.?\d*)", text)
    
    return {
        "weight": float(weight_match.group(1)) if weight_match else None,
        "height": float(height_match.group(1)) if height_match else None,
        "muac": float(muac_match.group(1)) if muac_match else None
    }

@app.post("/predict/center-score")
def score_center(data: CenterInput):
    # Model 4: Weighted Linear Aggregation
    weights = {
        "mal": 0.30, # inverted (lower is better, assuming inverse normalized outside)
        "att": 0.25,
        "stk": 0.15,
        "fnd": 0.20,
        "act": 0.10
    }
    
    mal_score = (100 - data.malnutrition_rate) # Assuming rate is 0-100 percentage
    score = (
        (mal_score * weights["mal"]) +
        (data.attendance_rate * weights["att"]) +
        (data.stock_availability * weights["stk"]) +
        (data.fund_utilization * weights["fnd"]) +
        (data.activity_completion * weights["act"])
    )
    
    if score >= 80: ranking = "Top"
    elif score >= 60: ranking = "Average"
    else: ranking = "Low"
    
    issues = []
    if mal_score < 70: issues.append("High malnutrition rate")
    if data.attendance_rate < 50: issues.append("Low attendance")
    
    return {
        "score": round(score, 1),
        "ranking": ranking,
        "issues": issues
    }

@app.post("/detect/fraud")
def detect_fraud(data: FundInput):
    # Model 5: Isolation Forest
    if not if_model:
        raise HTTPException(status_code=500, detail="Model not loaded")
        
    input_data = pd.DataFrame([{
        'fund_allocated': data.fund_allocated,
        'fund_used': data.fund_used,
        'beneficiaries': data.beneficiaries
    }])
    
    prediction = if_model.predict(input_data)[0]
    
    # Isolation forest returns 1 for normal, -1 for anomaly
    is_anomaly = True if prediction == -1 else False
    
    expected_usage = data.fund_allocated
    actual_usage = data.fund_used
    deviation = ((actual_usage - expected_usage) / expected_usage) * 100 if expected_usage > 0 else 0
    
    severity = "Low"
    reason = "Normal allocation logic."
    
    if is_anomaly:
        if abs(deviation) > 50:
            severity = "High"
        else:
            severity = "Medium"
        reason = f"Spending pattern atypical. Deviation: {round(deviation, 1)}%"
        
    return {
        "anomaly": is_anomaly,
        "severity": severity,
        "reason": reason
    }
