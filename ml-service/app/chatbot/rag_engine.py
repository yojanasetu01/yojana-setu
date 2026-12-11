"""
YOJANA SETU - Multilingual Retrieval-Augmented Generation (RAG) Chatbot
100% Free & Offline-Capable NLP/RAG using Scikit-learn TF-IDF + Verified Scheme KB.
Zero paid LLM API keys required. Never hallucinates benefits, deadlines, or URLs.
"""

import json
from pathlib import Path
import re
from typing import Any
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

BASE_DIR = Path(__file__).resolve().parents[2]
SCHEMES_PATH = BASE_DIR / "data" / "verified_schemes.json"

DEVANAGARI_DIGITS = str.maketrans("०१२३४५६७८९", "0123456789")

MARATHI_MARKERS = {
    "मला", "कोणत्या", "आहेत", "आहे", "शेतकऱ्यांसाठी", "विद्यार्थ्यांसाठी",
    "योजनेसाठी", "कागदपत्रे", "लागतात", "माझे", "उत्पन्न", "मिळू", "शकतात",
    "कसे", "करावा", "पात्र", "योजना", "शिष्यवृत्ती", "लाख", "रुपये", "महिलांसाठी",
    "ज्येष्ठ", "घरकुल", "अर्ज", "माहिती", "सांगा", "कोणती",
}

HINDI_MARKERS = {
    "मुझे", "कौन", "कौन-कौन", "योजनाएं", "चाहिए", "दस्तावेज", "आवेदन",
    "कैसे", "करें", "छात्रवृत्ति", "किसानों", "महिलाओं", "पात्र", "मेरा", "आय",
    "मिल", "सकती", "हैं", "है", "लिए", "इस", "के", "बताएं", "जानकारी",
}

SYNONYM_MAP = {
    # Marathi -> English keywords
    "शेतकरी": "farmer agriculture kisan crop",
    "शेतकऱ्यांसाठी": "farmer agriculture kisan crop",
    "विद्यार्थी": "student scholarship education",
    "विद्यार्थ्यांसाठी": "student scholarship education",
    "शिष्यवृत्ती": "scholarship student education",
    "महिला": "women woman girl",
    "महिलांसाठी": "women woman girl ladki bahin",
    "लाडकी": "ladki bahin women",
    "ज्येष्ठ": "senior citizen pension old age",
    "वृद्ध": "senior citizen pension old age",
    "आरोग्य": "health hospital insurance mjpjay ayushman",
    "घरकुल": "housing house awas pmay ramabai shabari",
    "दिव्यांग": "disability udid divyang",
    "रोजगार": "employment job internship skill",
    "कर्ज": "loan mudra business entrepreneurship",
    "कागदपत्रे": "documents required certificate",
    # Hindi -> English keywords
    "किसान": "farmer agriculture kisan crop",
    "किसानों": "farmer agriculture kisan crop",
    "छात्र": "student scholarship education",
    "छात्रवृत्ति": "scholarship student education",
    "महिलाओं": "women woman girl",
    "वरिष्ठ": "senior citizen pension old age",
    "स्वास्थ्य": "health hospital insurance ayushman",
    "आवास": "housing house awas pmay",
    "रोजगार": "employment job internship skill",
    "दस्तावेज": "documents required certificate",
}


def detect_language(text: str, preferred: str = "en") -> str:
    if not text:
        return preferred if preferred in ("en", "mr", "hi") else "en"
    has_devanagari = bool(re.search(r"[\u0900-\u097F]", text))
    if not has_devanagari:
        # Check romanized Marathi/Hindi hints
        lower = text.lower()
        if any(w in lower.split() for w in ("mala", "konatya", "shethkari", "kagadpatre", "yojana", "aahe")):
            return "mr"
        if any(w in lower.split() for w in ("mujhe", "kaun", "kaise", "dastavez", "yojanaen")):
            return "hi"
        return "en"

    tokens = set(re.findall(r"[\u0900-\u097F]+", text))
    mr_hits = len(tokens & MARATHI_MARKERS)
    hi_hits = len(tokens & HINDI_MARKERS)
    # Marathi specific vowel/suffixes like ण्या, साठी, तून, तल्या
    if re.search(r"(साठी|ल्या|ण्या|तील|आहेत|लागतात|शकतात)", text):
        mr_hits += 2
    if mr_hits > hi_hits:
        return "mr"
    if hi_hits > mr_hits:
        return "hi"
    return preferred if preferred in ("mr", "hi") else "mr"


