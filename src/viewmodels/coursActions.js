import { doc, updateDoc, arrayUnion } from "firebase/firestore";
import { db } from "../services/firebase/firebaseConfig";

export async function markPurchased(courseId, userId) {
  const ref = doc(db, "courses", courseId);
  await updateDoc(ref, {
    purchasedBy: arrayUnion(userId)
  });
}

export async function markConsulted(courseId, userId) {
  const ref = doc(db, "courses", courseId);
  await updateDoc(ref, {
    consultedBy: arrayUnion(userId)
  });
}

export async function markCompleted(courseId, userId) {
  const ref = doc(db, "courses", courseId);
  await updateDoc(ref, {
    completedBy: arrayUnion(userId)
  });
}
