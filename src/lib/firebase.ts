import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDPj7dnmnuKMXFZUN5Qa8GtDMxckYYuMWk',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'addstillinternship.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'addstillinternship',
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'addstillinternship.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '644642633847',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:644642633847:web:7d32fab35856a2f7c22e72',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-GWS2N6G2KQ',
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// Initialize Analytics safely in supported browser environments
export let analytics: ReturnType<typeof getAnalytics> | null = null;
if (typeof window !== 'undefined') {
  isSupported()
    .then((supported) => {
      if (supported) {
        analytics = getAnalytics(app);
      }
    })
    .catch(() => {
      // Analytics unavailable (e.g., restricted browser or ad blocker)
    });
}
