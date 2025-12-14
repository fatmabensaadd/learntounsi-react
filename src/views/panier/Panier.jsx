import { useEffect, useState } from "react";
import { auth, db } from "../../services/firebase/firebaseConfig";
import { useNavigate } from "react-router-dom";
import PaymeeService from "../../services/firebase/PaymeeService";

import {
  collection,
  query,
  where,
  onSnapshot
} from "firebase/firestore";

import { removeFromPanier } from "../../services/firebase/panierService";
import "./panier.css";

function Panier() {
  const [items, setItems] = useState([]);
  const [user, setUser] = useState(null); // ✅ DÉCLARATION USER
  const navigate = useNavigate();

  // ✅ ÉCOUTER L'AUTHENTIFICATION
  useEffect(() => {
    const unsub = auth.onAuthStateChanged((u) => {
      setUser(u);
    });
    return () => unsub();
  }, []);

  // ✅ CHARGER LE PANIER DE L'UTILISATEUR
  useEffect(() => {
    if (!user || !user.uid) return;

    const q = query(
      collection(db, "panier"),
      where("userId", "==", user.uid)
    );

    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map(doc => ({
        docId: doc.id,
        ...doc.data()
      }));
      setItems(data);
    });

    return () => unsub();
  }, [user]);

  const total = items.reduce((sum, i) => sum + i.prix, 0);

  return (
    <div className="panier-container">
      <h2>Mon panier</h2>

      {items.length === 0 ? (
        <p className="panier-vide">Votre panier est vide</p>
      ) : (
        <>
          <div className="panier-list">
            {items.map(item => (
              <div className="panier-item" key={item.docId}>
                <img src={item.image} alt={item.titre} />

                <div className="panier-info">
                  <h4>{item.titre}</h4>
                </div>

                <span className="panier-price">{item.prix} TND</span>

                {/* ✅ PAYER CET ARTICLE */}
                <button
                  className="btn-acheter"
                  onClick={async () => {
                    const payment = await PaymeeService.initiatePayment({
                      amount: Number(item.prix),
                      note: `Achat : ${item.titre}`,
                      firstName: user.displayName || "Client",
                      lastName: "LearnTounsi",
                      email: user.email,
                      phone: "20123456",
                      orderId: item.itemId.substring(0, 12),
                      title: item.itemId,
                      realCourseId: item.itemId,
                      type: "matiere",
                    });

                    if (!payment?.data?.payment_url) {
                      alert("Erreur Paymee : " + payment?.message);
                      return;
                    }

                    navigate("/payment", {
                      state: { paymentUrl: payment.data.payment_url },
                    });
                  }}
                >
                  Payer
                </button>

                {/* ❌ SUPPRIMER */}
                <button
                  className="panier-remove"
                  onClick={() => removeFromPanier(item.docId)}
                >
                  ❌
                </button>
              </div>
            ))}
          </div>

          {/* ✅ TOTAL */}
          <div className="panier-total">
            <h3>Total : {total} TND</h3>

            <button
              className="btn-acheter"
              onClick={async () => {
                const payment = await PaymeeService.initiatePayment({
                  amount: Number(total),
                  note: "Paiement du panier",
                  firstName: user.displayName || "Client",
                  lastName: "LearnTounsi",
                  email: user.email,
                  phone: "20123456",
                  orderId: `PANIER-${user.uid.substring(0, 8)}`,
                  title: "panier",
                  type: "panier",
                });

                if (!payment?.data?.payment_url) {
                  alert("Erreur Paymee : " + payment?.message);
                  return;
                }

                navigate("/payment", {
                  state: { paymentUrl: payment.data.payment_url },
                });
              }}
            >
              Payer tout le panier
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Panier;
