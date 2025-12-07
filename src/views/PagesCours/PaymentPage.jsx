// src/views/PagesCours/PaymentPage.jsx
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./payment.css";

export default function PaymentPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const { paymentUrl } = location.state || {};

  // 🔄 Redirection automatique vers Paymee
  useEffect(() => {
    if (!paymentUrl) return;

    console.log("🔗 Redirection vers Paymee :", paymentUrl);
    window.location.href = paymentUrl;
  }, [paymentUrl]);

  // 🟥 Si aucune URL n'est reçue → erreur
  if (!paymentUrl) {
    return (
      <div className="payment-container">
        <h1 className="payment-title">❌ Erreur</h1>
        <p>Aucune session de paiement trouvée.</p>
        <button onClick={() => navigate("/")}>Retour</button>
      </div>
    );
  }

  return (
    <div className="payment-container">
      <div className="payment-card">
        <h1 className="payment-title">Redirection...</h1>
        <p className="payment-subtitle">Veuillez patienter.</p>
        <div className="payment-loader" />
      </div>
    </div>
  );
} 