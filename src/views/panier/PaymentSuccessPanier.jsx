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
  doc
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../../services/firebase/firebaseConfig";

export default function PaymentSuccessPanier() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        console.log("❌ User not authenticated");
        return;
      }

      try {
        /** 1️⃣ Récupérer le panier */
        const panierQuery = query(
          collection(db, "panier"),
          where("userId", "==", user.uid)
        );

        const panierSnap = await getDocs(panierQuery);

        if (panierSnap.empty) {
          console.log("🛒 Panier vide");
          navigate("/");
          return;
        }

        /** 2️⃣ Traiter chaque article */
        for (const panierDoc of panierSnap.docs) {
          const item = panierDoc.data();
          const itemId = item.matiereId || item.coursId;

          /** COURS */
          const coursSnap = await getDocs(
            query(collection(db, "cours"), where("__name__", "==", itemId))
          );

          if (!coursSnap.empty) {
            const coursData = coursSnap.docs[0].data();

            await addDoc(collection(db, "achat"), {
              user_id: user.uid,
              cours_id: itemId,
              cours_titre: coursData.titre,
              matiere_id: coursData.matiere_id,
              montant: Number(item.prix),
              statut: "payé",
              date: serverTimestamp(),
            });
            continue;
          }

          /** MATIÈRE */
          const matiereSnap = await getDocs(
            query(collection(db, "matiere"), where("__name__", "==", itemId))
          );

          if (!matiereSnap.empty) {
            await addDoc(collection(db, "abonnement"), {
              user_id: user.uid,
              matiere_id: itemId,
              date: serverTimestamp(),
            });

            const coursByMatiereSnap = await getDocs(
              query(collection(db, "cours"), where("matiere_id", "==", itemId))
            );

            await Promise.all(
              coursByMatiereSnap.docs.map((c) =>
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

        /** 3️⃣ Vider le panier */
        await Promise.all(
          panierSnap.docs.map((d) =>
            deleteDoc(doc(db, "panier", d.id))
          )
        );

        console.log("✅ Paiement traité avec succès");
        navigate("/");

      } catch (error) {
        console.error("❌ Erreur paiement :", error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  return (
    <div className="success-container">
      <h1>🎉 Paiement validé</h1>
      <p>{loading ? "Traitement du paiement..." : "Redirection..."}</p>
    </div>
  );
}
