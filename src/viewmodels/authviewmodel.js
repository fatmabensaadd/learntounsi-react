import { useState } from "react";
import { loginUser, registerUser } from "../services/firebase/firebaseAuth";

export const useAuthViewModel = () => {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [dateNaissance, setDateNaissance] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Connexion
  const connexion = async () => {
    try {
      await loginUser(email, password);
    } catch (err) {
      setError(err.message);
    }
  };

  // Inscription
  const inscription = async () => {
    try {
      await registerUser({
        email,
        password,
        nom,
        prenom,
        dateNaissance
      });

    } catch (err) {
      setError(err.message);
    }
  };

  return {
    nom, setNom,
    prenom, setPrenom,
    email, setEmail,
    dateNaissance, setDateNaissance,
    password, setPassword,
    error,
    connexion,
    inscription
  };
};
