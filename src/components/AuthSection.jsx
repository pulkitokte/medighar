// src/components/AuthSection.jsx
import React, { useState, useEffect } from "react";
import { auth, provider, signInWithPopup, signOut, db } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import "./AuthSection.css";

export default function AuthSection() {
  const [user, setUser] = useState(null);

  // 🔄 Listen for login/logout state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // 🧠 Login and store data in Firestore
  const handleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const loggedUser = result.user;

      const userRef = doc(db, "users", loggedUser.uid);
      const docSnap = await getDoc(userRef);

      // 👇 Only save if user not already in database
      if (!docSnap.exists()) {
        await setDoc(userRef, {
          name: loggedUser.displayName,
          email: loggedUser.email,
          photoURL: loggedUser.photoURL,
          joinedAt: new Date().toISOString(),
        });
        console.log("✅ User added to Firestore");
      } else {
        console.log("⚙️ User already exists");
      }
    } catch (error) {
      console.error("❌ Login error:", error);
    }
  };

  // 🚪 Logout
  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <div className="auth-container">
      {user ? (
        <div className="user-info">
          <img src={user.photoURL} alt="profile" />
          <p>Welcome, {user.displayName} 👋</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <button onClick={handleLogin}>Login with Google</button>
      )}
    </div>
  );
}
