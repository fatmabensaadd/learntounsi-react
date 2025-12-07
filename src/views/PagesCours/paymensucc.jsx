import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { addDoc, collection, serverTimestamp, doc, getDoc } from "firebase/firestore";
import { auth, db } from "../../services/firebase/firebaseConfig";
import emailjs from "@emailjs/browser";
import "./payment.css";

export default function PaymentSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = auth.currentUser;

  const [loading, setLoading] = useState(true);
  const [courseData, setCourseData] = useState(null);

  // Params Paymee
  const params = new URLSearchParams(location.search);
  const paymentToken = params.get("payment_token");
  const transaction = params.get("transaction");
  const courseId = params.get("course_id");
  const price = params.get("price");

  useEffect(() => {
    async function load() {
      if (!courseId) {
        console.error("❌ Aucun course_id reçu !");
        setLoading(false);
        return;
      }

      const courseRef = doc(db, "cours", courseId);
      const courseSnap = await getDoc(courseRef);

      if (!courseSnap.exists()) {
        console.error("❌ Cours introuvable dans Firestore");
        setLoading(false);
        return;
      }

      setCourseData(courseSnap.data());
      setLoading(false);
    }

    load();
  }, [courseId]);

  const savePayment = async () => {
    if (!user || !courseData) return;

    try {
      await addDoc(collection(db, "achat"), {
        user_id: user.uid,
        cours_id: courseId,
        cours_titre: courseData.titre,
        matiere: courseData.matiere,
        montant: Number(price) || 0,
        statut: "payé",
        transaction: transaction || "sandbox",
        token: paymentToken || "sandbox",
        date: serverTimestamp(),
      });

      console.log("✔ Achat enregistré dans Firestore !");
    } catch (err) {
      console.error("❌ Erreur enregistrement achat :", err);
    }

    navigate("/");
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div className="success-container">
      <h1>🎉 Paiement validé !</h1>
      <p>
        Vous avez acheté le cours : <strong>{courseData?.titre}</strong>
      </p>

      <button className="primary-btn" onClick={savePayment}>
        Retour à l'accueil
      </button>
    </div>
  );
}
