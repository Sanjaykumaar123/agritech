'use client';

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  projectId: 'kisanmitra-4e7ow',
  appId: '1:960855734277:web:a2c3129e5471ed58c6c46c',
  storageBucket: 'kisanmitra-4e7ow.firebasestorage.app',
  apiKey: 'AIzaSyBRzloHsv8Q8_ooM09IE6xbGLQdyAybBto',
  authDomain: 'kisanmitra-4e7ow.firebaseapp.com',
  measurementId: '',
  messagingSenderId: '960855734277',
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
