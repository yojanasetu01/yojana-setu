# Push Notifications Setup

The project uses Firebase Cloud Messaging (FCM) for Android and website push
notifications. Firebase's Spark plan is free for standard FCM usage.

The Firebase project currently configured for this repository is
`yojana-setu-notifications`. It has web and Android apps registered:

- Android package: `com.example.app`
- Web app ID: `1:874471628935:web:70a0ba740386a93048d822`
- Sender ID: `874471628935`
- Web Push certificate: generated

Do not commit service-account JSON or private keys. `google-services.json`
is kept locally for Android builds and is ignored by Git because it contains
project-specific registration data. Recreate/provision it in CI from Firebase
project settings before a clean Android build.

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

For this project, `frontend/android/app/google-services.json` must exist
locally for Android builds. The file was downloaded from Firebase project
settings and is ignored by Git.

Set the Firebase service account JSON in `backend/.env` or the backend host:

```env
FIREBASE_SERVICE_ACCOUNT_JSON={"type":"service_account",...}
```

The JSON must remain one environment-variable value. Replace actual newlines
inside `private_key` with `\n`.

The backend host (for example Render) must also receive the same
`FIREBASE_SERVICE_ACCOUNT_JSON` value. Restart/redeploy the backend after
setting it.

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

Before end-to-end testing:

1. Run `database/migrations/003_push_notifications.sql` in Supabase SQL Editor.
2. Confirm `push_devices` exists and RLS policies are enabled.
3. Redeploy the backend with `FIREBASE_SERVICE_ACCOUNT_JSON`.
4. Redeploy the website or static frontend with all `VITE_FIREBASE_*` values.
5. Rebuild and install the Android APK after adding
   `frontend/android/app/google-services.json`.

After login, open Profile > Settings and select **Allow Notifications**.
Use **Send Test Notification** to verify that a notification reaches the
selected browser or installed app.

## Current implementation status

- Profile opt-in/opt-out controls: implemented.
- Web Push + foreground handling: implemented.
- Android FCM registration: implemented.
- Test notification API and UI: implemented.
- Firebase web project/app + VAPID: configured.
- Android Firebase app + `google-services.json`: configured locally.
- Firebase Admin credentials: configured locally.
- Supabase `push_devices` migration: applied in the Supabase database
  (`push_devices` table and 4 RLS policies verified).
- Render backend: `FIREBASE_SERVICE_ACCOUNT_JSON` configured and a
  Firebase-enabled backend deploy triggered.
- Render static website: all `VITE_FIREBASE_*` values configured and a
  Firebase-enabled website deploy triggered.
- Hosted backend/website: availability verified.
- Closed-app end-to-end testing: pending installation of the rebuilt APK
  and a signed-in test notification from Profile > Settings.
