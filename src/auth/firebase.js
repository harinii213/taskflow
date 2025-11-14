// src/auth/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // ✅ import added

// ✅ Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDfGjqiLlldK17DPZJgFUFrkn6kAYoDfwI",
  authDomain: "task-flow-a2eed.firebaseapp.com",
  projectId: "task-flow-a2eed",
  storageBucket: "task-flow-a2eed.firebasestorage.app",
  messagingSenderId: "162152484837",
  appId: "1:162152484837:web:66789fc33497603ceae90c",
  measurementId: "G-N5P2KKHXYN"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
