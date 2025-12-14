// src/views/AdminInterface.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "../components/Modal";
import Card from "../components/Card";
import Navbar from "../components/Navbar";
import { FiEdit, FiTrash2, FiPlus } from "react-icons/fi";
import "../index.css";

import MatiereClass from "../models/matieres";
import { fetchMatieres, saveMatiere, deleteMatiere } from "../api/firebaseService";

import { collection, getDocs } from "firebase/firestore";
import { db } from "../services/firebase/firebaseConfig";

const AdminInterface = () => {
  const navigate = useNavigate();

  const [matieres, setMatieres] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [current, setCurrent] = useState(new MatiereClass());
  const [editId, setEditId] = useState(null);

  const [showStats, setShowStats] = useState(false);
  const [abonnesCount, setAbonnesCount] = useState({});

  useEffect(() => {
    const unsubscribe = fetchMatieres((data) => setMatieres(data));
    return () => unsubscribe && unsubscribe();
  }, []);

  useEffect(() => {
    const fetchAbonnements = async () => {
      const snapshot = await getDocs(collection(db, "abonnement"));
      const map = {};

      snapshot.docs.forEach((doc) => {
        const { matiere_id } = doc.data();
        map[matiere_id] = (map[matiere_id] || 0) + 1;
      });

      setAbonnesCount(map);
    };

    fetchAbonnements();
  }, []);

  const openModal = (matiere = null) => {
    if (matiere) {
      setCurrent({ ...matiere });
      setEditId(matiere.id);
    } else {
      setCurrent(new MatiereClass());
      setEditId(null);
    }
    setShowModal(true);
  };

  const save = async () => {
    await saveMatiere(current, editId);
    setShowModal(false);
  };

  return (
    <div className="admin-interface">
      <Navbar />
      <h1>Gestion des matières</h1>

      {/* Bouton statistiques */}
      <button
        onClick={() => setShowStats(true)}
        style={{
          position: "fixed",
          top: "90px",
          right: "30px",
          width: "70px",
          height: "70px",
          borderRadius: "50%",
          backgroundColor: "#FFD700",
          border: "none",
          fontSize: "32px",
          cursor: "pointer",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.25)",
          zIndex: 1,
        }}
      >
        📊
      </button>

      {/* Bouton ajouter */}
      <button className="add-btn" onClick={() => openModal()}>
        <FiPlus />
      </button>

      {/* Liste matières */}
      <div className="container">
        {matieres.map((m) => (
          <Card
            key={m.id}
            onClick={() =>
              navigate(`/admin/cours/${encodeURIComponent(m.titre)}`)
            }
            style={{ cursor: "pointer" }}
          >
            <h3 className="card-title">{m.titre}</h3>
            <p className="card-desc">{m.description}</p>
            <p className="card-category">{m.category}</p>
            <p className="card-prix">{m.prix} DT</p>

            <p style={{ fontWeight: "bold", marginTop: "8px" }}>
              Abonnés : {abonnesCount[m.id] || 0}
            </p>

            <div className="btns">
              <button
                className="edit-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  openModal(m);
                }}
              >
                <FiEdit /> Modifier
              </button>

              <button
  className="delete-btn"
  onClick={(e) => {
    e.stopPropagation();
    if (window.confirm("Voulez-vous vraiment supprimer cette matière ?")) {
      deleteMatiere(m.id);
    }
  }}
>
  <FiTrash2 /> Supprimer
</button>

            </div>
          </Card>
        ))}
      </div>

      {/* Modal Ajouter / Modifier */}
      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <h2>{editId ? "Modifier" : "Ajouter"} Matière</h2>

          <input
            placeholder="Titre"
            value={current.titre}
            onChange={(e) =>
              setCurrent({ ...current, titre: e.target.value })
            }
          />

          <input
            placeholder="Description"
            value={current.description}
            onChange={(e) =>
              setCurrent({ ...current, description: e.target.value })
            }
          />

          <input
            placeholder="Catégorie"
            value={current.category}
            onChange={(e) =>
              setCurrent({ ...current, category: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Prix"
            value={current.prix}
            onChange={(e) =>
              setCurrent({ ...current, prix: Number(e.target.value) })
            }
          />

          <button onClick={save}>
            {editId ? "Modifier" : "Ajouter"}
          </button>
        </Modal>
      )}

      {/* Modal Statistiques avec max-height */}
      {showStats && (
        <Modal onClose={() => setShowStats(false)}>
          <h2>Abonnés par matière</h2>

          {/* ✅ CONTENEUR SCROLLABLE */}
          <div
            style={{
              maxHeight: "60vh",
              overflowY: "auto",
              marginTop: "10px",
              paddingRight: "5px",
            }}
          >
            {matieres.map((m) => (
              <div
                key={m.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "12px 0",
                  borderBottom: "1px solid #ddd",
                }}
              >
                <span style={{ fontWeight: "600" }}>{m.titre}</span>
                <span style={{ fontWeight: "700" }}>
                  {abonnesCount[m.id] || 0}
                </span>
              </div>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AdminInterface;
