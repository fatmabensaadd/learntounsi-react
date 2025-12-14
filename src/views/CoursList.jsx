import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useCours } from "../viewmodels/useCours";
import Modal from "../components/Modal";
import Card from "../components/Card";
import Navbar from "../components/Navbar";
import { FiEdit, FiTrash2, FiPlus } from "react-icons/fi";
import { db } from "../services/firebase/firebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";

const CoursList = () => {
  const { matiereTitre } = useParams();
  const { cours, saveCours, deleteCours } = useCours(matiereTitre);

  const [showModal, setShowModal] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [current, setCurrent] = useState({});
  const [editId, setEditId] = useState(null);
  const [statsData, setStatsData] = useState([]);

  const openModal = (c = null) => {
    if (c) {
      setCurrent({ ...c });
      setEditId(c.id);
    } else {
      setCurrent({ matiere: matiereTitre, titre: "", description: "", prix: 0, image: "" });
      setEditId(null);
    }
    setShowModal(true);
  };

  const save = async () => {
    await saveCours(current, editId);
    setShowModal(false);
  };

  const fetchStats = async () => {
    const newStats = [];

    for (let c of cours) {
      const achatQuery = query(
        collection(db, "achat"),
        where("cours_id", "==", c.id),
        where("statut", "==", "payé")
      );
      const achatSnapshot = await getDocs(achatQuery);

      const consultQuery = query(
        collection(db, "consultation"),
        where("cours_id", "==", c.id)
      );
      const consultSnapshot = await getDocs(consultQuery);

      const terminesQuery = query(
        collection(db, "cours_termines"),
        where("cours_id", "==", c.id)
      );
      const terminesSnapshot = await getDocs(terminesQuery);

      newStats.push({
        titre: c.titre,
        matiere: c.matiere,
        achats: achatSnapshot.size,
        consultes: consultSnapshot.size,
        termines: terminesSnapshot.size,
      });
    }

    setStatsData(newStats);
    setShowStats(true);
  };

  return (
    <div className="admin-interface">
      <Navbar />

      <div style={{ marginBottom: "20px" }}>
        <h1>Cours pour {matiereTitre}</h1>
        <button
          className="add-btn"
          onClick={() => openModal()}
          style={{ fontSize: "20px", padding: "5px 10px", marginTop: "10px" }}
        >
          <FiPlus />
        </button>
      </div>

      <div className="container" style={{ marginTop: "20px" }}>
        {cours.map((c) => (
          <Card key={c.id}>
            <h3 className="card-title">{c.titre}</h3>
            <p className="card-desc">{c.description}</p>
            <p className="card-prix">{c.prix} DT</p>
            {c.image && (
              <img
                src={process.env.PUBLIC_URL + "/" + c.image}
                alt={c.titre}
                style={{ width: "100%", height: "auto", marginTop: "10px" }}
              />
            )}
            <div className="btns" style={{ marginTop: "10px" }}>
              <button className="edit-btn" onClick={() => openModal(c)}>
                <FiEdit /> Modifier
              </button>
              <button
  className="delete-btn"
  onClick={() => {
    if (window.confirm("Voulez-vous vraiment supprimer ce cours ?")) {
      deleteCours(c.id);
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
          <h2>{editId ? "Modifier" : "Ajouter"} Cours</h2>
          <input
            placeholder="Titre"
            value={current.titre || ""}
            onChange={(e) => setCurrent({ ...current, titre: e.target.value })}
          />
          <input
            placeholder="Description"
            value={current.description || ""}
            onChange={(e) => setCurrent({ ...current, description: e.target.value })}
          />
          <input
            placeholder="Prix"
            type="number"
            value={current.prix || 0}
            onChange={(e) => setCurrent({ ...current, prix: Number(e.target.value) })}
          />
          <input
            placeholder="Nom de l'image (dans public)"
            value={current.image || ""}
            onChange={(e) => setCurrent({ ...current, image: e.target.value })}
          />
          <button onClick={save}>{editId ? "Modifier" : "Ajouter"}</button>
        </Modal>
      )}

      {/* Modal Statistiques */}
      {showStats && (
        <Modal onClose={() => setShowStats(false)}>
          <h2>Statistiques des cours</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            {statsData.map((s, i) => (
              <div
                key={i}
                style={{
                  padding: "15px",
                  borderRadius: "10px",
                  backgroundColor: "#f5f5f5",
                  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                }}
              >
                <h3 style={{ marginBottom: "10px" }}>{s.titre} ({s.matiere})</h3>
                <div style={{ display: "flex", justifyContent: "space-around" }}>
                  <div style={{ textAlign: "center" }}>
                    <strong style={{ fontSize: "18px", color: "#1f7a8c" }}>{s.achats}</strong>
                    <p>Achats</p>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <strong style={{ fontSize: "18px", color: "#ffb703" }}>{s.consultes}</strong>
                    <p>Consultées</p>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <strong style={{ fontSize: "18px", color: "#fb8500" }}>{s.termines}</strong>
                    <p>Terminées</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
           
        </Modal>
      )}

      {/* Bouton Statistiques flottant */}
      <button
        onClick={fetchStats}
        style={{
          position: "fixed",
          top: "90px",
          right: "30px",
          width: "70px",
          height: "70px",
          borderRadius: "50%",
          backgroundColor: "#FFD700",
          border: "none",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
          fontSize: "32px",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.25)",
          zIndex: 1,
        }}
      >
        📊
      </button>
    </div>
  );
};

export default CoursList;
