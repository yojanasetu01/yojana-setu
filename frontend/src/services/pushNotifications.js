import { Capacitor } from '@capacitor/core';
import { PushNotifications } from '@capacitor/push-notifications';
import { getApps, initializeApp } from 'firebase/app';
import { deleteToken, getMessaging, getToken, onMessage } from 'firebase/messaging';
import { apiRequest } from './api';

const STORAGE_KEY = 'yojana-setu-push-token';

function firebaseConfig() {
  return {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID
  };
}

function getFirebaseApp() {
  return getApps()[0] || initializeApp(firebaseConfig());
}

function getStoredToken() {
  return localStorage.getItem(STORAGE_KEY);
}

async function registerWebPush() {
  if (!('Notification' in window) || !('serviceWorker' in navigator)) {
    throw new Error('Push notifications are not supported in this browser.');
  }

  const permission = await Notification.requestPermission();
  if (permission !== 'granted') {
    throw new Error('Notification permission was not granted.');
  }

  if (!import.meta.env.VITE_FIREBASE_API_KEY || !import.meta.env.VITE_FIREBASE_VAPID_KEY) {
    throw new Error('Web push is not configured yet.');
  }

  const firebaseApp = getFirebaseApp();
  const messaging = getMessaging(firebaseApp);
  const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
  await navigator.serviceWorker.ready;
  const token = await getToken(messaging, {
    vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
    serviceWorkerRegistration: registration
  });

  if (!token) throw new Error('Could not create a push subscription.');
  await apiRequest('/notifications/devices', {
    method: 'POST',
    body: { token, platform: 'web' }
  });
  localStorage.setItem(STORAGE_KEY, token);

  onMessage(messaging, (payload) => {
    if (document.visibilityState === 'visible') {
      new Notification(payload.notification?.title || 'Yojana Setu', {
        body: payload.notification?.body || '',
        icon: '/favicon.ico'
      });
    }
  });

  return token;
}

async function registerNativePush() {
  const permission = await PushNotifications.requestPermissions();
  if (permission.receive !== 'granted') {
    throw new Error('Notification permission was not granted.');
  }

  return new Promise(async (resolve, reject) => {
    let settled = false;
    const registrationListener = await PushNotifications.addListener('registration', async ({ value }) => {
      try {
        await apiRequest('/notifications/devices', {
          method: 'POST',
          body: { token: value, platform: 'android' }
        });
        localStorage.setItem(STORAGE_KEY, value);
        settled = true;
        resolve(value);
      } catch (error) {
        settled = true;
        reject(error);
      }
    });
    const errorListener = await PushNotifications.addListener('registrationError', ({ error }) => {
      settled = true;
      reject(new Error(error || 'FCM registration failed.'));
    });

    await PushNotifications.register();
    setTimeout(() => {
      if (!settled) reject(new Error('Push registration timed out.'));
      registrationListener.remove();
      errorListener.remove();
    }, 15000);
  });
}

export async function enablePushNotifications() {
  if (Capacitor.isNativePlatform()) return registerNativePush();
  return registerWebPush();
}

export async function disablePushNotifications() {
  const token = getStoredToken();
  if (token) {
    await apiRequest('/notifications/devices', {
      method: 'DELETE',
      body: { token }
    });
  }

  if (Capacitor.isNativePlatform()) {
    await PushNotifications.unregister();
  } else {
    const app = getFirebaseApp();
    const messaging = getMessaging(app);
    await deleteToken(messaging).catch(() => {});
  }
  localStorage.removeItem(STORAGE_KEY);
}

export async function getPushNotificationStatus() {
  if (Capacitor.isNativePlatform()) {
    return Boolean(getStoredToken());
  }
  return Boolean(getStoredToken()) && Notification.permission === 'granted';
}

export async function sendTestPushNotification() {
  return apiRequest('/notifications/test', { method: 'POST' });
}
