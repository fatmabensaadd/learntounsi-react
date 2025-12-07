import { useEffect, useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../services/firebase/firebaseConfig";

export function useCoursParMatiereViewModel(matiere) {
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    async function loadCourses() {
      try {
        const colRef = collection(db, "cours");

        const q = query(
          colRef,
          where("matiere", "==", matiere)    // 👈 Filtrage Firestore
        );

        const snap = await getDocs(q);

        const result = snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setCourses(result);
      } catch (error) {
        console.error("Erreur Firestore :", error);
      } finally {
        setLoading(false);
      }
    }

    loadCourses();
  }, [matiere]);

  return {
    loading,
    courses,
  };
}




