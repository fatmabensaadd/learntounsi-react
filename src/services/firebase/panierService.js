import { db } from "./firebaseConfig";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
  serverTimestamp
} from "firebase/firestore";

/* Ajouter au panier */
export const addToPanier = async (userId, item) => {
    if (!userId) return;

    const q = query(
        collection(db, "panier"),
        where("userId", "==", userId),
        where("itemId", "==", item.id),
        where("type", "==", item.type)
    );

    const snap = await getDocs(q);
    if (!snap.empty) return;

    await addDoc(collection(db, "panier"), {
        userId,
        itemId: item.id,          // ✅ UNIQUE
        type: item.type,          // "matiere" | "cours"
        titre: item.titre,
        image: item.image,
        prix: Number(item.prix),
        createdAt: serverTimestamp(),
    });
};

/* Supprimer du panier */
export const removeFromPanier = async (docId) => {
  await deleteDoc(doc(db, "panier", docId));
};
