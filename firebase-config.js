/**
 * Isi config ini dari Firebase Console:
 * Project settings -> General -> Your apps (Web) -> SDK setup and configuration
 *
 * Ini BUKAN password/secret server. Config web Firebase memang dipakai di frontend.
 * Keamanan data diatur lewat Firebase Auth + Firestore Rules.
 */
window.FIREBASE_CONFIG = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};

// Set true setelah config diisi
window.FIREBASE_ENABLED = false;
