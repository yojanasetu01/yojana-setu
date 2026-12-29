# Push Notifications Setup

The project uses Firebase Cloud Messaging (FCM) for Android and website push
notifications. Firebase's Spark plan is free for standard FCM usage.

## 1. Create and configure Firebase

1. Create a Firebase project.
2. Add a Web app and copy the public web configuration.
3. Add an Android app with package name `com.example.app`.
4. Download `google-services.json` and place it at
   `frontend/android/app/google-services.json`.
5. In Project Settings > Cloud Messaging, create a Web Push certificate and
   copy the VAPID public key.
6. Create a service account, download its JSON key, and store it only in
   deployment environment variables. Never commit this JSON.

## 2. Database migration

Run `database/migrations/003_push_notifications.sql` in Supabase SQL Editor.

## 3. Environment variables

Set the Firebase web values in `frontend/.env`:

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
VITE_FIREBASE_VAPID_KEY=...
```

Set the Firebase service account JSON in `backend/.env` or the backend host:

```env
FIREBASE_SERVICE_ACCOUNT_JSON={"type":"service_account",...}
```

The JSON must remain one environment-variable value. Replace actual newlines
inside `private_key` with `\n`.

## 4. Build and deploy

```bash
cd frontend
npm install
npm run build
npx cap sync android
cd android
./gradlew assembleDebug
```

Deploy the website build and backend with the environment variables above.
The APK is copied to `frontend/public/yojana-setu.apk` for download.

After login, open Profile > Settings and select **Allow Notifications**.
Use **Send Test Notification** to verify that a notification reaches the
selected browser or installed app.
