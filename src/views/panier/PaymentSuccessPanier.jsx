import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  deleteDoc,
  serverTimestamp,
  doc,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../../services/firebase/firebaseConfig";
import emailjs from "@emailjs/browser";
import "./panier.css";

export default function PaymentSuccessPanier() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) return;

      try {
        
        const panierSnap = await getDocs(
          query(collection(db, "panier"), where("userId", "==", user.uid))
        );

        if (panierSnap.empty) {
          navigate("/");
          return;
        }

        
        let itemsList = "";
        let totalAmount = 0;

        
        for (const panierDoc of panierSnap.docs) {
          const item = panierDoc.data();
          const itemId = item.itemId;

          if (!itemId) continue;

          totalAmount += Number(item.prix);

          
          const coursSnap = await getDocs(
            query(collection(db, "cours"), where("_name_", "==", itemId))
          );

          if (!coursSnap.empty) {
            const cours = coursSnap.docs[0].data();

            itemsList += `• Cours: ${cours.titre}\n`;


            await addDoc(collection(db, "achat"), {
              user_id: user.uid,
              cours_id: itemId,
              cours_titre: cours.titre,
              matiere_id: cours.matiere_id ?? cours.matiere ?? null, 
              montant: Number(item.prix),
              statut: "payé",
              date: serverTimestamp(),
            });

            continue;
          }

          
          const matiereSnap = await getDocs(
            query(collection(db, "matiere"), where("_name_", "==", itemId))
          );

          if (!matiereSnap.empty) {
            const matiere = matiereSnap.docs[0].data();

            itemsList += `• Matière: ${matiere.titre}\n`;

            
            await addDoc(collection(db, "abonnement"), {
              user_id: user.uid,
              matiere_id: itemId,
              date: serverTimestamp(),
            });

            
            const coursByMatiere = await getDocs(
              query(collection(db, "cours"), where("matiere_id", "==", itemId))
            );

            await Promise.all(
              coursByMatiere.docs.map((c) =>
                addDoc(collection(db, "achat"), {
                  user_id: user.uid,
                  cours_id: c.id,
                  cours_titre: c.data().titre,
                  matiere_id: itemId,
                  montant: Number(item.prix),
                  date: serverTimestamp(),
                })
              )
            );
          }
        }

        await Promise.all(
          panierSnap.docs.map((d) => deleteDoc(doc(db, "panier", d.id)))
        );

        
        await emailjs.send(
          "service_4cj6xkf",
          "template_7qcih0v",
          {
            name: user.displayName || "Client",
            email: user.email,
            type: "🛒 Paiement du panier",
            details: itemsList.trim(),
            total: totalAmount + " DT",
            date: new Date().toLocaleString("fr-FR"),
          },
          "6bOSYXQfmZKTRwLE3"
        );

        console.log("📧 Email panier envoyé !");
      } catch (error) {
        console.error("❌ Erreur paiement panier :", error);
      }

      setLoading(false);
      navigate("/");
    });

    return () => unsubscribe();
  }, [navigate]);

  return (
    <div className="success-container">
      <h1>🎉 Paiement validé</h1>
      <p>{loading ? "Traitement du panier..." : "Redirection..."}</p>
    </div>
  );
}