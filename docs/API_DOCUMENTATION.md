# YOJANA SETU — REST API Documentation

Base URL (Local): `http://localhost:5000/api`  
ML/OCR/RAG Microservice: `http://localhost:8000`

## Public & Scheme Endpoints
- `GET /api/health` — Service & Supabase health check
- `GET /api/schemes?lang=en|mr|hi&search=&gov_level=&category=&department=&state=&sort=&page=&limit=` — Paginated verified schemes
- `GET /api/schemes/:id?lang=en|mr|hi` — Complete scheme detail with translations, rules, documents, sources
- `POST /api/schemes/compare` — Side-by-side comparison (`{ scheme_ids: [], lang }`)
- `GET /api/ml/metrics` — Decision Tree vs Random Forest comparison metrics & feature importance

## Authenticated Citizen Endpoints (`Authorization: Bearer <Supabase JWT>`)
- `POST /api/eligibility/evaluate` — Stage-1 Rule evaluation + Stage-2 ML ranking for self or `family_member_id`
- `GET /api/eligibility/history` — User eligibility audit history
- `GET / POST /api/family`, `PUT / DELETE /api/family/:id` — Independent family member profiles
- `GET /api/documents`, `POST /api/documents/upload` — Private encrypted Supabase upload + OpenCV/Tesseract OCR scan
- `GET /api/documents/:id/preview` — Short-lived (120s) signed URL preview
- `DELETE /api/documents/:id` — Delete document from storage & DB
- `GET /api/documents/checklist/:schemeId` & `/pdf` — Scheme-wise missing document checklist & PDF export
- `GET /api/chatbot/conversations`, `POST /api/chatbot/ask` — Multilingual RAG assistant
- `GET / PUT /api/profile`, `POST /api/profile/consents`, `GET /api/profile/export`, `POST /api/profile/delete-request`
- `GET /api/saved-schemes`, `POST /api/saved-schemes/toggle`
- `POST /api/schemes/report` — Report incorrect scheme info

## Admin Endpoints (`role = 'admin'` verified server-side)
- `GET /api/admin/analytics`
- `GET / POST /api/admin/schemes`, `PUT /api/admin/schemes/:id`
- `GET /api/admin/audit`
- `PUT /api/admin/reports/:id`
