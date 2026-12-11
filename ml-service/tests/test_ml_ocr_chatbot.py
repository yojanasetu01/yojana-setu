"""
Automated Tests for Yojana Setu AI/ML, OCR Verification, and Multilingual RAG Chatbot.
"""

import json
from pathlib import Path
import unittest

from app.chatbot.rag_engine import MultilingualSchemeRAG, detect_language, extract_income_from_query
from app.ml.predictor import SchemeRanker
from app.ocr.processor import (
    classify_document_type,
    extract_structured_fields,
    mask_sensitive_identifiers,
    verify_against_profile,
)

SCHEMES_PATH = Path(__file__).resolve().parents[1] / "data" / "verified_schemes.json"


class TestYojanaSetuAI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.ranker = SchemeRanker()
        cls.rag = MultilingualSchemeRAG()
        with open(SCHEMES_PATH, "r", encoding="utf-8") as f:
            cls.schemes = json.load(f)

    # --- ML Tests ---
    def test_ml_metrics_decision_tree_vs_random_forest(self):
        metrics = self.ranker.get_metrics()
        self.assertIn("decision_tree", metrics["models"])
        self.assertIn("random_forest", metrics["models"])
        dt = metrics["models"]["decision_tree"]
        rf = metrics["models"]["random_forest"]
        self.assertGreater(dt["f1_score"], 0.6)
        self.assertGreater(rf["f1_score"], 0.7)
        self.assertEqual(len(rf["confusion_matrix"]), 2)
        self.assertGreater(len(metrics["top_feature_importances"]), 0)

    def test_ml_ranking_only_ranks_eligible_schemes(self):
        farmer_profile = {
            "age": 42,
            "annual_income": 90000,
            "gender": "Male",
            "caste_category": "OBC",
            "occupation": "Farmer",
            "education_level": "10th Pass",
            "residence_type": "Rural",
            "disability_status": False,
            "interest": "Farmers",
        }
        eligible_subset = [s for s in self.schemes if s["category"] in ("Farmers", "Health")][:5]
        ranked = self.ranker.rank_eligible_schemes(farmer_profile, eligible_subset, "random_forest")
        self.assertEqual(len(ranked), len(eligible_subset))
        scores = [r["ml_relevance_score"] for r in ranked]
        self.assertEqual(scores, sorted(scores, reverse=True))
        self.assertEqual(ranked[0]["model_used"], "RandomForestClassifier")

    # --- OCR & Privacy Masking Tests ---
    def test_aadhaar_and_pan_masking(self):
        sample = "Name: Ramesh Patil Aadhaar: 4123 5678 9012 PAN: ABCDE1234F"
        masked = mask_sensitive_identifiers(sample)
        self.assertNotIn("4123 5678 9012", masked)
        self.assertIn("XXXX-XXXX-9012", masked)
        self.assertIn("XXXXX1234F", masked)

    def test_ocr_extraction_and_mismatch_detection(self):
        sample_text = (
            "Government of Maharashtra Income Certificate "
            "Name: Suresh Deshmukh Annual Income: Rs. 450000 Valid upto: 31/12/2027"
        )
        doc_type = classify_document_type(sample_text, "Income Certificate")
        self.assertEqual(doc_type, "Income Certificate")
        fields = extract_structured_fields(sample_text)
        self.assertEqual(fields["extracted_income"], 450000.0)

        ver = verify_against_profile(
            extracted=fields,
            ocr_confidence=82.0,
            detected_type=doc_type,
            declared_type="Income Certificate",
            user_profile={"full_name": "Ramesh Patil", "annual_family_income": 90000},
        )
        self.assertEqual(ver["verification_status"], "Mismatch Detected")
        self.assertGreaterEqual(len(ver["mismatches"]), 2)

    def test_expired_certificate_detection(self):
        sample_text = "Income Certificate Name: Anita Pawar Annual Income: Rs. 80000 Valid upto: 01/01/2020"
        fields = extract_structured_fields(sample_text)
        ver = verify_against_profile(
            extracted=fields,
            ocr_confidence=85.0,
            detected_type="Income Certificate",
            declared_type="Income Certificate",
            user_profile={"full_name": "Anita Pawar", "annual_family_income": 80000},
        )
        self.assertEqual(ver["verification_status"], "Expired")

    # --- Multilingual Chatbot Tests ---
    def test_marathi_chatbot_query(self):
        q = "शेतकऱ्यांसाठी कोणत्या योजना आहेत?"
        self.assertEqual(detect_language(q), "mr")
        res = self.rag.answer(q)
        self.assertEqual(res["language"], "mr")
        self.assertGreater(len(res["sources"]), 0)
        self.assertIn("http", res["reply"])

    def test_marathi_income_extraction(self):
        q = "माझे उत्पन्न १ लाख रुपये आहे, मला कोणत्या योजना मिळू शकतात?"
        inc = extract_income_from_query(q)
        self.assertEqual(inc, 100000.0)
        res = self.rag.answer(q)
        self.assertEqual(res["language"], "mr")
        self.assertGreater(len(res["sources"]), 0)

    def test_hindi_chatbot_query(self):
        q = "छात्रवृत्ति के लिए कौन से दस्तावेज चाहिए?"
        self.assertEqual(detect_language(q), "hi")
        res = self.rag.answer(q)
        self.assertEqual(res["language"], "hi")
        self.assertEqual(res["intent"], "documents")
        self.assertGreater(len(res["sources"]), 0)

    def test_english_out_of_dataset_query(self):
        q = "Tell me about Mars colonization space ticket lottery scheme"
        res = self.rag.answer(q)
        self.assertEqual(res["language"], "en")
        self.assertEqual(len(res["sources"]), 0)
        self.assertIn("could not find", res["reply"].lower())


if __name__ == "__main__":
    unittest.main()
