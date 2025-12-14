import { motion, AnimatePresence } from "framer-motion";
import { useHomeViewModel } from "../../viewmodels/Accueil";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../../services/firebase/firebaseConfig";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import PaymeeService from "../../services/firebase/PaymeeService";
import { addToPanier } from "../../services/firebase/panierService";

import { useEffect, useState } from "react";
import "./accueil.css";
import { FaShoppingCart } from "react-icons/fa";


function Accueil() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const unsub = auth.onAuthStateChanged((u) => setCurrentUser(u));
    return () => unsub();
  }, []);

  const {
    loading,
    activeCategory,
    filteredMatieres,
    filterMatieres
  } = useHomeViewModel();

  const [abonnements, setAbonnements] = useState([]);

  // Charger abonnements
  useEffect(() => {
    if (!currentUser) return;

    const q = query(
      collection(db, "abonnement"),
      where("user_id", "==", currentUser.uid)
    );

    return onSnapshot(q, (snap) => {
      setAbonnements(snap.docs.map((d) => d.data().matiere_id));
    });
  }, [currentUser]);

  const hasSubscribed = (matiereId) => abonnements.includes(matiereId);

  return (
    <div className="home-container">
      <aside className="sidebar">
        <h3>Catégories</h3>

        <button className={activeCategory === "all" ? "active" : ""} onClick={() => filterMatieres("all")}>
          Tous les cours
        </button>
        <button className={activeCategory === "developpement" ? "active" : ""} onClick={() => filterMatieres("developpement")}>
          Développement Web & Data
        </button>
        <button className={activeCategory === "marketing" ? "active" : ""} onClick={() => filterMatieres("marketing")}>
          Marketing & Communication
        </button>
        <button className={activeCategory === "cyber" ? "active" : ""} onClick={() => filterMatieres("cyber")}>
          Cybersécurité & Réseaux
        </button>
        <button className={activeCategory === "finance" ? "active" : ""} onClick={() => filterMatieres("finance")}>
          Business & Finance
        </button>
      </aside>

      <section className="cards-section">
        {loading && <p>Chargement des cours...</p>}

        <AnimatePresence>
          {!loading && filteredMatieres.map((matiere) => {
            const isBought = hasSubscribed(matiere.id);

            return (
              <motion.div
                key={matiere.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 60, damping: 15 }}
                className="card"
              >
                <div className="card-image-container">
                  <img src={matiere.image} alt={matiere.title} />
                </div>

                <div className="card-content">
                  <h2>{matiere.title}</h2>
                  <p>{matiere.description}</p>

                  <div className="card-buttons">

                    {/* ACCÉDER */}
                    <button
                      className="btn-acceder"
                      onClick={() => {
                        if (!currentUser) return navigate("/connexion");
                        navigate(`/cours/${encodeURIComponent(matiere.title)}`);
                      }}
                    >
                      Accéder au cours
                    </button>

                    {/* ACHAT MATIÈRE */}
                    {!currentUser ? (
                      <button
                        className="btn-acheter disabled"
                        onClick={() => navigate("/connexion")}
                      >
                        Connectez-vous pour acheter
                      </button>
                    ) : isBought ? (
                      <span className="already-bought">✔ Déjà acheté</span>
                    ) : (
                      <>
                        {/* BOUTON ACHETER */}
                        <button
                          className="btn-acheter btn-acheter-jaune"
                          onClick={async () => {
                            const payment = await PaymeeService.initiatePayment({
                              amount: Number(matiere.prix),
                              note: `Achat abonnement : ${matiere.title}`,
                              firstName: currentUser.displayName || "Client",
                              lastName: "LearnTounsi",
                              email: currentUser.email,
                              phone: "20123456",
                              orderId: matiere.id.substring(0, 12),
                              title: matiere.id,
                              realCourseId: matiere.id,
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
                          Acheter – <span className="price-highlight">{matiere.prix} TND</span>
                        </button>

                        {/* 🛒 AJOUT AU PANIER */}
                        <FaShoppingCart
                          className="add-cart-icon"
                          title="Ajouter au panier"
                          onClick={async () => {
                            if (!currentUser) return navigate("/connexion");

                            await addToPanier(currentUser.uid, {
                              id: matiere.id,
                              type: "matiere",
                              titre: matiere.title,
                              image: matiere.image,
                              prix: matiere.prix,
                            });
                            
                            window.alert("Article ajouté au panier 🛒");
                          }}
                        />
                      </>
                    )}
                  </div>

                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </section>
    </div>
  );
}

export default Accueil;
