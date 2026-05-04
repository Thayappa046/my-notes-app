import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBASxIDjBXURzWpvWEANhaKAxD6mfAzZL4",
  authDomain: "mynotesapp-cf323.firebaseapp.com",
  projectId: "mynotesapp-cf323",
  storageBucket: "mynotesapp-cf323.firebasestorage.app",
  messagingSenderId: "994912866197",
  appId: "1:994912866197:web:9d22b78152692db467b09c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
export const db = getFirestore(app);
export const auth = getAuth(app);