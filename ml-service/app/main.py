"""
YOJANA SETU - FastAPI Microservice for ML Ranking, OpenCV+Tesseract OCR, and Multilingual RAG Chatbot.
100% Free/Open-Source Stack.
"""

import json
import os
from typing import Any
from fastapi import FastAPI, File, Form, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from app.chatbot.rag_engine import MultilingualSchemeRAG
from app.ml.predictor import SchemeRanker
from app.ocr.processor import process_document

app = FastAPI(
    title="Yojana Setu AI/ML, OCR & RAG Service",
    version="1.0.0",
    description="Scikit-learn Ranking, OpenCV+Tesseract OCR, and Multilingual RAG Service",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

ranker = SchemeRanker()
rag_bot = MultilingualSchemeRAG()


class RankRequest(BaseModel):
    citizen_profile: dict[str, Any]
    eligible_schemes: list[dict[str, Any]]
    model_choice: str = "random_forest"


class ChatRequest(BaseModel):
    query: str
    user_profile: dict[str, Any] = {}
    preferred_lang: str = "en"
    schemes: list[dict[str, Any]] | None = None


@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "yojana-setu-ml-ocr-rag",
        "schemes_indexed": len(rag_bot.schemes),
    }


@app.get("/ml/metrics")
def get_ml_metrics():
    return ranker.get_metrics()


@app.post("/ml/rank")
def rank_schemes(payload: RankRequest):
    ranked = ranker.rank_eligible_schemes(
        citizen_profile=payload.citizen_profile,
        eligible_schemes=payload.eligible_schemes,
        model_choice=payload.model_choice,
    )
    return {
        "model_used": "DecisionTreeClassifier" if payload.model_choice == "decision_tree" else "RandomForestClassifier",
        "ranked_schemes": ranked,
    }


@app.post("/ocr/process")
async def ocr_process_endpoint(
    file: UploadFile = File(...),
    declared_doc_type: str = Form("Other"),
    user_profile_json: str = Form("{}"),
):
    content = await file.read()
    try:
        profile = json.loads(user_profile_json)
    except json.JSONDecodeError:
        profile = {}
    result = process_document(
        file_bytes=content,
        mime_type=file.content_type or "",
        filename=file.filename or "",
        declared_doc_type=declared_doc_type,
        user_profile=profile,
    )
    return result


@app.post("/chatbot/ask")
def chatbot_ask(payload: ChatRequest):
    if payload.schemes:
        rag_bot.refresh_schemes(payload.schemes)
    return rag_bot.answer(
        query=payload.query,
        user_profile=payload.user_profile,
        preferred_lang=payload.preferred_lang,
    )


if __name__ == "__main__":
    import uvicorn

    port = int(os.environ.get("ML_PORT", 8000))
    uvicorn.run("app.main:app", host="0.0.0.0", port=port, reload=True)
