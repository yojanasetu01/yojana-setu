# YOJANA SETU — Free-Tier Cloud Deployment Guide

Everything deploys on 100% Free Tiers with HTTPS enabled and zero paid API keys:

1. **Database, Auth & Storage (Supabase Free Tier)**
   - Run `001_initial_schema.sql` & `002_rls_and_storage.sql` in Supabase SQL Editor.
   - Run `cd database/seed && npm run seed` locally once to populate all 54 schemes.

2. **Python ML/OCR/RAG Service (Render Web Service — Free Tier)**
   - Root Directory: `ml-service`
   - Build Command: `pip install -r requirements.txt && python3 -m app.ml.train_models`
   - Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - Note: For Tesseract OCR on Linux Render, use a `Dockerfile` installing `tesseract-ocr tesseract-ocr-mar tesseract-ocr-hin`.

3. **Node.js Express Backend (Render Web Service — Free Tier)**
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment Variables: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ML_SERVICE_URL`, `FRONTEND_URL`.

4. **React Frontend (Vercel — Free Tier)**
   - Root Directory: `frontend`
   - Build Command: `npm run build`, Output Directory: `dist`
   - Environment Variables: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_API_BASE_URL`.
