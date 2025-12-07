import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
    addDoc,
    collection,
    serverTimestamp,
    getDocs,
    query,
    where
} from "firebase/firestore";

import { auth, db } from "../../services/firebase/firebaseConfig";
import "./payment.css";

export default function PaymentSuccM() {
    const navigate = useNavigate();
    const location = useLocation();
    const user = auth.currentUser;

    const params = new URLSearchParams(location.search);
    const matiereId = params.get("matiere_id");
    const price = params.get("price");

    const saveMatierePurchase = async () => {
        if (!user || !matiereId) return;

        try {
            // 🔥 1️⃣ Enregistrer L'ABONNEMENT AVEC L'ID
            await addDoc(collection(db, "abonnement"), {
                user_id: user.uid,
                matiere_id: matiereId,
                date: serverTimestamp(),
            });

            // 🔥 2️⃣ Récupérer TOUS LES COURS associés
            const q = query(
                collection(db, "cours"),
                where("matiere_id", "==", matiereId)
            );

            const snap = await getDocs(q);

            // 🔥 3️⃣ Enregistrer chaque cours dans achat
            const promises = snap.docs.map((docSnap) => {
                const data = docSnap.data();

                return addDoc(collection(db, "achat"), {
                    user_id: user.uid,
                    cours_id: docSnap.id,
                    cours_titre: data.titre,
                    matiere_id: matiereId,
                    montant: Number(price) || 0,
                    statut: "payé",
                    date: serverTimestamp(),
                });
            });

            await Promise.all(promises);

        } catch (err) {
            console.error("❌ Erreur achat matière :", err);
        }

        navigate("/");
    };

    return (
        <div className="success-container">
            <h1>🎉 Paiement validé !</h1>
            <p>Votre abonnement a été activé.</p>

            <button className="primary-btn" onClick={saveMatierePurchase}>
                Retour à l'accueil
            </button>
        </div>
    );
}
