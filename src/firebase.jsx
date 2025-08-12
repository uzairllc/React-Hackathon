// src/firebase.jsx
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"; // ✅ Firestore added

// ✅ Correct Firebase config
// Import the functions you need from the SDKs you need
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBn2qLmp0Z2HvTqYfuOJNOJV-XcqpL2pG4",
  authDomain: "authentication-0921.firebaseapp.com",
  projectId: "authentication-0921",
  storageBucket: "authentication-0921.firebasestorage.app",
  messagingSenderId: "139265232185",
  appId: "1:139265232185:web:3b0ad2099da207c7932ce8",
  measurementId: "G-BS5P1FGXZV"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Auth setup
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// ✅ Firestore setup
const db = getFirestore(app);

export { auth, googleProvider, db };