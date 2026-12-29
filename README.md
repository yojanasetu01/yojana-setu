# YOJANA SETU — AI Government Welfare Assistant

**Diploma Final Year Mega Project (AIML Department)**  
Real-World, Free & Open-Source Multilingual Government Scheme Discovery, Eligibility & Document Intelligence Platform for Indian Citizens (with special focus on Maharashtra).

> **Disclaimer:** *This platform provides informational guidance only. Final eligibility and approval for any government scheme are determined by the concerned government authority.*

---

## Key Features (Zero Paid APIs)
1. **Verified 54+ Government Schemes Dataset**: Maharashtra & Central Government schemes with English, मराठी, and हिंदी translations, official portal URLs, and last verified dates stored in **Supabase PostgreSQL**.
2. **2-Stage Eligibility + Machine Learning Engine**:
   - **Stage 1 (Rule-Based Engine)**: Deterministic evaluation returning `ELIGIBLE`, `NOT_ELIGIBLE`, or `NEED_MORE_INFO` (never assumes missing fields = ineligible).
   - **Stage 2 (Scikit-learn ML Ranker)**: Compares `DecisionTreeClassifier` vs `RandomForestClassifier` and ranks only Stage-1 eligible schemes by relevance.
3. **Smart OCR & Document Verification**: OpenCV preprocessing + Tesseract OCR (`eng`, `mar`, `hin`) with Aadhaar masking (`XXXX-XXXX-1234`), profile mismatch detection, expiry checks, scheme-wise missing document checklist, and downloadable PDF checklist.
4. **Family Welfare Analysis**: Independent profiles and eligibility reports per family member.
5. **Multilingual RAG Chatbot**: 100% free & offline-capable TF-IDF + NLP retrieval across Marathi, Hindi, and English backed strictly by the verified scheme database.
6. **Supabase Authentication & Privacy**: Email OTP signup verification, JWT session protection, Row Level Security (RLS), private document storage, consent management, data export, and deletion requests.
7. **Admin Verification Console**: Role-protected dashboard for managing schemes, update history, audit logs, and flagged reports.
8. **Opt-in Push Notifications**: Free Firebase Cloud Messaging integration for website and Android app notifications, including profile controls and a test notification.

---

## Project Structure
```
yojana-setu/
├── frontend/          # React + Vite + Tailwind CSS + Framer Motion
├── backend/           # Node.js + Express REST API + Rule Engine + PDF Checklist
├── ml-service/        # Python FastAPI + Scikit-learn + OpenCV/Tesseract + RAG
├── database/          # Supabase SQL Migrations & 54-Scheme Seeder
└── docs/              # Architecture Diagrams, API Docs, Testing & Deployment Guides
```

---

## Quick Setup & Run Guide

### 1. Supabase Database Setup (Free Tier)
1. Create a free project at https://supabase.com.
2. Open **SQL Editor** in your Supabase Dashboard and execute:
   - `database/migrations/001_initial_schema.sql`
   - `database/migrations/002_rls_and_storage.sql`
   - `database/migrations/003_push_notifications.sql`
3. In **Authentication → Providers → Email**, ensure **Confirm email** is enabled (and configure the OTP email template to show `{{ .Token }}` for 6-digit OTP verification).
4. Put the Project URL and Anon Key in `frontend/.env`; put the Project URL, Anon Key, and Service Role Key in `backend/.env` (see `.env.example`). Never put the Service Role Key in the frontend.
5. Seed the 54 verified schemes:
   ```bash
   cd database/seed
   npm install
   npm run seed
   ```

