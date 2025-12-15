// src/viewmodels/formaionVM.js
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../services/firebase/firebaseConfig";

export function useFormationsViewModel() {

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const snap = await getDocs(collection(db, "cours"));
        const results = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setCourses(results);
      } catch (err) {
        console.error("Erreur Firestore :", err);
      }
    };

    loadCourses();
  }, []);

  return { courses };
}