def extract_income_from_query(text: str) -> float | None:
    normalized = (text or "").translate(DEVANAGARI_DIGITS).lower()
    lakh_m = re.search(r"(\d+(?:\.\d+)?)\s*(?:lakh|lac|लाख|लख)", normalized)
    if lakh_m:
        return float(lakh_m.group(1)) * 100000
    num_m = re.search(r"(?:rs\.?|inr|₹|उत्पन्न|आय|income)\s*[:\-]?\s*(\d[\d,]{3,8})", normalized)
    if num_m:
        return float(num_m.group(1).replace(",", ""))
    return None


def expand_query(text: str) -> str:
    normalized = (text or "").translate(DEVANAGARI_DIGITS)
    extras = []
    for token in re.findall(r"[\w\u0900-\u097F]+", normalized.lower()):
        if token in SYNONYM_MAP:
            extras.append(SYNONYM_MAP[token])
    return f"{normalized} {' '.join(extras)}".strip()


class MultilingualSchemeRAG:
    def __init__(self, schemes_list: list[dict] | None = None):
        self.schemes = schemes_list or self._load_default_schemes()
        self.vectorizer = TfidfVectorizer(ngram_range=(1, 2), min_df=1)
        self.corpus_matrix = None
        self._build_index()

    def _load_default_schemes(self) -> list[dict]:
        with open(SCHEMES_PATH, "r", encoding="utf-8") as f:
            return json.load(f)

    def _build_index(self):
        docs = []
        for s in self.schemes:
            t = s.get("translations", {})
            en = t.get("en", {})
            mr = t.get("mr", {})
            hi = t.get("hi", {})
            doc_names = " ".join([d.get("doc_type", "") for d in s.get("required_documents", [])])
            blob = " ".join([
                s.get("scheme_code", ""),
                s.get("gov_level", ""),
                s.get("department", ""),
                s.get("category", ""),
                s.get("target_beneficiaries", ""),
                s.get("occupation_requirement", ""),
                s.get("caste_requirement", ""),
                en.get("scheme_name", ""),
                en.get("purpose", ""),
                en.get("description", ""),
                en.get("benefits_summary", ""),
                en.get("eligibility_summary", ""),
                mr.get("scheme_name", ""),
                mr.get("purpose", ""),
                mr.get("benefits_summary", ""),
                hi.get("scheme_name", ""),
                hi.get("purpose", ""),
                hi.get("benefits_summary", ""),
                doc_names,
            ])
            docs.append(blob)
        if docs:
            self.corpus_matrix = self.vectorizer.fit_transform(docs)

    def refresh_schemes(self, schemes_list: list[dict]):
        if schemes_list:
            self.schemes = schemes_list
            self._build_index()

    def _detect_intent(self, query: str) -> str:
        q = query.lower()
        if any(k in q for k in ("document", "doc", "कागदपत्र", "दस्तावेज", "certificate", "दाखला")):
            return "documents"
        if any(k in q for k in ("apply", "procedure", "how to", "अर्ज", "आवेदन", "कसे", "कैसे", "portal")):
            return "apply"
        if any(k in q for k in ("eligible", "eligibility", "get", "पात्र", "मिळू", "मिल", "income", "उत्पन्न", "आय")):
            return "eligibility"
        return "discover"

    def _filter_by_profile_and_query(self, query: str, profile: dict[str, Any]) -> list[dict]:
        q_income = extract_income_from_query(query)
        eff_income = q_income if q_income is not None else profile.get("annual_family_income")
        eff_age = profile.get("age")
        eff_gender = profile.get("gender")
        eff_occ = (profile.get("occupation") or "").lower()

        expanded = expand_query(query)
        q_vec = self.vectorizer.transform([expanded])
        sims = cosine_similarity(q_vec, self.corpus_matrix)[0]

        scored = []
        for idx, s in enumerate(self.schemes):
            if s.get("status") == "Inactive":
                continue
            score = float(sims[idx])

            # Check hard compatibility with explicit query income or user profile
            if eff_income is not None and s.get("income_limit") is not None:
                if float(eff_income) > float(s["income_limit"]):
                    continue
                score += 0.08
            if eff_age is not None:
                if s.get("min_age") is not None and int(eff_age) < int(s["min_age"]):
                    continue
                if s.get("max_age") is not None and int(eff_age) > int(s["max_age"]):
                    continue
            if eff_gender and s.get("gender_requirement", "All") != "All":
                if s["gender_requirement"] != eff_gender:
                    continue
            if eff_occ and s.get("occupation_requirement", "All") != "All":
                if eff_occ in s["occupation_requirement"].lower():
                    score += 0.15

            scored.append((score, s))

        scored.sort(key=lambda x: x[0], reverse=True)
        return [{"similarity": sc, "scheme": sch} for sc, sch in scored]

    def answer(self, query: str, user_profile: dict[str, Any] | None = None, preferred_lang: str = "en") -> dict[str, Any]:
        profile = user_profile or {}
        lang = detect_language(query, preferred=preferred_lang)
        intent = self._detect_intent(query)

        # Check if query is clearly non-welfare / out-of-dataset
        candidates = self._filter_by_profile_and_query(query, profile)
        top_matches = [c for c in candidates if c["similarity"] >= 0.04][:4]

        # If general personal eligibility question ("which schemes am I eligible for?"), show top profile-matched active schemes even if TF-IDF overlap is low
        is_personal_ask = intent == "eligibility" or any(
            k in query.lower() for k in ("eligible", "government scheme", "सरकारी योजना", "सरकारी योजनाएं", "मिळू शकतात", "मिल सकती")
        )
        if not top_matches and is_personal_ask:
            top_matches = candidates[:4]

        if not top_matches:
            unverified_msg = {
                "en": "I could not find a verified government scheme matching your query in our official database. Please verify on https://www.myscheme.gov.in/ or rephrase with your category (e.g., Farmer, Student, Women, Senior Citizen, Housing).",
                "mr": "आमच्या अधिकृत डेटाबेसमध्ये तुमच्या प्रश्नाशी जुळणारी सत्यापित सरकारी योजना आढळली नाही. कृपया https://www.myscheme.gov.in/ तपासा किंवा तुमचा प्रवर्ग (उदा. शेतकरी, विद्यार्थी, महिला, ज्येष्ठ नागरिक) नमूद करा.",
                "hi": "हमारे सत्यापित डेटाबेस में आपके प्रश्न से संबंधित कोई योजना नहीं मिली। कृपया https://www.myscheme.gov.in/ देखें या अपनी श्रेणी (जैसे किसान, छात्र, महिला, वरिष्ठ नागरिक) स्पष्ट करें।",
            }
            return {
                "language": lang,
                "intent": intent,
                "reply": unverified_msg[lang],
                "sources": [],
                "follow_up_questions": [],
            }

        lines = []
        sources = []

        header = {
            "en": "Based on our verified Maharashtra & Central Government scheme database, here are the relevant schemes:",
            "mr": "आमच्या सत्यापित महाराष्ट्र व केंद्र शासनाच्या योजना डेटाबेसनुसार उपयुक्त योजना खालीलप्रमाणे आहेत:",
            "hi": "हमारे सत्यापित महाराष्ट्र एवं केंद्र सरकार योजना डेटाबेस के अनुसार उपयुक्त योजनाएं इस प्रकार हैं:",
        }
        lines.append(header[lang])

        for item in top_matches:
            s = item["scheme"]
            tr = s.get("translations", {}).get(lang) or s.get("translations", {}).get("en", {})
            name = tr.get("scheme_name", s.get("scheme_code"))
            benefits = tr.get("benefits_summary", "")
            elig = tr.get("eligibility_summary", "")
            proc = tr.get("application_procedure", "")
            docs_list = ", ".join([d.get("doc_type", "") for d in s.get("required_documents", [])])

            if intent == "documents":
                entry = (
                    f"\n• **{name}** ({s.get('gov_level')})\n"
                    f"  Required Documents: {docs_list}\n"
                    f"  Official Portal: {s.get('official_apply_url')} (Verified: {s.get('last_verified_date')})"
                )
                if lang == "mr":
                    entry = (
                        f"\n• **{name}** ({s.get('gov_level')})\n"
                        f"  आवश्यक कागदपत्रे: {docs_list}\n"
                        f"  अधिकृत पोर्टल: {s.get('official_apply_url')} (पडताळणी: {s.get('last_verified_date')})"
                    )
                elif lang == "hi":
                    entry = (
                        f"\n• **{name}** ({s.get('gov_level')})\n"
                        f"  आवश्यक दस्तावेज: {docs_list}\n"
                        f"  आधिकारिक पोर्टल: {s.get('official_apply_url')} (सत्यापित: {s.get('last_verified_date')})"
                    )
            elif intent == "apply":
                entry = (
                    f"\n• **{name}**\n"
                    f"  How to Apply: {proc}\n"
                    f"  Official Link: {s.get('official_apply_url')} (Verified: {s.get('last_verified_date')})"
                )
                if lang == "mr":
                    entry = (
                        f"\n• **{name}**\n"
                        f"  अर्ज प्रक्रिया: {proc}\n"
                        f"  अधिकृत लिंक: {s.get('official_apply_url')} (पडताळणी: {s.get('last_verified_date')})"
                    )
                elif lang == "hi":
                    entry = (
                        f"\n• **{name}**\n"
                        f"  आवेदन प्रक्रिया: {proc}\n"
                        f"  आधिकारिक लिंक: {s.get('official_apply_url')} (सत्यापित: {s.get('last_verified_date')})"
                    )
            else:
                if lang == "mr":
                    entry = (
                        f"\n• **{name}** ({s.get('category')})\n"
                        f"  लाभ: {benefits}\n"
                        f"  पात्रता: {elig}\n"
                        f"  कागदपत्रे: {docs_list}\n"
                        f"  अधिकृत वेबसाईट: {s.get('official_apply_url')} (पडताळणी: {s.get('last_verified_date')})"
                    )
                elif lang == "hi":
                    entry = (
                        f"\n• **{name}** ({s.get('category')})\n"
                        f"  लाभ: {benefits}\n"
                        f"  पात्रता: {elig}\n"
                        f"  दस्तावेज: {docs_list}\n"
                        f"  आधिकारिक लिंक: {s.get('official_apply_url')} (सत्यापित: {s.get('last_verified_date')})"
                    )
                else:
                    entry = (
                        f"\n• **{name}** ({s.get('category')})\n"
                        f"  Benefit: {benefits}\n"
                        f"  Eligibility: {elig}\n"
                        f"  Documents: {docs_list}\n"
                        f"  Official URL: {s.get('official_apply_url')} (Verified: {s.get('last_verified_date')})"
                    )
            lines.append(entry)
            sources.append({
                "scheme_code": s.get("scheme_code"),
                "scheme_name": name,
                "official_url": s.get("official_apply_url"),
                "source_url": s.get("official_source_url"),
                "last_verified_date": s.get("last_verified_date"),
            })

        follow_ups = []
        if profile.get("annual_family_income") is None and extract_income_from_query(query) is None:
            follow_ups.append({
                "en": "What is your annual family income? (Sharing helps narrow exact income-capped schemes.)",
                "mr": "तुमचे वार्षिक कौटुंबिक उत्पन्न किती आहे?",
                "hi": "आपकी वार्षिक पारिवारिक आय कितनी है?",
            }[lang])
        if not profile.get("occupation"):
            follow_ups.append({
                "en": "What is your occupation (Student, Farmer, Self-Employed, Worker)?",
                "mr": "तुमचा व्यवसाय कोणता आहे (विद्यार्थी, शेतकरी, स्वयंरोजगार, कामगार)?",
                "hi": "आपका व्यवसाय क्या है (छात्र, किसान, स्वरोजगार, श्रमिक)?",
            }[lang])

        disclaimer = {
            "en": "\n\nNote: Informational guidance only. Final approval is determined by the concerned government authority.",
            "mr": "\n\nटीप: ही माहिती केवळ मार्गदर्शनासाठी आहे. अंतिम पात्रता व मंजुरी संबंधित शासकीय कार्यालयाकडून ठरवली जाते.",
            "hi": "\n\nनोट: यह जानकारी केवल मार्गदर्शन के लिए है। अंतिम पात्रता एवं स्वीकृति संबंधित सरकारी प्राधिकरण द्वारा तय की जाती है।",
        }
        lines.append(disclaimer[lang])

        return {
            "language": lang,
            "intent": intent,
            "reply": "\n".join(lines),
            "sources": sources,
            "follow_up_questions": follow_ups,
        }
