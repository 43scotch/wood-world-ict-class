// ============================================================
// FIREBASE CONFIGURATION — Wood World ICT Class
// ============================================================
// STEP 1: Go to https://console.firebase.google.com
// STEP 2: Create a project (or open your existing one)
// STEP 3: Click the </> web icon to register a web app
// STEP 4: Copy the config values below from the Firebase console
// STEP 5: Enable these Firebase services:
//         - Authentication > Sign-in method > Email/Password
//         - Firestore Database (start in production mode)
//         - Storage
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-storage.js";

// ↓ REPLACE THESE WITH YOUR FIREBASE PROJECT VALUES ↓
const firebaseConfig = {
  apiKey: "AIzaSyBR9uvx0_rezi0rfFHqKnbfU-dGb1ijTTQ",
  authDomain: "wood-world-ict-class.firebaseapp.com",
  projectId: "wood-world-ict-class",
  storageBucket: "wood-world-ict-class.firebasestorage.app",
  messagingSenderId: "820021762704",
  appId: "1:820021762704:web:b1c17ca1a1e6a18a931615",
  measurementId: "G-6ZVD99K229"
};
// ↑ REPLACE THESE WITH YOUR FIREBASE PROJECT VALUES ↑

const app = initializeApp(firebaseConfig);

export const auth    = getAuth(app);
export const db      = getFirestore(app);
export const storage = getStorage(app);

// Admin email — the first account you create with this email
// becomes the administrator. Change if needed.
export const ADMIN_EMAIL = "selormkoffi43@gmail.com";
