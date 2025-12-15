import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  addDoc,
  collection,
  serverTimestamp,
  doc,
  getDoc
} from "firebase/firestore";
import { auth, db } from "../../services/firebase/firebaseConfig";
import emailjs from "@emailjs/browser";
import "./payment.css";

export default function PaymentSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = auth.currentUser;

  const [loading, setLoading] = useState(true);
  const [courseData, setCourseData] = useState(null);

  const params = new URLSearchParams(location.search);
  let price = params.get("price");
  const courseId = params.get("course_id");

  
  if (price?.includes("?")) price = price.split("?")[0];

  useEffect(() => {
    async function loadCourse() {
      if (!courseId) return setLoading(false);

      const snap = await getDoc(doc(db, "cours", courseId));
      if (snap.exists()) setCourseData(snap.data());

      setLoading(false);
    }
    loadCourse();
  }, [courseId]);

  const savePayment = async () => {
    if (!user || !courseData) return;

    try {
      
      const userSnap = await getDoc(doc(db, "users", user.uid));
      let fullName = "Client";
      let userEmail = user.email;

      if (userSnap.exists()) {
        const u = userSnap.data();
        fullName = `${u.prenom} ${u.nom}`;
        userEmail = u.email;
      }

      
      await addDoc(collection(db, "achat"), {
        user_id: user.uid,
        cours_id: courseId,
        cours_titre: courseData.titre,
        matiere_id: courseData.matiere_id ?? courseData.matiere ?? null, 
        montant: Number(price),
        statut: "payé",
        date: serverTimestamp(),
      });

      
      await emailjs.send(
        "service_4cj6xkf",
        "template_7qcih0v",
        {
          name: fullName,
          email: userEmail,
          type: "🎓 Achat d'un cours",
          details: `Cours acheté : ${courseData.titre}`,
          total: price,
          date: new Date().toLocaleString("fr-FR"),
        },
        "6bOSYXQfmZKTRwLE3"
      );

    } catch (err) {
      console.error("❌ Erreur PaymentSuccess:", err);
    }

    navigate("/");
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div className="success-container">
      <h1>🎉 Paiement validé !</h1>
      <p>Vous avez acheté : <strong>{courseData?.titre}</strong></p>
      <button className="primary-btn" onClick={savePayment}>
        Retour à l'accueil
      </button>
    </div>
  );
}
