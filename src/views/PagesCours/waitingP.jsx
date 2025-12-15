import { useLocation, useNavigate } from "react-router-dom";

export default function WaitingPayment() {
  const navigate = useNavigate();
  const { state } = useLocation();

  return (
    <div style={{ padding: 40, textAlign: "center" }}>
      <h2>Paiement en cours...</h2>
      <p>La fenêtre Paymee a été ouverte.</p>
      <p>Une fois le paiement terminé, cliquez ici :</p>

      <button
        onClick={() => navigate("/payment-success", { state })}
        style={{
          marginTop: 20,
          padding: "12px 24px",
          fontSize: 18,
        }}
      >
        ✔ J'ai terminé le paiement
      </button>
    </div>
  );
}
