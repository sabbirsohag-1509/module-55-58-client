// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBDQ6x90zo9ik-ILWhWieEcjo0Wjc-zGkg",
  authDomain: "email-pass-auth-64141.firebaseapp.com",
  projectId: "email-pass-auth-64141",
  storageBucket: "email-pass-auth-64141.firebasestorage.app",
  messagingSenderId: "644435738989",
  appId: "1:644435738989:web:4ed66034fad403478c9a64"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);