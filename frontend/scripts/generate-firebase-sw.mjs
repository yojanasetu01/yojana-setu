import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const templatePath = resolve('scripts/firebase-messaging-sw.template.js');
const outputPath = resolve('public/firebase-messaging-sw.js');
const template = readFileSync(templatePath, 'utf8');

const replacements = {
  '__FIREBASE_API_KEY__': process.env.VITE_FIREBASE_API_KEY || '',
  '__FIREBASE_AUTH_DOMAIN__': process.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  '__FIREBASE_PROJECT_ID__': process.env.VITE_FIREBASE_PROJECT_ID || '',
  '__FIREBASE_STORAGE_BUCKET__': process.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  '__FIREBASE_MESSAGING_SENDER_ID__': process.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  '__FIREBASE_APP_ID__': process.env.VITE_FIREBASE_APP_ID || ''
};

let output = template;
for (const [placeholder, value] of Object.entries(replacements)) {
  output = output.replaceAll(placeholder, value.replaceAll('\\', '\\\\').replaceAll('"', '\\"'));
}
writeFileSync(outputPath, output);
