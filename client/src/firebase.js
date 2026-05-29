// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {getAuth, GoogleAuthProvider} from "firebase/auth"
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_API_KEY,
 authDomain: "fir-80423.firebaseapp.com",
  projectId: "fir-80423",
  storageBucket: "fir-80423.firebasestorage.app",
  messagingSenderId: "869306529868",
  appId: "1:869306529868:web:f7092ceb1b2f356a831ce9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth= getAuth(app)
const provider=new GoogleAuthProvider()

export {auth,provider}
