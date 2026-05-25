import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";


const firebaseConfig = {
  apiKey: "AIzaSyBk430tHKKvShm3kVj9IEcivz0YNw_RagM",
  authDomain: "my-portifolio-4a76c.firebaseapp.com",
  projectId: "my-portifolio-4a76c",
  storageBucket: "my-portifolio-4a76c.firebasestorage.app",
  messagingSenderId: "65905648074",
  appId: "1:65905648074:web:2e6eb5829b9ad6b3a86f33"
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);


export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
