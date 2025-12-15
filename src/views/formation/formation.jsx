import { useEffect, useState } from "react";
import { auth, db } from "../../services/firebase/firebaseConfig";
import { FaShoppingCart } from "react-icons/fa";
import { addToPanier } from "../../services/firebase/panierService";

import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  serverTimestamp,
  where,
  getDocs
} from "firebase/firestore";

import PaymeeService from "../../services/firebase/PaymeeService";
import { useNavigate } from "react-router-dom";
import "./formation.css";

function isImageValid(imageName) {
  if (!imageName) return false;
  const ext = imageName.split(".").pop().toLowerCase();
  return ["png", "jpg", "jpeg", "webp"].includes(ext);
}

export default function Formations() {
  const [courses, setCourses] = useState([]);
  const [purchases, setPurchases] = useState([]);

  const navigate = useNavigate();
  const user = auth.currentUser;

  
  useEffect(() => {
    const q = query(collection(db, "cours"), orderBy("titre"));
    return onSnapshot(q, (snap) => {
      setCourses(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
  }, []);

  
  useEffect(() => {
    if (!user) return;

    return onSnapshot(collection(db, "achat"), (snap) => {
      setPurchases(
        snap.docs
          .map((d) => d.data())
          .filter(
            (d) =>
              d.user_id === user.uid &&
              d.statut === "payé"
          )
          .map((d) => d.cours_id)
      );
    });
  }, [user]);

  
  return (
    <div className="courses-list">
      {courses.map((course) => {
        const isBought = purchases.includes(course.id);

        return (
          <div className="course-card" key={course.id}>
            {isImageValid(course.image) && (
              <img
                src={course.image}
                className="course-img"
                alt={course.titre}
              />
            )}

            <div className="course-card-content">
              <h3>{course.titre}</h3>
              <p>{course.description}</p>

              
              {!isBought && (
                <FaShoppingCart
                  className="add-cart-icon"
                  title="Ajouter au panier"
                  onClick={async () => {
                    if (!user) return navigate("/connexion");

                    await addToPanier(user.uid, {
                      id: course.id,
                      type: "cours",
                      titre: course.titre,
                      image: course.image,
                      prix: course.prix,
                    });

                    window.alert("Article ajouté au panier 🛒");
                  }}
                />
              )}

              <div className="course-buttons">
                <button
                  className="btn-acceder"
                  onClick={async () => {
                    if (!user) return navigate("/connexion");

                    try {
                      
                      const q = query(
                        collection(db, "consultation"),
                        where("user_id", "==", user.uid),
                        where("cours_id", "==", course.id)
                      );

                      const snap = await getDocs(q);

                      if (snap.empty) {
                        await addDoc(collection(db, "consultation"), {
                          cours_id: course.id,
                          matiere: course.matiere,
                          titre: course.titre,
                          user_id: user.uid,
                          date: serverTimestamp(),
                        });
                      }

                      navigate(`/cours/${course.matiere}/${course.id}`);
                    } catch (err) {
                      console.error("Erreur consultation :", err);
                    }
                  }}
                >
                  Accéder
                </button>

                {isBought && (
                  <span className="already-bought">✔ Déjà acheté</span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
