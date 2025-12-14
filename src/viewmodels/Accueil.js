import { useState, useEffect } from "react";
import Matiere from "../models/matieres";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../services/firebase/firebaseConfig";
import { addToPanier } from "../services/firebase/panierService";


export function useHomeViewModel() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [matieres, setMatieres] = useState([]);
  const [filteredMatieres, setFilteredMatieres] = useState([]);
  const [loading, setLoading] = useState(true);

  // Charger depuis Firebase
  useEffect(() => {
    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "matiere"));

        const results = querySnapshot.docs.map(doc =>
          new Matiere(
            doc.id,
            doc.data().titre,
            doc.data().description,
            doc.data().prix,
            doc.data().category ?? "autre",
            doc.data().image ?? "/default.png"
          )
        );

        setMatieres(results);
        setFilteredMatieres(results);
        setLoading(false);
      } catch (error) {
        console.error("Erreur Firestore :", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filtrer
  const filterMatieres = (category) => {
    setActiveCategory(category);

    if (category === "all") {
      setFilteredMatieres(matieres);
    } else {
      setFilteredMatieres(matieres.filter(m => m.category === category));
    }
  };

  return {
    loading,
    activeCategory,
    filteredMatieres,
    filterMatieres,
  };
}
