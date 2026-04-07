// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCBhe3v7VF5ltNBWzJXn8kVdTCHTLSkjzU",
  authDomain: "proyecto-c3bc8.firebaseapp.com",
  projectId: "proyecto-c3bc8",
  storageBucket: "proyecto-c3bc8.firebasestorage.app",
  messagingSenderId: "154733479118",
  appId: "1:154733479118:web:cedcb9884b1b379152bc9f",
  measurementId: "G-W4GZE8ZJ47"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };