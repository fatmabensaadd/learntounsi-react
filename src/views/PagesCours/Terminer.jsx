import { useParams, useNavigate } from "react-router-dom";
import "./coursM.css";

function Terminer() {
  const { matiere, cours } = useParams();
  const navigate = useNavigate();

  return (
    <div className="cours-container">
      <h1>Préparation du Quiz</h1>

      <p>Tu es prêt pour l'évaluation !</p>

      <button
  className="primary-btn"
  style={{ marginTop: "40px" }}
  onClick={() => navigate(`/quiz/${matiere}/${cours}`)}
>
  Commencer le Quiz
</button>

    </div>
  );
}

export default Terminer;
