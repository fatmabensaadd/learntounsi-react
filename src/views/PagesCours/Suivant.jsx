import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import CourseViewModel from "../../viewmodels/CourseViewModel";
import { auth, db } from "../../services/firebase/firebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

function Suivant() {
  const { matiere, cours } = useParams(); 
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasPurchased, setHasPurchased] = useState(false);
  const [user, setUser] = useState(null);

  console.log("PARAM matiere:", matiere);
  console.log("PARAM cours (titre):", cours);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!cours) return;

    async function load() {
      
      const res = await CourseViewModel.loadCourseByTitle(cours);
      console.log("Résultat Firestore (cours par titre):", res);

      setData(res);

      if (user && res && res.payant === "oui") {
        const q = query(
          collection(db, "achat"),
          where("user_id", "==", user.uid),
          where("cours_id", "==", res.id) 
        );

        const snap = await getDocs(q);
        setHasPurchased(!snap.empty);
      }

      setLoading(false);
    }

    load();
  }, [cours, user]);

  if (loading) return <p style={{ padding: 20 }}>Chargement...</p>;
  if (!data) return <p style={{ padding: 20 }}>Cours introuvable.</p>;

  if (data.payant === "oui" && !hasPurchased) {
    return (
      <div style={{ padding: 20, color: "red" }}>
        <h2>⛔ Accès refusé</h2>
        <p>Vous devez acheter ce cours pour accéder au PDF complet.</p>

        <button className="primary-btn" onClick={() => navigate(`/cours/${matiere}`)}>
          Retour →
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>{data.titre} – Partie Payante</h1>

      <iframe
        src={data.pdf_payant}
        width="100%"
        height="650px"
        title="PDF Payant"
      ></iframe>

      <button
        className="primary-btn"
        style={{ marginTop: 20 }}
        onClick={() => navigate(`/quiz/${data.matiere}/${data.titre}`)}
      >
        Accéder au Quiz →
      </button>
    </div>
  );
}

export default Suivant;
