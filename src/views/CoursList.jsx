import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useCours } from "../viewmodels/useCours";
import Modal from "../components/Modal";
import Course from "../models/course";
import Card from "../components/Card";
import Navbar from "../components/Navbar";
import { FiEdit, FiTrash2, FiPlus, FiBarChart2 } from "react-icons/fi";
import { db } from "../services/firebase/firebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";

const CoursList = () => {
  const { matiereTitre } = useParams();
  const { cours, saveCours, deleteCours } = useCours(matiereTitre);

  const [showModal, setShowModal] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [current, setCurrent] = useState(new Course());
  const [editId, setEditId] = useState(null);
  const [statsData, setStatsData] = useState([]);

  const openModal = (c = null) => {
    if (c) {
      setCurrent({ ...c });
      setEditId(c.id);
    } else {
      // Respect strict du constructeur Course(id, title, matiere, description, image, pdf_gratuit, pdf_payant)
      setCurrent(new Course("", "", matiereTitre, "", "", "", ""));
      setEditId(null);
    }
    setShowModal(true);
  };

  const save = async () => {
    await saveCours(current, editId);
    setShowModal(false);
  };

  // Récupérer les statistiques
  const fetchStats = async () => {
    const newStats = [];

    for (let c of cours) {
      const consultQuery = query(
        collection(db, "consultation"),
        where("cours_id", "==", c.id)
      );
      const consultSnapshot = await getDocs(consultQuery);
      const consultCount = consultSnapshot.size;

      const terminesQuery = query(
        collection(db, "cours_termines"),
        where("cours_id", "==", c.id)
      );
      const terminesSnapshot = await getDocs(terminesQuery);
      const terminesCount = terminesSnapshot.size;

      const pourcentage = consultCount
        ? Math.round((terminesCount / consultCount) * 100)
        : 0;

      newStats.push({
        title: c.title,
        consultes: consultCount,
        termines: terminesCount,
        pourcentage,
      });
    }

    setStatsData(newStats);
    setShowStats(true);
  };

  return (
    <div className="admin-interface">
      <Navbar />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Cours pour {matiereTitre}</h1>

        <div style={{ display: "flex", gap: "10px" }}>
          <button className="add-btn" onClick={() => openModal()}>
            <FiPlus />
          </button>

          <button onClick={fetchStats} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <FiBarChart2 /> Statistiques
          </button>
        </div>
      </div>

      <div className="container" style={{ marginTop: "20px" }}>
        {cours.map((c) => (
          <Card key={c.id}>
            <h3 className="card-title">{c.title}</h3>
            <p className="card-desc">{c.description}</p>
            {c.image && <img src={c.image} alt={c.title} />}

            <div className="btns">
              <button className="edit-btn" onClick={() => openModal(c)}>
                <FiEdit /> Modifier
              </button>
              <button className="delete-btn" onClick={() => deleteCours(c.id)}>
                <FiTrash2 /> Supprimer
              </button>
            </div>
          </Card>
        ))}
      </div>

      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <h2>{editId ? "Modifier" : "Ajouter"} un cours</h2>

          <input
            placeholder="Titre"
            value={current.title}
            onChange={(e) => setCurrent({ ...current, title: e.target.value })}
          />

          <input
            placeholder="Description"
            value={current.description}
            onChange={(e) => setCurrent({ ...current, description: e.target.value })}
          />

          <input
            placeholder="Image URL"
            value={current.image}
            onChange={(e) => setCurrent({ ...current, image: e.target.value })}
          />

          <button onClick={save}>{editId ? "Modifier" : "Ajouter"}</button>
        </Modal>
      )}

      {showStats && (
        <Modal onClose={() => setShowStats(false)}>
          <h2>Statistiques des cours</h2>

          {statsData.map((s, i) => (
            <div key={i}>
              <h3>{s.title}</h3>
              <p>
                Consultés : {s.consultes} | Terminés : {s.termines} ({s.pourcentage}%)
              </p>

              <div style={{ background: "#eee", height: "20px", borderRadius: "10px" }}>
                <div
                  style={{
                    width: `${s.pourcentage}%`,
                    height: "100%",
                    background:
                      s.pourcentage > 70 ? "#28a745" :
                      s.pourcentage > 40 ? "#ffc107" : "#dc3545",
                  }}
                />
              </div>
            </div>
          ))}
        </Modal>
      )}
    </div>
  );
};

export default CoursList;
