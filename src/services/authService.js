import {
  auth,
  db,
  doc,
  setDoc,
  getDoc,
  provider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "../firebase";

// ---------------------- SIGNUP ----------------------
export const registerUser = async (form) => {
  const userCred = await createUserWithEmailAndPassword(
    auth,
    form.email,
    form.password
  );

  const user = userCred.user;

  // Save extra data in Firestore
  await setDoc(doc(db, "users", user.uid), {
    name: form.name,
    email: form.email,
    phone: form.phone,
    gender: form.gender,
    dob: form.dob,
    address: form.address,
    role: form.role,
    createdAt: new Date(),
  });

  return user;
};

// ---------------------- LOGIN ----------------------
export const loginUser = async (email, password) => {
  return await signInWithEmailAndPassword(auth, email, password);
};

// ---------------------- GOOGLE LOGIN ----------------------
export const loginWithGoogle = async () => {
  const result = await signInWithPopup(auth, provider);
  const user = result.user;

  // Check if already stored
  const docRef = doc(db, "users", user.uid);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    await setDoc(docRef, {
      name: user.displayName,
      email: user.email,
      phone: user.phoneNumber || "",
      gender: "",
      dob: "",
      address: "",
      role: "Patient",
      createdAt: new Date(),
    });
  }

  return user;
};

// ---------------------- LOGOUT ----------------------
export const logoutUser = async () => {
  await signOut(auth);
};
