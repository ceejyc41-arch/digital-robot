// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB76OjRKE1QDh3FZTBoAjJtCYiQlFobi6g",
  authDomain: "digitalrobot-firebase.firebaseapp.com",
  projectId: "digitalrobot-firebase",
  storageBucket: "digitalrobot-firebase.firebasestorage.app",
  messagingSenderId: "218717719719",
  appId: "1:218717719719:web:5b24170487ae2f5ee41f82",
  measurementId: "G-ZNVQQMDBL4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Only init Analytics in browser (avoids errors on Netlify/build and with ad blockers)
let analytics = null;
if (typeof window !== 'undefined') {
  try {
    analytics = getAnalytics(app);
  } catch (_) {
    // ignore (e.g. ad blockers, invalid measurementId)
  }
}

// Initialize Firestore
export const db = getFirestore(app);