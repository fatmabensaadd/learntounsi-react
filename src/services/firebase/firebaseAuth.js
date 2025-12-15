import { auth, db } from "./firebaseConfig"; 
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut 
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";


export const registerUser = async (userData) => {
  const { email, password, nom, prenom, dateNaissance } = userData;

  
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  
  await setDoc(doc(db, "users", user.uid), {
    nom,
    prenom,
    email,
    dateNaissance,
    createdAt: new Date()
  });

  return user;
};


export const loginUser = async (email, password) => {
  return await signInWithEmailAndPassword(auth, email, password);
};


export const logoutUser = async () => {
  return await signOut(auth);
};