### 2. Python AI/ML, OCR & Chatbot Service
```bash
# Install system Tesseract OCR with Marathi & Hindi language packs (macOS)
brew install tesseract tesseract-lang

cd ml-service
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python3 -m app.ml.train_models
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

### 3. Node.js Express Backend
```bash
cd backend
npm install
npm run dev
```

### 4. React + Vite Frontend
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

### 5. Free Push Notifications (Website + Android)
The notification implementation uses Firebase Cloud Messaging (FCM).
Create/register the Firebase web and Android apps, configure the web VAPID key,
add the Firebase environment variables, and apply
`database/migrations/003_push_notifications.sql`. Detailed instructions,
including Android `google-services.json` and backend service-account setup,
are in [docs/PUSH_NOTIFICATIONS_SETUP.md](docs/PUSH_NOTIFICATIONS_SETUP.md).
After login, users can enable or disable notifications from
**Profile → Settings**.

### Open the project on a phone (same Wi-Fi)
1. Find your Mac's local IP:
   ```bash
   ipconfig getifaddr en0
   ```
2. Set `VITE_API_BASE_URL` in `frontend/.env` to `http://<MAC_IP>:5001/api` and `FRONTEND_URL` in `backend/.env` to `http://<MAC_IP>:5173`.
3. Start the backend and frontend. Vite is configured to allow LAN access:
   ```bash
   cd frontend
   npm run dev
   ```
4. On your phone, connected to the same Wi-Fi, open `http://<MAC_IP>:5173`. If your Mac's IP changes, update both environment values and restart the services.

### Build an Android APK with Capacitor
1. Keep the phone and Mac on the same Wi-Fi, and set `VITE_API_BASE_URL` in `frontend/.env` to `http://<MAC_IP>:5001/api`.
2. From `frontend`, run:
   ```bash
   npm install
   npm run android:build
   ```
3. Open `frontend/android` in Android Studio, or install the debug APK at `frontend/android/app/build/outputs/apk/debug/app-debug.apk`.

The debug APK needs the backend running on the Mac and reachable at that LAN IP. The Android cleartext setting is for local testing; use an HTTPS backend before distributing the app publicly.

### Host the full app on Render
Render deploys from a Git repository. In Render, choose **New → Blueprint**, connect this repository's `main` branch, and deploy `render.yaml`. It creates the ML service, API service, and static frontend at `https://yojanasetu.onrender.com`.

1. If the frontend service already exists, sync the Blueprint change to rename it to `yojanasetu` and confirm its Render URL is `https://yojanasetu.onrender.com`. Enter the Supabase Project URL, Anon Key, and Service Role Key for the API service. Enter the Supabase URL and Anon Key again for the frontend. Keep the Service Role Key only in Render/backend environment variables.
2. Set `FRONTEND_URL` on the API service to the assigned frontend URL. Set `VITE_API_BASE_URL` on the frontend to the assigned API URL ending in `/api`, then redeploy both services.
3. Check `https://<your-api-service>.onrender.com/api/health` and `https://<your-ml-service>.onrender.com/health`.
4. To build an Android APK that calls the hosted API, set `VITE_API_BASE_URL` in `frontend/.env` to the same API URL and run:
   ```bash
   cd frontend
   npm run android:build
   ```
5. Install `frontend/android/app/build/outputs/apk/debug/app-debug.apk` on the phone. This build calls the hosted HTTPS API, so the Mac and phone do not need to be on the same Wi-Fi.

Render's free web services can sleep when idle, so the first request after a while may take time. If a health check fails, check that service's Render logs and environment variables before rebuilding the APK.

### Publish the signed APK from the home page
1. Configure the local signing key in the ignored `frontend/android/keystore.properties` file; keep the keystore and its credentials backed up and never commit them.
2. From `frontend`, run `npm run build`, then from `frontend/android` run `./gradlew assembleRelease`.
3. Copy `frontend/android/app/build/outputs/apk/release/app-release.apk` to `frontend/public/yojana-setu.apk`, replacing the previous download. A newly created signing key means existing installations must be uninstalled before installing this APK.
4. Commit and push `render.yaml` and `frontend/public/yojana-setu.apk` to GitHub. Render redeploys the static frontend and serves the APK with download headers for mobile browsers.
5. On an Android phone, use the home-page **Download APK** button or open `https://<your-static-site>/yojana-setu.apk`. Allow the browser to download the file, then open it from Downloads and approve installation if Android asks. iPhones and iPads cannot install APK files.
