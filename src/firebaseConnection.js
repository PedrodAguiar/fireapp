import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBhVoBzOnd-5-548JHm2MGdR6KMeGfZNR0",
  authDomain: "curso-b4bad.firebaseapp.com",
  projectId: "curso-b4bad",
  storageBucket: "curso-b4bad.firebasestorage.app",
  messagingSenderId: "709388530206",
  appId: "1:709388530206:web:3fe52f6346f495f7d9740f",
  measurementId: "G-W5S6E28WE6"
};

const firebaseApp = initializeApp(firebaseConfig)

const db = getFirestore(firebaseApp)
const auth = getAuth(firebaseApp)

export {db,auth}