"""
YOJANA SETU - Smart OCR & Document Verification Module
Uses OpenCV preprocessing + Tesseract OCR (eng + mar + hin) + Privacy-first masking.
Note: OCR extraction and consistency checks do NOT prove government authenticity.
"""

from datetime import datetime
from difflib import SequenceMatcher
import io
import re
import shutil
from typing import Any


def mask_sensitive_identifiers(text: str) -> str:
    """Mask 12-digit Aadhaar numbers (XXXX-XXXX-1234) and long PAN/account numbers."""
    if not text:
        return ""
    # Aadhaar pattern: 4-4-4 digits or 12 consecutive digits
    masked = re.sub(
        r"\b(\d{4})[\s-]?(\d{4})[\s-]?(\d{4})\b",
        r"XXXX-XXXX-\3",
        text,
    )
    # PAN pattern: ABCDE1234F -> XXXXX1234F
    masked = re.sub(
        r"\b([A-Z]{5})(\d{4}[A-Z])\b",
        r"XXXXX\2",
        masked,
    )
    return masked


def preprocess_image_opencv(image_bytes: bytes):
    """Apply OpenCV grayscale, upscale, denoise, deskew, CLAHE, and adaptive threshold."""
    import cv2
    import numpy as np

    np_arr = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)
    if img is None:
        raise ValueError("Unable to decode uploaded image.")

    # Upscale small images for better Tesseract accuracy
    h, w = img.shape[:2]
    if max(h, w) < 1200:
        scale = 1200.0 / max(h, w)
        img = cv2.resize(img, None, fx=scale, fy=scale, interpolation=cv2.INTER_CUBIC)

    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    denoised = cv2.medianBlur(gray, 3)

    # Contrast Limited Adaptive Histogram Equalization
    clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
    enhanced = clahe.apply(denoised)

    # Deskew small rotation angles safely
    coords = cv2.findNonZero(cv2.bitwise_not(enhanced))
    if coords is not None and len(coords) > 50:
        angle = cv2.minAreaRect(coords)[-1]
        if angle < -45:
            angle = -(90 + angle)
        else:
            angle = -angle
        if 0.5 < abs(angle) < 15:
            (ch, cw) = enhanced.shape[:2]
            M = cv2.getRotationMatrix2D((cw // 2, ch // 2), angle, 1.0)
            enhanced = cv2.warpAffine(
                enhanced, M, (cw, ch), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE
            )

    thresh = cv2.adaptiveThreshold(
        enhanced, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY, 31, 11
    )
    return thresh


def run_ocr_on_bytes(file_bytes: bytes, mime_type: str, filename: str = "") -> dict[str, Any]:
    """Extract text & confidence from PDF or Image using pypdf / OpenCV + Tesseract."""
    # Handle PDF text layer first
    if mime_type == "application/pdf" or filename.lower().endswith(".pdf"):
        try:
            from pypdf import PdfReader

            reader = PdfReader(io.BytesIO(file_bytes))
            pages_text = [page.extract_text() or "" for page in reader.pages]
            combined = "\n".join(pages_text).strip()
            if len(combined) >= 20:
                return {
                    "text": combined,
                    "confidence": 88.0,
                    "method": "pypdf_text_extraction",
                    "languages_attempted": "eng+mar+hin",
                }
            return {
                "text": combined,
                "confidence": 20.0,
                "method": "pypdf_scanned_pdf_low_text",
                "error": "Uploaded PDF appears to be a scanned image PDF without embedded text. Please upload a clear JPG/PNG image or install poppler for PDF-to-image OCR.",
            }
        except Exception as exc:
            return {"text": "", "confidence": 0.0, "method": "pdf_error", "error": str(exc)}

    # Image OCR with OpenCV + Tesseract
    tesseract_bin = shutil.which("tesseract")
    if not tesseract_bin:
        return {
            "text": "",
            "confidence": 0.0,
            "method": "tesseract_missing",
            "error": "Tesseract OCR binary is not installed on the server. Install via `brew install tesseract tesseract-lang` (macOS) or `apt-get install tesseract-ocr tesseract-ocr-mar tesseract-ocr-hin` (Linux).",
        }

    try:
        import pytesseract
        from PIL import Image

        processed = preprocess_image_opencv(file_bytes)
        pil_img = Image.fromarray(processed)

        available_langs = pytesseract.get_languages(config="")
        desired = [l for l in ("eng", "mar", "hin") if l in available_langs]
        lang_str = "+".join(desired) if desired else "eng"

        data = pytesseract.image_to_data(
            pil_img, lang=lang_str, output_type=pytesseract.Output.DICT
        )
        words = [w.strip() for w in data.get("text", []) if w and w.strip()]
        confs = [
            float(c)
            for c in data.get("conf", [])
            if str(c).replace("-", "").isdigit() and int(c) >= 0
        ]
        avg_conf = round(sum(confs) / len(confs), 2) if confs else 0.0
        full_text = " ".join(words)

        return {
            "text": full_text,
            "confidence": avg_conf,
            "method": f"opencv_tesseract({lang_str})",
            "languages_attempted": lang_str,
        }
    except Exception as exc:
        return {"text": "", "confidence": 0.0, "method": "ocr_error", "error": str(exc)}


def classify_document_type(text: str, declared_doc_type: str = "") -> str:
    lower = (text or "").lower()
    patterns = [
        ("Aadhaar Card", ["aadhaar", "unique identification", "uidai", "आधार", "मेरा आधार"]),
        ("PAN Card", ["income tax department", "permanent account number", "pan"]),
        ("Income Certificate", ["income certificate", "annual income", "उत्पन्नाचा दाखला", "तहसीलदार", "आय प्रमाण"]),
        ("Caste Certificate", ["caste certificate", "scheduled caste", "scheduled tribe", "obc", "जातीचा दाखला", "जाति प्रमाण"]),
        ("Domicile Certificate", ["domicile", "residence certificate", "अधिवास", "रहिवासी", "निवास प्रमाण"]),
        ("Ration Card", ["ration card", "food and civil supplies", "शिधापत्रिका", "रेशन कार्ड", "राशन कार्ड"]),
        ("Disability Certificate (UDID)", ["disability", "udid", "दिव्यांग", "अपंगत्व"]),
        ("Birth Certificate", ["birth certificate", "date of birth", "जन्म दाखला", "जन्म प्रमाण"]),
        ("Bank Passbook", ["passbook", "ifsc", "account no", "bank", "बँक"]),
        ("7/12 Extract (Satbara)", ["7/12", "satbara", "गाव नमुना ७", "सातबारा", "खसरा"]),
        ("Educational Marksheet", ["marksheet", "statement of marks", "examination", "गुणपत्रिका", "अंकतालिका"]),
    ]
    for doc_name, kws in patterns:
        if any(k in lower for k in kws):
            return doc_name
    return declared_doc_type or "Other"


def extract_structured_fields(text: str) -> dict[str, Any]:
    masked = mask_sensitive_identifiers(text or "")
    fields: dict[str, Any] = {
        "extracted_name": None,
        "extracted_dob": None,
        "extracted_address": None,
        "certificate_number_masked": None,
        "extracted_income": None,
        "issue_date": None,
        "validity_date": None,
        "language_detected": "en",
        "raw_snippet_masked": masked[:450],
    }

    if re.search(r"[\u0900-\u097F]", masked):
        fields["language_detected"] = "mr/hi"

    # Extract Name pattern
    name_m = re.search(r"(?:Name|नाव|नाम)\s*[:\-]?\s*([A-Za-z\s\.]{3,45})", masked, re.IGNORECASE)
    if name_m:
        fields["extracted_name"] = name_m.group(1).strip()

    # Extract DOB
    dob_m = re.search(
        r"(?:DOB|Date of Birth|Birth Date|जन्म दिनांक|जन्म तारीख)\s*[:\-]?\s*(\d{2}[\/\-]\d{2}[\/\-]\d{4})",
        masked,
        re.IGNORECASE,
    )
    if not dob_m:
        dob_m = re.search(r"\b(\d{2}[\/\-]\d{2}[\/\-](?:19|20)\d{2})\b", masked)
    if dob_m:
        fields["extracted_dob"] = dob_m.group(1)

    # Extract Income
    inc_m = re.search(
        r"(?:Annual Income|Income|उत्पन्न|आय)\s*[:\-]?\s*(?:Rs\.?|INR|₹)?\s*([\d,]{4,10})",
        masked,
        re.IGNORECASE,
    )
    if inc_m:
        try:
            fields["extracted_income"] = float(inc_m.group(1).replace(",", ""))
        except ValueError:
            pass

    # Extract Certificate / Masked ID number
    cert_m = re.search(
        r"(?:Certificate No|Cert\.?\s*No|क्रमांक|XXXX-XXXX-\d{4}|XXXXX\d{4}[A-Z])\s*[:\-]?\s*([A-Z0-9\-\/]{6,22})",
        masked,
        re.IGNORECASE,
    )
    if cert_m:
        fields["certificate_number_masked"] = mask_sensitive_identifiers(cert_m.group(1))
    else:
        aadhaar_masked = re.search(r"XXXX-XXXX-\d{4}", masked)
        if aadhaar_masked:
            fields["certificate_number_masked"] = aadhaar_masked.group(0)

    # Extract Issue & Validity Date
    val_m = re.search(
        r"(?:Valid\s*(?:upto|till|until)|Validity|वैधता)\s*[:\-]?\s*(\d{2}[\/\-]\d{2}[\/\-]\d{4})",
        masked,
        re.IGNORECASE,
    )
    if val_m:
        fields["validity_date"] = val_m.group(1)

    iss_m = re.search(
        r"(?:Issue\s*Date|Issued\s*On|दिनांक)\s*[:\-]?\s*(\d{2}[\/\-]\d{2}[\/\-]\d{4})",
        masked,
        re.IGNORECASE,
    )
    if iss_m:
        fields["issue_date"] = iss_m.group(1)

    return fields


def verify_against_profile(
    extracted: dict[str, Any],
    ocr_confidence: float,
    detected_type: str,
    declared_type: str,
    user_profile: dict[str, Any],
    ocr_error: str | None = None,
) -> dict[str, Any]:
    mismatches = []
    missing_fields = []

    if ocr_error or ocr_confidence < 25 or not extracted.get("raw_snippet_masked"):
        return {
            "detected_doc_type": detected_type,
            "verification_status": "Unreadable",
            "confidence_score": round(ocr_confidence, 2),
            "mismatches": [],
            "missing_fields": ["Readable document text"],
            "advisory_note": (
                ocr_error
                or "Image quality or text clarity is too low for reliable OCR extraction. Please upload a clearer, well-lit image."
            ),
        }

    # Check document type mismatch
    if declared_type and detected_type != "Other" and declared_type.lower() not in detected_type.lower() and detected_type.lower() not in declared_type.lower():
        mismatches.append(f"Selected type '{declared_type}' differs from OCR-detected '{detected_type}'.")

    # Check expiry
    if extracted.get("validity_date"):
        for fmt in ("%d/%m/%Y", "%d-%m-%Y"):
            try:
                val_dt = datetime.strptime(extracted["validity_date"], fmt)
                if val_dt < datetime.now():
                    return {
                        "detected_doc_type": detected_type,
                        "verification_status": "Expired",
                        "confidence_score": round(ocr_confidence, 2),
                        "mismatches": [f"Certificate validity date {extracted['validity_date']} has expired."],
                        "missing_fields": [],
                        "advisory_note": "Certificate appears expired. Please renew and upload a valid certificate. Note: OCR checks are advisory only.",
                    }
                break
            except ValueError:
                continue

    # Profile name comparison
    profile_name = (user_profile.get("full_name") or "").strip().lower()
    ext_name = (extracted.get("extracted_name") or "").strip().lower()
    if ext_name and profile_name:
        sim = SequenceMatcher(None, profile_name, ext_name).ratio()
        if sim < 0.55 and profile_name.split()[0] not in ext_name:
            mismatches.append(f"Name on document ('{extracted['extracted_name']}') differs from profile ('{user_profile.get('full_name')}').")
    elif not ext_name:
        missing_fields.append("Full Name")

    # Income check for Income Certificate
    if "income" in (declared_type or detected_type).lower():
        if extracted.get("extracted_income") is None:
            missing_fields.append("Annual Income Amount")
        elif user_profile.get("annual_family_income") is not None:
            prof_inc = float(user_profile["annual_family_income"])
            ext_inc = float(extracted["extracted_income"])
            if abs(prof_inc - ext_inc) > max(15000, 0.25 * max(prof_inc, 1)):
                mismatches.append(
                    f"Extracted income (Rs. {ext_inc:,.0f}) differs from profile income (Rs. {prof_inc:,.0f})."
                )

    if mismatches:
        status = "Mismatch Detected"
    elif ocr_confidence < 55 or missing_fields:
        status = "Needs Review"
    else:
        status = "Verified"

    return {
        "detected_doc_type": detected_type,
        "verification_status": status,
        "confidence_score": round(ocr_confidence, 2),
        "mismatches": mismatches,
        "missing_fields": missing_fields,
        "advisory_note": (
            "Advisory: OCR text extraction and profile consistency checks passed, but this does NOT prove official government certificate authenticity."
            if status == "Verified"
            else "Please review extracted details or upload a clearer document. OCR extraction is informational only."
        ),
    }


def process_document(file_bytes: bytes, mime_type: str, filename: str, declared_doc_type: str, user_profile: dict[str, Any]) -> dict[str, Any]:
    ocr_res = run_ocr_on_bytes(file_bytes, mime_type, filename)
    text = ocr_res.get("text", "")
    detected_type = classify_document_type(text, declared_doc_type)
    extracted = extract_structured_fields(text)
    verification = verify_against_profile(
        extracted=extracted,
        ocr_confidence=float(ocr_res.get("confidence", 0.0)),
        detected_type=detected_type,
        declared_type=declared_doc_type,
        user_profile=user_profile,
        ocr_error=ocr_res.get("error"),
    )
    return {
        "ocr_method": ocr_res.get("method"),
        "languages_attempted": ocr_res.get("languages_attempted"),
        "extracted_data": extracted,
        "verification": verification,
    }
