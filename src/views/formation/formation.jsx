import { useEffect, useState } from "react";
import { auth, db } from "../../services/firebase/firebaseConfig";
import { FaShoppingCart } from "react-icons/fa";
import { addToPanier } from "../../services/firebase/panierService";

import {
  collection,
  query,
  orderBy,
  onSnapshot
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
  const [filter, setFilter] = useState("all");

  const navigate = useNavigate();
  const user = auth.currentUser;

  // Charger les cours
  useEffect(() => {
    const q = query(collection(db, "cours"), orderBy("titre"));
    return onSnapshot(q, (snap) => {
      setCourses(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
  }, []);

  // Charger achats user
  useEffect(() => {
    if (!user) return;
    return onSnapshot(collection(db, "achats"), (snap) => {
      setPurchases(
        snap.docs
          .filter((d) => d.data().user_id === user.uid)
          .map((d) => d.data().cours_id)
      );
    });
  }, [user]);

  const filteredCourses = courses.filter((course) => {
    if (filter === "bought") return purchases.includes(course.id);
    return true;
  });

  // ---- RENDER ----

  return (
    

    <div className="courses-list">
      {filteredCourses.map((course) => {
        const isBought = purchases.includes(course.id);

        return (
          <div className="course-card" key={course.id}>
            {isImageValid(course.image) && (
              <img src={course.image} className="course-img" alt={course.titre} />
            )}

            <div className="course-card-content">
              <h3>{course.titre}</h3>
              <p>{course.description}</p>
              <FaShoppingCart
                className="add-cart-icon"
                title="Ajouter au panier"
                onClick={async () => {
                  if (!user) return navigate("/connexion");

                  await addToPanier(user.uid, {
                    id: course.id,        // ✅ id, PAS coursId
                    type: "cours",        // ✅ IMPORTANT
                    titre: course.titre,
                    image: course.image,
                    prix: course.prix,
                  });
                  

                  window.alert("Article ajouté au panier 🛒");
                }}
              />


              <div className="course-buttons">

                <button
                  className="btn-acceder"
                  onClick={() => navigate(`/cours/${course.matiere}/${course.id}`)}
                >
                  Accéder
                </button>
                {isBought && <span className="already-bought">✔ Déjà acheté</span>}
              </div>
            </div>
          </div>
        );
      })}
    </div>
    
  );
}
