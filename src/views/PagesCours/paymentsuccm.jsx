import { useLocation, useNavigate } from "react-router-dom";
import {
  addDoc,
  collection,
  serverTimestamp,
  getDocs,
  query,
  where,
  doc,
  getDoc,
} from "firebase/firestore";
import { auth, db } from "../../services/firebase/firebaseConfig";
import emailjs from "@emailjs/browser";
import "./payment.css";

export default function PaymentSuccM() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = auth.currentUser;

  const params = new URLSearchParams(location.search);
  const matiereId = params.get("matiere_id");
  let price = params.get("price");

  
  if (price.includes("?")) {
    price = price.split("?")[0];
  }

  const saveMatierePurchase = async () => {
    if (!user || !matiereId) return;

    try {
      
      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      let fullName = "Client";
      let userEmail = user.email;

      if (userSnap.exists()) {
        const u = userSnap.data();
        fullName = `${u.prenom} ${u.nom}`;
        userEmail = u.email;
      }

      
      const matiereRef = doc(db, "matiere", matiereId);
      const matiereSnap = await getDoc(matiereRef);

      let matiereName = "Matière inconnue";
      if (matiereSnap.exists()) {
        matiereName = matiereSnap.data().titre;
      }

      
      await addDoc(collection(db, "abonnement"), {
        user_id: user.uid,
        matiere_id: matiereId,
        date: serverTimestamp(),
      });

      
      const coursQuery = query(
        collection(db, "cours"),
        where("matiere_id", "==", matiereId)
      );

      const snap = await getDocs(coursQuery);

      await Promise.all(
        snap.docs.map((docSnap) =>
          addDoc(collection(db, "achat"), {
            user_id: user.uid,
            cours_id: docSnap.id,
            cours_titre: docSnap.data().titre,
            matiere_id: matiereId,
            montant: Number(price),
            statut: "payé",
            date: serverTimestamp(),
          })
        )
      );

      
      await emailjs.send(
        "service_4cj6xkf",
        "template_7qcih0v",
        {
          name: fullName,
          email: userEmail,
          type: "📚 Abonnement à une matière",
          details: `Matière : ${matiereName}`,
          total: price,
          date: new Date().toLocaleString("fr-FR"),
        },
        "6bOSYXQfmZKTRwLE3"
      );

      console.log("📧 Email envoyé pour achat matière !");
    } catch (err) {
      console.error("❌ Erreur achat matière :", err);
    }

    navigate("/");
  };

  return (
    <div className="success-container">
      <h1>🎉 Paiement validé !</h1>
      <p>Votre abonnement à la matière a été activé.</p>

      <button className="primary-btn" onClick={saveMatierePurchase}>
        Retour à l'accueil
      </button>
    </div>
  );
}
