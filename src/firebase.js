import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


const firebaseConfig = {
  apiKey: "AIzaSyBUBq5lAbdYRk4i9qFDcYgg7cIwZlQddfE",
  authDomain: "react-fa3a0.firebaseapp.com",
  projectId: "react-fa3a0",
  storageBucket: "react-fa3a0.firebasestorage.app",
  messagingSenderId: "62134328109",
  appId: "1:62134328109:web:ff7fe55a69afb8f16411a4",
  measurementId: "G-Q8N1S7Q482",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);