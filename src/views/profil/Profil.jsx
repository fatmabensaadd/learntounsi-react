import React, { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";
import { getUserData } from "../../services/firebase/firestoreService";
import { db } from "../../services/firebase/firebaseConfig";
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  updateDoc,
} from "firebase/firestore";

import { FaPencilAlt, FaCheck } from "react-icons/fa";
import "./profil.css";

function Profil() {
  const auth = getAuth();
  const user = auth.currentUser;

  const [firestoreUser, setFirestoreUser] = useState(null);
  const [achats, setAchats] = useState([]);
  const [consultes, setConsultes] = useState([]);
  const [termines, setTermines] = useState([]);
  const [progression, setProgression] = useState(0);

  const [activeTab, setActiveTab] = useState("achats");
  const [loading, setLoading] = useState(true);

  const [editingField, setEditingField] = useState(null);
  const [tempValue, setTempValue] = useState("");

  /* ------------------------------------------
      1️⃣ INFO PROFIL UTILISATEUR
  ------------------------------------------- */
  useEffect(() => {
    async function loadUser() {
      if (!user) return;

      const data = await getUserData(user.uid);
      setFirestoreUser(data);

      setLoading(false);
    }
    loadUser();
  }, [user]);

  /* ------------------------------------------
      2️⃣ ACHATS
  ------------------------------------------- */
  useEffect(() => {
    async function loadAchats() {
      if (!user) return;

      const q = query(collection(db, "achat"), where("user_id", "==", user.uid));
      const snap = await getDocs(q);

      const results = snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setAchats(results);
    }
    loadAchats();
  }, [user]);

  /* ------------------------------------------
      3️⃣ CONSULTATIONS (filtrer la 1ère)
  ------------------------------------------- */
  useEffect(() => {
    async function loadConsultes() {
      if (!user) return;

      const q = query(
        collection(db, "consultation"),
        where("user_id", "==", user.uid)
      );
      const snap = await getDocs(q);

      let all = snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Trier par date ASC
      all.sort((a, b) => a.date.seconds - b.date.seconds);

      // Garder la première consultation par cours (cours_id)
      const unique = [];
      const seen = new Set();

      for (const c of all) {
        if (!seen.has(c.cours_id)) {
          unique.push(c);
          seen.add(c.cours_id);
        }
      }

      setConsultes(unique);
    }

    loadConsultes();
  }, [user]);

  /* ------------------------------------------
      COURS TERMINÉS
------------------------------------------- */
  useEffect(() => {
    async function loadTermines() {
      if (!user) return;

      const q = query(
        collection(db, "cours_termines"),
        where("user_id", "==", user.uid)
      );
      const snap = await getDocs(q);

      setTermines(
        snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    }

    loadTermines();
  }, [user]);


  /* ------------------------------------------
      5️⃣ CALCUL PROGRESSION
      formule : (termines / consultes) * 100
  ------------------------------------------- */
  useEffect(() => {
    if (consultes.length === 0) {
      setProgression(0);
      return;
    }

    const pct = Math.round((termines.length / consultes.length) * 100);
    setProgression(pct);
  }, [consultes, termines]);

  /* ------------------------------------------
      6️⃣ SAUVEGARDE DES CHAMPS DU PROFIL
  ------------------------------------------- */
  async function saveField() {
    if (!editingField) return;

    try {
      const ref = doc(db, "users", user.uid);
      await updateDoc(ref, { [editingField]: tempValue });

      setFirestoreUser((prev) => ({
        ...prev,
        [editingField]: tempValue,
      }));

      setEditingField(null);
    } catch (error) {
      console.error("Erreur mise à jour :", error);
    }
  }

  /* ------------------------------------------
      7️⃣ UI CHAMPS DU PROFIL
  ------------------------------------------- */
  const renderField = (label, key) => (
    <p className="profil-line">
      <strong>{label} :</strong>

      {editingField === key ? (
        <>
          <input
            type="text"
            className="edit-input"
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
          />
          <FaCheck className="icon-save" onClick={saveField} />
        </>
      ) : (
        <>
          <span>{firestoreUser?.[key] || "—"}</span>
          <FaPencilAlt
            className="icon-edit"
            onClick={() => {
              setEditingField(key);
              setTempValue(firestoreUser?.[key] || "");
            }}
          />
        </>
      )}
    </p>
  );

  if (!user) return <p style={{ padding: 20 }}>Veuillez vous connecter.</p>;
  if (loading) return <p style={{ padding: 20 }}>Chargement du profil…</p>;

  return (
    <div className="profil-container">
      <h2 className="profil-title">Mon Profil</h2>

      {/* ------------------------------------------
            INFO PROFIL
      ------------------------------------------- */}
      <div className="profil-info">
        {renderField("Nom", "nom")}
        {renderField("Prénom", "prenom")}
        {renderField("Date de naissance", "dateNaissance")}

        <p className="profil-line">
          <strong>Email :</strong> <span>{user.email}</span>
        </p>

        {/* Barre progression */}
        <p><strong>Progression globale :</strong></p>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progression}%` }}
          ></div>
        </div>
        <p className="progress-text">{progression}% complété</p>
      </div>

      {/* ------------------------------------------
            TABS
      ------------------------------------------- */}
      <div className="tabs">
        <button
          className={activeTab === "achats" ? "tab active" : "tab"}
          onClick={() => setActiveTab("achats")}
        >
          Cours achetés
        </button>

        <button
          className={activeTab === "termines" ? "tab active" : "tab"}
          onClick={() => setActiveTab("termines")}
        >
          Cours terminés
        </button>

        <button
          className={activeTab === "consultes" ? "tab active" : "tab"}
          onClick={() => setActiveTab("consultes")}
        >
          Cours consultés
        </button>
      </div>

      {/* ------------------------------------------
            ACHATS
      ------------------------------------------- */}
      {activeTab === "achats" && (
        <div className="achat-table">
          <h3>Historique des paiements</h3>

          {achats.length === 0 ? (
            <p style={{ textAlign: "center", color: "#7CA982" }}>
              Aucun achat pour le moment.
            </p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Montant</th>
                  <th>Cours</th>
                  <th>Méthode</th>
                  <th>Statut</th>
                </tr>
              </thead>

              <tbody>
                {achats.map((a) => (
                  <tr key={a.id}>
                    <td>
                      {new Date(a.date?.seconds * 1000).toLocaleString("fr-FR")}
                    </td>
                    <td>{a.montant} DT</td>
                    <td>{a.cours_id}</td>
                    <td>Paymee</td>
                    <td>{a.statut || "Payé"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* ------------------------------------------
            COURS TERMINÉS
      ------------------------------------------- */}
      {activeTab === "termines" && (
        <div className="consult-table">
          <h3>Cours terminés</h3>

          {termines.length === 0 ? (
            <p style={{ textAlign: "center", marginTop: 20 }}>
              Aucun cours terminé pour le moment.
            </p>
          ) : (
            <table className="consult-table">
              <thead>
                <tr>
                  <th>Matière</th>
                  <th>Titre du cours</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {termines.map((c) => (
                  <tr key={c.id}>
                    <td>{c.matiere}</td>
                    <td>{c.titre}</td>
                    <td>
                      {new Date(c.date?.seconds * 1000).toLocaleString("fr-FR")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}


      {/* ------------------------------------------
            COURS CONSULTÉS (première fois uniquement)
      ------------------------------------------- */}
      {activeTab === "consultes" && (
        <div className="consult-table">
          <h3>Cours consultés</h3>

          {consultes.length === 0 ? (
            <p style={{ textAlign: "center", marginTop: 20 }}>
              Aucun cours consulté pour le moment.
            </p>
          ) : (
            <table className="consult-table">
              <thead>
                <tr>
                  <th>Matière</th>
                  <th>Cours</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {consultes.map((c) => (
                  <tr key={c.id}>
                    <td>{c.matiere}</td>
                    <td>{c.titre || c.cours_id}</td>
                    <td>
                      {new Date(c.date?.seconds * 1000).toLocaleString("fr-FR")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

export default Profil;
