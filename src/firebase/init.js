// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getAuth } from 'firebase/auth';
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA-HSZoCOE8zM-K_Er7i0OqIGn-Da4hUqs",
  authDomain: "week7-hetvi.firebaseapp.com",
  projectId: "week7-hetvi",
  storageBucket: "week7-hetvi.firebasestorage.app",
  messagingSenderId: "96848972321",
  appId: "1:96848972321:web:70634b9d99a124d01df160"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore();
export {app, auth, db};
