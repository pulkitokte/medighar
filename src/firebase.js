// firebase.js
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
} from "firebase/auth";

import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore";

import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAsdTOyT8Wf5L4cbJvMCB-CINyROmMUcVA",
  authDomain: "medighar-7d65b.firebaseapp.com",
  projectId: "medighar-7d65b",
  storageBucket: "medighar-7d65b.appspot.com", // <-- FIXED
  messagingSenderId: "576674430463",
  appId: "1:576674430463:web:6f6b06d79576522d48fbca",
};

const app = initializeApp(firebaseConfig);

// Auth
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Firestore
const db = getFirestore(app);

// Storage
const storage = getStorage(app);

export {
  auth,
  provider,
  signInWithPopup,
  signOut,
  db,
  doc,
  setDoc,
  getDoc,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  storage,
};
