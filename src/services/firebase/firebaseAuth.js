import { auth, db } from "./firebaseConfig"; // db = Firestore
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut 
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

// Créer un utilisateur et stocker les infos dans Firestore
export const registerUser = async (userData) => {
  const { email, password, nom, prenom, dateNaissance } = userData;

  // Créer l'utilisateur dans Auth
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  // Stocker les infos supplémentaires dans Firestore
  await setDoc(doc(db, "users", user.uid), {
    nom,
    prenom,
    email,
    dateNaissance,
    createdAt: new Date()
  });

  return user;
};

// Connexion utilisateur
export const loginUser = async (email, password) => {
  return await signInWithEmailAndPassword(auth, email, password);
};

// Déconnexion
export const logoutUser = async () => {
  return await signOut(auth);
};
