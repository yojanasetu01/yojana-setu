# YOJANA SETU — Testing & Validation Documentation

## Automated Test Suites Executed
1. **Rule-Based Eligibility Engine (`backend/tests/eligibility.test.js`)** — `node --test tests/eligibility.test.js` (8/8 PASSED)
2. **ML, OCR & Multilingual RAG (`ml-service/tests/test_ml_ocr_chatbot.py`)** — `python3 -m unittest discover -s tests -v` (9/9 PASSED)

## Sample Verified Test Case Matrix

| Test ID | Module | Input | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-ELIG-01 | Eligibility Engine | Woman, Age 30, MH, Income 1,80,000 (`MH-WOM-019`) | `ELIGIBLE` | `ELIGIBLE` | PASS |
| TC-ELIG-02 | Eligibility Engine | Woman, Age 30, MH, Income 2,50,001 (Boundary) | `NOT_ELIGIBLE` | `NOT_ELIGIBLE` | PASS |
| TC-ELIG-03 | Eligibility Engine | Woman, Age 21, MH, Income 2,50,000 (Exact Boundary) | `ELIGIBLE` | `ELIGIBLE` | PASS |
| TC-ELIG-04 | Eligibility Engine | Woman, Age 28, MH, Missing Income | `NEED_MORE_INFO` | `NEED_MORE_INFO` | PASS |
| TC-ELIG-05 | Eligibility Engine | Male, Age 28, MH (`MH-WOM-019`) | `NOT_ELIGIBLE` (Gender mismatch) | `NOT_ELIGIBLE` | PASS |
| TC-ML-01 | ML Comparison | 3,888 samples, 75/25 stratified split | DT vs RF Precision/Recall/F1 computed | DT F1=0.7529, RF F1=0.8268 | PASS |
| TC-ML-02 | ML Ranking | Farmer profile + 5 eligible schemes | Scores sorted descending, RF model | Sorted correctly | PASS |
| TC-OCR-01 | Privacy Masking | `Aadhaar: 4123 5678 9012` | Masked as `XXXX-XXXX-9012` | Masked correctly | PASS |
| TC-OCR-02 | Mismatch Detection | Income Cert Rs. 4,50,000 vs Profile Rs. 90,000 | `Mismatch Detected` | `Mismatch Detected` | PASS |
| TC-OCR-03 | Expiry Detection | `Valid upto: 01/01/2020` | `Expired` | `Expired` | PASS |
| TC-BOT-01 | Marathi Chatbot | `शेतकऱ्यांसाठी कोणत्या योजना आहेत?` | Marathi reply + verified URLs | Marathi reply with sources | PASS |
| TC-BOT-02 | Marathi Income | `माझे उत्पन्न १ लाख रुपये आहे...` | Income parsed as `100000` | `100000.0` parsed & filtered | PASS |
| TC-BOT-03 | Hindi Chatbot | `छात्रवृत्ति के लिए कौन से दस्तावेज चाहिए?` | Hindi document checklist + URLs | Hindi reply + `documents` intent | PASS |
| TC-BOT-04 | Out-of-Dataset | `Mars colonization space ticket lottery` | Honest unverified fallback, 0 sources | Fallback message, 0 sources | PASS |
