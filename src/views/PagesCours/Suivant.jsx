import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import CourseViewModel from "../../viewmodels/CourseViewModel";
import { auth, db } from "../../services/firebase/firebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

function Suivant() {
  const { cours } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasPurchased, setHasPurchased] = useState(false);
  const [user, setUser] = useState(null);

  // Charger user correctement
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!cours) return;

    async function load() {
      const res = await CourseViewModel.loadCourse(cours);
      setData(res);

      // Vérification achat
      if (user && res.payant === "oui") {
        const q = query(
          collection(db, "achat"),
          where("user_id", "==", user.uid),
          where("cours_id", "==", cours)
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

  // 🚫 BLOQUER L’ACCÈS SI NON ACHETÉ
  if (data.payant === "oui" && !hasPurchased) {
    return (
      <div style={{ padding: 20, color: "red" }}>
        <h2>⛔ Accès refusé</h2>
        <p>Vous devez acheter ce cours pour accéder au PDF complet.</p>

        <button className="primary-btn" onClick={() => navigate(`/cours/${cours}`)}>
          Retour à la page du cours →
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
        onClick={() => navigate(`/quiz/${cours}`)}
      >
        Accéder au Quiz →
      </button>
    </div>
  );
}

export default Suivant;
