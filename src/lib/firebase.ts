import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: 'kumaragurudce-57210',
  appId: '1:1072668646636:web:62d5a7372acf2cf0b9d9c9',
  storageBucket: 'kumaragurudce-57210.firebasestorage.app',
  apiKey: 'AIzaSyD6AeYdR4XR-qazRoNtvm02sBL04TrLg7U',
  authDomain: 'kumaragurudce-57210.firebaseapp.com',
  messagingSenderId: '1072668646636',
  measurementId: 'G-B7VEGSQXVY',
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(firebaseApp);
