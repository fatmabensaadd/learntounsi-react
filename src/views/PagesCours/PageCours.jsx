import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import CourseViewModel from "../../viewmodels/CourseViewModel";
import { auth, db } from "../../services/firebase/firebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";
import PaymeeService from "../../services/firebase/PaymeeService";
import "./coursM.css";

function PageCours() {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasPurchased, setHasPurchased] = useState(false);

  useEffect(() => {
    async function load() {
      const user = auth.currentUser;

      
      const res = await CourseViewModel.loadCourse(id);
      setData(res);
      if (user && res) {
        const achatsQuery = query(
          collection(db, "achat"),
          where("user_id", "==", user.uid),
          where("cours_id", "==", res.id) 
        );

        const snapshot = await getDocs(achatsQuery);
        setHasPurchased(!snapshot.empty);
      }

      setLoading(false);
    }

    load();
  }, [id]);

  if (loading) return <p style={{ padding: 20 }}>Chargement...</p>;
  if (!data) return <p style={{ padding: 20 }}>Cours introuvable.</p>;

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

      
      {!hasPurchased ? (
        <button
          className="primary-btn"
          style={{ marginTop: 20 }}
          onClick={async () => {
            const user = auth.currentUser;
            if (!user) return navigate("/connexion");

            const amount = Number(data.prix);

            const payment = await PaymeeService.initiatePayment({
              amount,
              note: `Achat du PDF complet : ${data.titre}`,
              firstName: user.displayName || "Client",
              lastName: "LearnTounsi",
              email: user.email,
              phone: "20123456",
              orderId: data.id.substring(0, 12),
              title: data.titre,
              realCourseId: data.id,
              type: "course"
            });

            if (!payment?.data?.payment_url) {
              alert("Erreur Paymee : " + payment?.message);
              return;
            }

            navigate("/payment", {
              state: { paymentUrl: payment.data.payment_url }
            });
          }}
        >
          Acheter le PDF complet – {data.prix} TND
        </button>
      ) : (
        <button
          className="primary-btn"
          style={{ marginTop: 20 }}
          onClick={() => navigate(`/suivant/${data.matiere}/${data.titre}`)}
        >
          Accéder au PDF complet →
        </button>
      )}
    </div>
  );
}

export default PageCours;
