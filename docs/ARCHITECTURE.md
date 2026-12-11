# YOJANA SETU — System Architecture & Diagrams

## 1. High-Level System Architecture
```mermaid
flowchart LR
    U[Citizen / Admin Browser] -->|HTTPS| FE[React + Vite + Tailwind Frontend]
    FE -->|Auth / Avatar Storage| SBAuth[Supabase Auth & Storage]
    FE -->|REST API + JWT| BE[Node.js + Express Backend]
    BE -->|RLS Queries & Service Seed| SBDB[(Supabase PostgreSQL)]
    BE -->|Stage-2 Ranking / OCR / RAG| ML[Python FastAPI ML/OCR/RAG Service]
    ML -->|Models & KB| KB[(Scikit-learn Models + Verified Schemes)]
```

## 2. Two-Stage Eligibility & ML Pipeline
```mermaid
flowchart TD
    P[User or Family Member Profile] --> S1[Stage 1: Rule-Based Eligibility Engine]
    S1 -->|All Mandatory Rules Pass| E[Status: ELIGIBLE]
    S1 -->|Any Mandatory Rule Fails| NE[Status: NOT_ELIGIBLE]
    S1 -->|Required Profile Field Null| NMI[Status: NEED_MORE_INFO]
    E --> S2[Stage 2: Random Forest / Decision Tree Ranker]
    S2 --> R[Ranked Eligible Schemes + Explainable Reasons]
```

## 3. Database Entity-Relationship Overview
```mermaid
erDiagram
    PROFILES ||--o{ FAMILY_MEMBERS : manages
    PROFILES ||--o{ USER_DOCUMENTS : uploads
    PROFILES ||--o{ ELIGIBILITY_RESULTS : evaluates
    PROFILES ||--o{ CHATBOT_CONVERSATIONS : chats
    SCHEMES ||--o{ SCHEME_TRANSLATIONS : has
    SCHEMES ||--o{ SCHEME_ELIGIBILITY_RULES : defines
    SCHEMES ||--o{ SCHEME_REQUIRED_DOCUMENTS : requires
    USER_DOCUMENTS ||--|| DOCUMENT_EXTRACTED_DATA : extracts
    USER_DOCUMENTS ||--|| DOCUMENT_VERIFICATION_RESULTS : verifies
```
