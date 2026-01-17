// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB1zQ53hP6YWkzAWnGZHTJQQaDmH3o-TOE",
  authDomain: "crud-5614c.firebaseapp.com",
  databaseURL: "https://crud-5614c-default-rtdb.firebaseio.com",
  projectId: "crud-5614c",
  storageBucket: "crud-5614c.firebasestorage.app",
  messagingSenderId: "300789859980",
  appId: "1:300789859980:web:7a019fbc898b3c79fc5da9",
  measurementId: "G-7CGLSNFYZ1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default firebaseConfig