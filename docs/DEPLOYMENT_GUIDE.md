# YOJANA SETU — Render Deployment Guide

Deploy the frontend, Node.js API, and Python ML service on Render, with Supabase for database, auth, and storage.

## 1. Set up Supabase

1. Create a Supabase project using the account you want to own it.
2. Run `database/migrations/001_initial_schema.sql` and `database/migrations/002_rls_and_storage.sql` in the Supabase SQL Editor.
3. In Authentication settings, enable email confirmation and configure the site URL and redirect URLs after the frontend is live.
4. Seed the 54 schemes once from your local machine. Put `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `backend/.env`, then run:
   ```bash
   cd database/seed
   npm install
   npm run seed
   ```

## 2. Deploy all services from the Render Blueprint

1. In Render, choose **New → Blueprint** and connect `yojanasetu01/yojana-setu` on the `main` branch.
2. Render reads `render.yaml` and creates the ML service, API service, and static frontend.
   The frontend service is named `yojanasetu`, so its URL should be `https://yojanasetu.onrender.com`. If the service already exists, sync the Blueprint and confirm the URL in the Render Dashboard.
3. Enter these values when prompted:
   - **API:** `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `FRONTEND_URL`
   - **Frontend:** `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_API_BASE_URL`
   - Keep `SUPABASE_SERVICE_ROLE_KEY` only in the API service and local seed environment. Never put it in a `VITE_` variable.
4. For the URL variables, use `https://yojanasetu.onrender.com` for the frontend and the URL Render assigns to the API. The frontend API URL must end in `/api`; for example, `https://yojana-setu-api.onrender.com/api`.
5. After the first deploy, set `FRONTEND_URL` in the API service to `https://yojanasetu.onrender.com` and set `VITE_API_BASE_URL` in the frontend service to the actual API URL plus `/api`. Save and redeploy the affected services.
6. Confirm the API health check at `https://<api-service>.onrender.com/api/health` and the ML health check at `https://<ml-service>.onrender.com/health`.
7. In Supabase Authentication URL settings, set `https://yojanasetu.onrender.com` as the site URL and add it to the allowed redirect URLs. Remove the old frontend URL from the allowed redirect URLs if it is listed there.

Render's free web services may sleep when idle, so the first request after a while can take longer. If a service fails, check its Render logs and environment variables before redeploying.
