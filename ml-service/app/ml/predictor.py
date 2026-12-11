"""
YOJANA SETU - ML Prediction & Ranking Inference Module
Ranks ONLY schemes that already passed the Stage-1 Rule-Based Eligibility Engine.
"""

import json
from pathlib import Path
import joblib
import pandas as pd
from app.ml.train_models import FEATURE_COLS, compute_pair_features, train_and_evaluate

BASE_DIR = Path(__file__).resolve().parents[2]
MODELS_DIR = BASE_DIR / "models"
RF_PATH = MODELS_DIR / "random_forest.joblib"
DT_PATH = MODELS_DIR / "decision_tree.joblib"
METRICS_PATH = MODELS_DIR / "evaluation_metrics.json"


class SchemeRanker:
    def __init__(self):
        if not RF_PATH.exists() or not METRICS_PATH.exists():
            train_and_evaluate()
        self.rf_model = joblib.load(RF_PATH)
        self.dt_model = joblib.load(DT_PATH)
        with open(METRICS_PATH, "r", encoding="utf-8") as f:
            self.metrics = json.load(f)

    def get_metrics(self) -> dict:
        return self.metrics

    def rank_eligible_schemes(self, citizen_profile: dict, eligible_schemes: list[dict], model_choice: str = "random_forest") -> list[dict]:
        if not eligible_schemes:
            return []

        model = self.dt_model if model_choice == "decision_tree" else self.rf_model
        model_label = "DecisionTreeClassifier" if model_choice == "decision_tree" else "RandomForestClassifier"

        feature_rows = []
        for s in eligible_schemes:
            feats = compute_pair_features(citizen_profile, s)
            feature_rows.append(feats)

        X_df = pd.DataFrame(feature_rows)[FEATURE_COLS]
        probs = model.predict_proba(X_df)[:, 1]

        ranked = []
        for s, feats, prob in zip(eligible_schemes, feature_rows, probs):
            reasons = []
            if feats["occupation_match"] == 1:
                reasons.append(f"Directly matches your occupation ({citizen_profile.get('occupation')})")
            if feats["category_interest_match"] == 1:
                reasons.append(f"Matches your priority category ({s.get('category')})")
            if s.get("gov_level") == "Maharashtra":
                reasons.append("State-specific Maharashtra welfare benefit")
            if feats["has_income_limit"] == 1 and feats["income_utilization_ratio"] <= 0.8:
                reasons.append("Strong income-bracket alignment for priority support")
            if citizen_profile.get("disability_status") and s.get("disability_requirement"):
                reasons.append("Tailored disability welfare support")
            if not reasons:
                reasons.append("Passed all mandatory rule-based eligibility conditions")

            ranked.append({
                "scheme_id": s.get("id"),
                "scheme_code": s.get("scheme_code"),
                "ml_relevance_score": round(float(prob), 4),
                "ml_relevance_percent": round(float(prob) * 100, 1),
                "model_used": model_label,
                "reasons": reasons,
            })

        ranked.sort(key=lambda x: x["ml_relevance_score"], reverse=True)
        return ranked
