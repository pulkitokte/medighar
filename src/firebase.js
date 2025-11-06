import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAsdTOyT8Wf5L4cbJvMCB-CINyROmMUcVA",
  authDomain: "medighar-7d65b.firebaseapp.com",
  projectId: "medighar-7d65b",
  storageBucket: "medighar-7d65b.firebasestorage.app",
  messagingSenderId: "576674430463",
  appId: "1:576674430463:web:6f6b06d79576522d48fbca",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);

export { auth, provider, signInWithPopup, signOut, db };
