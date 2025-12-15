import { initializeApp } from "firebase/app";
import {
  getAuth,
  setPersistence,
  browserLocalPersistence
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCxi3aO8zKun0MnB-hU2VU6QmUt1LK7SvM",
  authDomain: "learntounsi-7d90b.firebaseapp.com",
  projectId: "learntounsi-7d90b",
  storageBucket: "learntounsi-7d90b.appspot.com",
  messagingSenderId: "1020977954182",
  appId: "1:1020977954182:web:e58c79d94357ba15b14007",
  measurementId: "G-HKWBZFZKHN"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

setPersistence(auth, browserLocalPersistence);

export default app;

