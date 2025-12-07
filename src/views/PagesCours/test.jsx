import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import CourseViewModel from "../../viewmodels/CourseViewModel";
import "./coursM.css";
import { createPayment } from "../../services/firebase/paymeeService";

function PageCours() {

  const { cours } = useParams(); // ID du cours
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { matiere } = useParams();


  useEffect(() => {
    async function load() {
      const res = await CourseViewModel.loadCourse(cours);
      setData(res);
      setLoading(false);
    }
    load();
  }, [cours]);

  if (loading) return <p style={{padding:20}}>Chargement...</p>;
  if (!data) return <p style={{padding:20}}>Cours introuvable.</p>;

  return (
    

    <div style={{ padding: 20 }}>
      <h1>{data.titre}</h1>

      <h3>Partie gratuite :</h3>
      <iframe
        src={data.pdf_gratuit}
        width="100%"
        height="600px"
        title="PDF Gratuit"
      ></iframe>
      <button
        className="primary-btn"
        onClick={() => {
          if (!data.paylink) {
            alert("Aucun lien de paiement trouvé dans Firestore !");
            return;
          }
          window.location.href = data.paylink;
        }}
      >
        Acheter le PDF complet – {data.prix} TND
      </button>

      
      {/*<button
        className="primary-btn"
        onClick={async () => {
          try {
            const paylink = await createPayment(data.prix, data.titre, data.id);
            window.location.href = paylink;
          } catch (err) {
            alert("Erreur Paymee : " + err.message);
          }
        }}
      >
        Acheter le PDF complet – {data.prix} TND
      </button>
     {/*
      <button
        className="primary-btn"
        onClick={async () => {
          const paylink = await createPayment(data.prix, "Achat PDF", data.id);
          window.location.href = paylink;
        }}
      >
        Acheter le PDF complet – {data.prix} TND
      </button>*/}




    </div>
  );
}

export default PageCours;
