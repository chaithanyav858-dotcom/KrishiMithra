"""
KrishiMitra (ಕೃಷಿಮಿತ್ರ) - Vercel Serverless Scikit-Learn ML Prediction Service
Runs directly on Vercel Python Runtime with scikit-learn RandomForestClassifier.
Trained across 10 agro-ecological features: [N, P, K, Temp, Humidity, pH, Rainfall, Soil, Season, AgroZone].
Department of Computer Science & Engineering, Malnad College of Engineering, Hassan.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
import re
import numpy as np
from sklearn.ensemble import RandomForestClassifier

app = FastAPI(
    title="KrishiMitra Scikit-Learn ML Service",
    description="Agro-Climatic Crop Recommendation Service powered by Scikit-Learn",
    version="2.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

SOIL_CODES = {
    'red_loamy': 0,
    'black_regur': 1,
    'alluvial': 2,
    'laterite': 3,
    'clayey': 4,
    'loamy': 5,
    'sandy': 6
}

SEASON_CODES = {
    'kharif': 0,
    'rabi': 1,
    'zaid': 2,
    'whole_year': 3
}

# Agro-Climatic Zones of Karnataka
ZONE_CODES = {
    'southern_dry': 0,
    'north_dry': 1,
    'malnad_coffee': 2,
    'coastal': 3,
    'cauvery_irrigated': 4,
    'central_maize': 5
}

ZONE_LABELS = {
    'southern_dry': 'Southern Dry & Transition Zone',
    'north_dry': 'North Karnataka Dry / Black Soil Belt',
    'malnad_coffee': 'Malnad & Western Ghats Plantation Tract',
    'coastal': 'Coastal High-Rainfall Zone',
    'cauvery_irrigated': 'Cauvery River Command Basin',
    'central_maize': 'Central Karnataka Transition Belt'
}

def infer_karnataka_zone(location: str) -> str:
    q = (location or 'Hassan').lower()
    if any(k in q for k in ['sakleshpur', 'chikkamagaluru', 'chikmagalur', 'mudigere', 'koppa', 'sringeri', 'kodagu', 'madikeri', 'somwarpet', 'virajpet', 'coorg']):
        return 'malnad_coffee'
    if any(k in q for k in ['udupi', 'kundapura', 'karkala', 'dakshina kannada', 'mangaluru', 'mangalore', 'puttur', 'uttara kannada', 'karwar', 'kumta', 'bhatkal']):
        return 'coastal'
    if any(k in q for k in ['mandya', 'maddur', 'malavalli', 'pandavapura', 'srirangapatna']):
        return 'cauvery_irrigated'
    if any(k in q for k in ['davangere', 'harihara', 'jagalur', 'shivamogga', 'shimoga', 'bhadravathi', 'sagar', 'shikaripura']):
        return 'central_maize'
    if any(re.search(rf'\b{k}\b', q) for k in [
        'kalaburagi', 'gulbarga', 'aland', 'sedam', 'vijayapura', 'bijapur', 'indi', 'bagalkot', 'mudhol', 'badami', 'jamkhandi',
        'belagavi', 'belgaum', 'bailhongal', 'athani', 'chikkodi', 'gokak', 'dharwad', 'hubballi', 'hubli', 'navalgund',
        'ballari', 'bellary', 'sandur', 'siruguppa', 'bidar', 'yadgir', 'raichur', 'koppal', 'gadag', 'haveri', 'vijayanagara', 'hosapete'
    ]):
        return 'north_dry'
    return 'southern_dry'


# --- ICAR Agronomic Crop Knowledge Base & Benchmark Distributions ---
CROPS_DISTRIBUTIONS = {
    'Finger Millet (Ragi)': {
        'n': (35, 80), 'p': (20, 50), 'k': (20, 55),
        'temp': (22.0, 32.0), 'humidity': (55.0, 78.0), 'ph': (5.5, 7.5), 'rainfall': (40.0, 95.0),
        'soils': ['red_loamy', 'laterite', 'loamy', 'sandy'],
        'seasons': ['kharif', 'rabi'],
        'zones': ['southern_dry'],
        'blocked_zones': ['north_dry', 'coastal'],
        'kannada': 'ರಾಗಿ (Ragi)', 'category': 'Millets / Coarse Cereals'
    },
    'Red Gram (Tur / Pigeonpea)': {
        'n': (18, 40), 'p': (42, 75), 'k': (20, 48),
        'temp': (24.0, 35.0), 'humidity': (48.0, 74.0), 'ph': (6.4, 7.9), 'rainfall': (45.0, 95.0),
        'soils': ['black_regur', 'red_loamy', 'loamy', 'alluvial'],
        'seasons': ['kharif'],
        'zones': ['north_dry'],
        'blocked_zones': ['coastal', 'malnad_coffee'],
        'kannada': 'ತೊಗರಿ (Tur / Red Gram)', 'category': 'Pulses / Legumes'
    },
    'Paddy (Rice)': {
        'n': (75, 145), 'p': (35, 80), 'k': (35, 85),
        'temp': (22.0, 34.0), 'humidity': (72.0, 95.0), 'ph': (5.5, 7.3), 'rainfall': (130.0, 290.0),
        'soils': ['clayey', 'alluvial', 'loamy'],
        'seasons': ['kharif', 'rabi'],
        'zones': ['coastal', 'cauvery_irrigated', 'central_maize'],
        'blocked_zones': [],
        'kannada': 'ಭತ್ತ (Paddy / Rice)', 'category': 'Cereals'
    },
    'Maize (Corn)': {
        'n': (90, 150), 'p': (45, 80), 'k': (35, 65),
        'temp': (20.0, 31.0), 'humidity': (55.0, 75.0), 'ph': (6.0, 7.5), 'rainfall': (60.0, 125.0),
        'soils': ['red_loamy', 'loamy', 'alluvial'],
        'seasons': ['kharif', 'rabi', 'zaid'],
        'zones': ['central_maize', 'southern_dry'],
        'blocked_zones': ['coastal'],
        'kannada': 'ಮೆಕ್ಕೆಜೋಳ (Maize / Corn)', 'category': 'Cereals'
    },
    'Cotton': {
        'n': (75, 130), 'p': (35, 65), 'k': (35, 75),
        'temp': (24.0, 35.0), 'humidity': (45.0, 70.0), 'ph': (6.5, 8.2), 'rainfall': (50.0, 105.0),
        'soils': ['black_regur', 'alluvial', 'loamy'],
        'seasons': ['kharif'],
        'zones': ['north_dry'],
        'blocked_zones': ['coastal', 'malnad_coffee', 'southern_dry'],
        'kannada': 'ಹತ್ತಿ (Cotton)', 'category': 'Commercial / Fiber'
    },
    'Chickpea (Bengal Gram)': {
        'n': (15, 45), 'p': (38, 78), 'k': (22, 58),
        'temp': (15.0, 28.0), 'humidity': (38.0, 65.0), 'ph': (6.0, 7.9), 'rainfall': (25.0, 70.0),
        'soils': ['black_regur', 'loamy'],
        'seasons': ['rabi'],
        'zones': ['north_dry'],
        'blocked_zones': ['coastal', 'malnad_coffee'],
        'kannada': 'ಕಡಲೆ (Chickpea / Bengal Gram)', 'category': 'Pulses / Legumes'
    },
    'Groundnut (Peanut)': {
        'n': (15, 42), 'p': (35, 70), 'k': (25, 60),
        'temp': (22.0, 33.0), 'humidity': (50.0, 75.0), 'ph': (6.0, 7.2), 'rainfall': (40.0, 85.0),
        'soils': ['red_loamy', 'sandy', 'loamy'],
        'seasons': ['kharif', 'rabi', 'zaid'],
        'zones': ['southern_dry', 'north_dry', 'central_maize'],
        'blocked_zones': ['coastal'],
        'kannada': 'ಕಡಲೆಕಾಯಿ (Groundnut / Shenga)', 'category': 'Oilseeds / Legumes'
    },
    'Sugarcane': {
        'n': (120, 220), 'p': (50, 95), 'k': (70, 140),
        'temp': (24.0, 36.0), 'humidity': (68.0, 90.0), 'ph': (6.0, 7.8), 'rainfall': (115.0, 250.0),
        'soils': ['alluvial', 'loamy', 'black_regur', 'clayey'],
        'seasons': ['whole_year', 'kharif'],
        'zones': ['cauvery_irrigated', 'north_dry'],
        'blocked_zones': [],
        'kannada': 'ಕಬ್ಬು (Sugarcane)', 'category': 'Commercial / Sugar'
    },
    'Coffee (Arabica / Robusta)': {
        'n': (75, 135), 'p': (40, 75), 'k': (70, 130),
        'temp': (17.0, 28.0), 'humidity': (70.0, 92.0), 'ph': (5.2, 6.6), 'rainfall': (140.0, 280.0),
        'soils': ['laterite', 'red_loamy'],
        'seasons': ['whole_year', 'kharif', 'rabi'],
        'zones': ['malnad_coffee'],
        'blocked_zones': ['north_dry', 'coastal', 'southern_dry', 'cauvery_irrigated'],
        'kannada': 'ಕಾಫಿ (Coffee)', 'category': 'Plantation / Cash Crop'
    },
    'Sorghum (Jowar)': {
        'n': (45, 90), 'p': (25, 52), 'k': (22, 55),
        'temp': (24.0, 35.0), 'humidity': (40.0, 68.0), 'ph': (6.0, 8.0), 'rainfall': (35.0, 80.0),
        'soils': ['black_regur', 'red_loamy', 'loamy'],
        'seasons': ['kharif', 'rabi'],
        'zones': ['north_dry', 'central_maize'],
        'blocked_zones': ['coastal', 'malnad_coffee'],
        'kannada': 'ಜೋಳ (Sorghum / Jowar)', 'category': 'Millets / Dryland Cereals'
    },
    'Sunflower': {
        'n': (45, 85), 'p': (42, 75), 'k': (28, 58),
        'temp': (20.0, 32.0), 'humidity': (45.0, 70.0), 'ph': (6.2, 7.6), 'rainfall': (40.0, 85.0),
        'soils': ['black_regur', 'loamy', 'alluvial'],
        'seasons': ['kharif', 'rabi', 'zaid'],
        'zones': ['north_dry', 'central_maize'],
        'blocked_zones': ['coastal'],
        'kannada': 'ಸೂರ್ಯಕಾಂತಿ (Sunflower)', 'category': 'Oilseeds'
    }
}


def build_and_train_model():
    rng = np.random.default_rng(42)
    features_list = []
    labels_list = []

    samples_per_crop = 180

    for crop_name, dist in CROPS_DISTRIBUTIONS.items():
        n_vals = rng.uniform(dist['n'][0], dist['n'][1], samples_per_crop)
        p_vals = rng.uniform(dist['p'][0], dist['p'][1], samples_per_crop)
        k_vals = rng.uniform(dist['k'][0], dist['k'][1], samples_per_crop)
        temp_vals = rng.uniform(dist['temp'][0], dist['temp'][1], samples_per_crop)
        hum_vals = rng.uniform(dist['humidity'][0], dist['humidity'][1], samples_per_crop)
        ph_vals = rng.uniform(dist['ph'][0], dist['ph'][1], samples_per_crop)
        rain_vals = rng.uniform(dist['rainfall'][0], dist['rainfall'][1], samples_per_crop)

        soil_opts = [SOIL_CODES[s] for s in dist['soils']]
        season_opts = [SEASON_CODES[s] for s in dist['seasons']]
        zone_opts = [ZONE_CODES[z] for z in dist['zones']]

        soil_vals = rng.choice(soil_opts, size=samples_per_crop)
        season_vals = rng.choice(season_opts, size=samples_per_crop)
        zone_vals = rng.choice(zone_opts, size=samples_per_crop)

        crop_matrix = np.column_stack([
            n_vals, p_vals, k_vals, temp_vals, hum_vals, ph_vals, rain_vals,
            soil_vals, season_vals, zone_vals
        ])

        features_list.append(crop_matrix)
        labels_list.extend([crop_name] * samples_per_crop)

    X = np.vstack(features_list)
    y = np.array(labels_list)

    clf = RandomForestClassifier(
        n_estimators=120,
        max_depth=14,
        min_samples_split=3,
        random_state=42
    )
    clf.fit(X, y)
    return clf


ml_model = build_and_train_model()
feature_names = [
    'Nitrogen', 'Phosphorus', 'Potassium', 'Temperature', 'Humidity',
    'pH', 'Rainfall', 'SoilType', 'Season', 'AgroZone'
]


class PredictionInput(BaseModel):
    nitrogen: Optional[float] = Field(60.0, ge=0, le=300)
    phosphorus: Optional[float] = Field(40.0, ge=0, le=200)
    potassium: Optional[float] = Field(40.0, ge=0, le=250)
    ph: Optional[float] = Field(6.5, ge=3.0, le=10.0)
    temperature: Optional[float] = Field(None, ge=0, le=50.0)
    humidity: Optional[float] = Field(None, ge=0, le=100.0)
    rainfall: Optional[float] = Field(None, ge=0, le=1000.0)
    soilType: Optional[str] = 'red_loamy'
    season: Optional[str] = 'kharif'
    location: Optional[str] = Field('Hassan, Karnataka', max_length=120)
    # Crops grown at this location, as listed by the website's engine. Empty means no limit.
    allowedCrops: Optional[List[str]] = Field(None, max_length=50)


def zone_default_climate(zone_name: str, season: str):
    if zone_name == 'coastal':
        return (27.5, 84.0, 210.0)
    if zone_name == 'malnad_coffee':
        return (23.0, 80.0, 190.0)
    if zone_name == 'cauvery_irrigated':
        return (27.0, 74.0, 145.0)
    if zone_name == 'north_dry':
        if season == 'rabi':
            return (24.0, 52.0, 45.0)
        return (29.5, 60.0, 75.0)
    if season == 'rabi':
        return (24.5, 58.0, 50.0)
    return (26.5, 68.0, 80.0)


@app.get("/api/health")
@app.get("/health")
def health():
    return {
        "status": "online",
        "service": "KrishiMitra Vercel Scikit-Learn Serverless Engine",
        "model": "RandomForestClassifier(n_estimators=120, features=10)",
        "framework": "Scikit-Learn 1.3+",
        "classes": list(ml_model.classes_)
    }


@app.post("/api/predict")
@app.post("/predict")
def predict_crop(data: PredictionInput):
    """
    Executes Scikit-Learn RandomForest inference across N-P-K, pH, climate, soil type, season, and Karnataka agro-zone.
    """
    soil_key = (data.soilType or 'red_loamy').lower()
    season_key = (data.season or 'kharif').lower()
    zone_key = infer_karnataka_zone(data.location or 'Hassan')

    soil_code = SOIL_CODES.get(soil_key, 0)
    season_code = SEASON_CODES.get(season_key, 0)
    zone_code = ZONE_CODES.get(zone_key, 0)

    def_temp, def_hum, def_rain = zone_default_climate(zone_key, season_key)
    temp_val = data.temperature if data.temperature is not None else def_temp
    hum_val = data.humidity if data.humidity is not None else def_hum
    rain_val = data.rainfall if data.rainfall is not None else def_rain

    n_val = data.nitrogen if data.nitrogen is not None else 60.0
    p_val = data.phosphorus if data.phosphorus is not None else 40.0
    k_val = data.potassium if data.potassium is not None else 40.0
    ph_val = data.ph if data.ph is not None else 6.5

    features = np.array([[
        n_val, p_val, k_val, temp_val, hum_val, ph_val, rain_val,
        soil_code, season_code, zone_code
    ]])

    raw_probs = ml_model.predict_proba(features)[0]
    classes = ml_model.classes_

    # Apply strict agronomic feasibility weighting so impossible crops never win
    adjusted = np.zeros_like(raw_probs, dtype=float)
    for i, crop_name in enumerate(classes):
        meta = CROPS_DISTRIBUTIONS.get(crop_name, {})
        weight = 1.0

        # Season constraint
        valid_seasons = meta.get('seasons', [])
        if season_key not in valid_seasons and 'whole_year' not in valid_seasons:
            weight *= 0.05

        # Soil constraint
        valid_soils = meta.get('soils', [])
        if soil_key in valid_soils:
            weight *= 1.35
        else:
            weight *= 0.20

        # Zone constraint
        if zone_key in meta.get('blocked_zones', []):
            weight *= 0.04
        elif zone_key in meta.get('zones', []):
            weight *= 1.60
        else:
            weight *= 0.55

        adjusted[i] = (raw_probs[i] + 0.01) * weight

    if data.allowedCrops:
        allowed = np.array([c in data.allowedCrops for c in classes])
        # With fewer than two known crops there is nothing to compare: let the website decide
        if allowed.sum() < 2:
            return {"status": "no_match", "engine": "scikit-learn-randomforest"}
        adjusted = np.where(allowed, adjusted, 0.0)

    probs = adjusted / adjusted.sum()

    ranked_indices = np.argsort(probs)[::-1]
    top_idx = ranked_indices[0]
    recommended_crop = str(classes[top_idx])
    # The forest's own probability, before any weighting, so it is never inflated
    confidence_score = round(float(raw_probs[top_idx]) * 100.0, 1)
    if confidence_score < 25:
        return {"status": "no_match", "engine": "scikit-learn-randomforest"}

    alternatives = []
    for idx in ranked_indices[1:4]:
        prob = float(probs[idx])
        if prob <= 0:
            break
        alt_crop = str(classes[idx])
        alt_info = CROPS_DISTRIBUTIONS.get(alt_crop, {})
        alternatives.append({
            "crop": alt_crop,
            "confidence": round(float(raw_probs[idx]) * 100.0, 1),
            "kannada": alt_info.get('kannada', '')
        })

    importances = ml_model.feature_importances_
    feature_importance_dict = {
        name: round(float(imp) * 100, 1)
        for name, imp in zip(feature_names, importances)
    }

    crop_info = CROPS_DISTRIBUTIONS.get(recommended_crop, {})
    zone_label = ZONE_LABELS.get(zone_key, 'Karnataka Agro-Climatic Zone')
    soil_readable = soil_key.replace('_', ' ').title()

    explanations = [
        f"Scikit-Learn RandomForestClassifier selected '{recommended_crop}' ({confidence_score}% model probability) for {data.location} ({zone_label}).",
        f"Matched soil texture ({soil_readable}), {season_key.upper()} window, and soil nutrient profile (N={n_val}, P={p_val}, K={k_val} kg/ha, pH={ph_val}).",
        f"Agro-climatic model baseline: Temperature {temp_val}°C, Humidity {hum_val}%, Seasonal rainfall index {rain_val} mm.",
        "The model is trained on published crop growing ranges, not on farm yield records."
    ]

    return {
        "status": "success",
        "engine": "scikit-learn-randomforest",
        "crop": recommended_crop,
        "kannadaName": crop_info.get('kannada', ''),
        "category": crop_info.get('category', ''),
        "confidence": confidence_score,
        "resolvedZone": zone_label,
        "modelName": "Scikit-Learn RandomForestClassifier (10-Feature Karnataka Model)",
        "featureImportance": feature_importance_dict,
        "explanation": explanations,
        "alternatives": alternatives,
        "evaluatedAt": data.location
    }
