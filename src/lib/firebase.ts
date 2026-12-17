import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: 'kumaraguru-dce-2027-a7ed9',
  appId: '1:783464537919:web:bb885f8969fd38e70cbd8a',
  storageBucket: 'kumaraguru-dce-2027-a7ed9.firebasestorage.app',
  apiKey: 'AIzaSyCTvTagTZvlQ4iau3mgsvTvo8LeIROZ_do',
  authDomain: 'kumaraguru-dce-2027-a7ed9.firebaseapp.com',
  messagingSenderId: '783464537919',
  measurementId: 'G-B2ZP5FBVP9',
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(firebaseApp);
