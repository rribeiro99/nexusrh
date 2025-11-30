// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC5LJDhC1MQw6SL1XlcadhNAr18LLjUVJ8",
  authDomain: "vuft-rh.firebaseapp.com",
  projectId: "vuft-rh",
  storageBucket: "vuft-rh.firebasestorage.app",
  messagingSenderId: "333416118560",
  appId: "1:333416118560:web:e0dbd760786526a06f3f45",
  measurementId: "G-WHYX770FMP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };