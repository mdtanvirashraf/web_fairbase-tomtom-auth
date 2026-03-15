// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDAd9RC3BW7IY0G3tJPgPnwUQjkn-fhv0w",
  authDomain: "fairbase-tomtom-auth.firebaseapp.com",
  projectId: "fairbase-tomtom-auth",
  storageBucket: "fairbase-tomtom-auth.firebasestorage.app",
  messagingSenderId: "833673521027",
  appId: "1:833673521027:web:5a31b9f0e0aefd18b8b8b6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);