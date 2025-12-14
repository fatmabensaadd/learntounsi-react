// pour la recuperation du cours
import { doc, getDoc, collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../../services/firebase/firebaseConfig";
import {addDoc, updateDoc, deleteDoc,onSnapshot } from "firebase/firestore";


// ✔ Récupération d'un cours par ID (existante)
export async function getCourse(coursId) {
  const docRef = doc(db, "cours", coursId);
  const snap = await getDoc(docRef);

  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}

// 🔥 NOUVELLE FONCTION : récupération d'un cours par SON TITRE
export async function getCourseByTitle(titre) {
  const colRef = collection(db, "cours");
  const q = query(colRef, where("titre", "==", titre));

  const snap = await getDocs(q);
  if (snap.empty) return null;

  const docData = snap.docs[0];
  return { id: docData.id, ...docData.data() };
}

// récupération user
export async function getUserData(uid) {
  try {
    const ref = doc(db, "users", uid);
    const snap = await getDoc(ref);

    if (snap.exists()) {
      return { id: snap.id, ...snap.data() };
    } else {
      return null;
    }
  } catch (error) {
    console.error("Erreur getUserData :", error);
    return null;
  }
}
export const fetchMatieres = (callback) => {
  return onSnapshot(collection(db, "matiere"), snapshot => {
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(data);
  });
};

export const saveMatiere = async (matiere, id = null) => {
  const { id: _, ...data } = matiere; // ✅ suppression du champ id

  if (id) {
    await updateDoc(doc(db, "matiere", id), data);
  } else {
    await addDoc(collection(db, "matiere"), data);
  }
};

export const deleteMatiere = async (id) => {
  await deleteDoc(doc(db, "matiere", id));
};

// Cours
export const fetchCoursByMatiere = (matiereTitre, callback) => {
  return onSnapshot(collection(db, "cours"), snapshot => {
    const data = snapshot.docs
      .map(doc => ({ id: doc.id, ...doc.data() }))
      .filter(c => c.matiere === matiereTitre);
    callback(data);
  });
};

export const saveCours = async (cours, id = null) => {
  const { id: _, ...data } = cours; // ✅ suppression du champ id

  if (id) {
    await updateDoc(doc(db, "cours", id), data);
  } else {
    await addDoc(collection(db, "cours"), data);
  }
};

export const deleteCours = async (id) => {
  await deleteDoc(doc(db, "cours", id));
};
