/**
 * firebase.js - Firebase Configuration and Initialization
 * 
 * This file initializes Firebase and exports the Realtime Database instance.
 * It acts as a single source of truth for Firebase services used in the app.
 * 
 * Key Concepts:
 * - initializeApp(): Initializes Firebase with your project credentials
 * - getDatabase(): Returns reference to Firebase Realtime Database
 */

import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

/**
 * Firebase Configuration
 * 
 * These credentials identify your Firebase project.
 * Get these from Firebase Console: Project Settings → Your apps → Web
 * 
 * WARNING: In production, use environment variables to hide sensitive data!
 * Store in .env.local file and use: import.meta.env.VITE_API_KEY
 */
const firebaseConfig = {
  apiKey: "AIzaSyAgGQcO8Y27WWs3d_3WKyj90e1HMg39TPc",
  authDomain: "bookreading-3993b.firebaseapp.com",
  databaseURL: "https://bookreading-3993b-default-rtdb.firebaseio.com",
  projectId: "bookreading-3993b",
  storageBucket: "bookreading-3993b.firebasestorage.app",
  messagingSenderId: "1038201709908",
  appId: "1:1038201709908:web:6112b1c0cdcf45fd5154c1"
};

// Initialize Firebase app with config
const app = initializeApp(firebaseConfig);

// Get Realtime Database instance (used for storing reading logs)
const rdb = getDatabase(app);

// Export Realtime Database instance for use in App.jsx
export { rdb };
