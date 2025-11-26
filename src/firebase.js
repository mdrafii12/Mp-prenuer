// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDPtgBaMfEED5tmwrIZ7dKVi_GWgMll0TM",
  authDomain: "mafia-prenuer.firebaseapp.com",
  projectId: "mafia-prenuer",
  storageBucket: "mafia-prenuer.firebasestorage.app",
  messagingSenderId: "386803566826",
  appId: "1:386803566826:web:f280d777b16c06245aef93",
  measurementId: "G-YHG1181LFH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);


// ✅ Initialize Auth
export const auth = getAuth(app);

// ✅ Initialize Firestore
export const db = getFirestore(app);

export default app;
