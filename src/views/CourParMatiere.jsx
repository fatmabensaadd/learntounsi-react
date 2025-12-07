import { useParams, Link } from "react-router-dom";
import { useCoursParMatiereViewModel } from "../viewmodels/CoursParMatiere";
import './coursParM.css';

function CoursParMatiere() {
  const { matiere } = useParams();
  const { loading, courses } = useCoursParMatiereViewModel(matiere);

  return (
    <div className="cours-container">
      
      <div className="breadcrumb">
        <Link to="/">Accueil</Link>
        <span>›</span>
        <span>{matiere}</span>
      </div>

      <h1 className="cours-title">Cours de {matiere}</h1>

      {loading && <p className="loading-text">Chargement des cours...</p>}

      {!loading && courses.length === 0 && (
        <div className="no-result">
          <p>📚 Aucun cours disponible pour cette matière.</p>
        </div>
      )}

      <div className="course-list">
        {courses.map((cours, index) => (
          <div 
            key={cours.id} 
            className="course-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="course-image-container">
              <img src={`/${cours.image}`} alt={cours.titre} />
              <div className="course-badge">{matiere}</div>
            </div>
            
            <div className="course-content">
              <h3>{cours.titre}</h3>
              <p>{cours.description}</p>

              <div className="course-meta">
                <div className="meta-item">
                  <span>📖</span>
                  <span>{cours.lessons || 'Multiple'} leçons</span>
                </div>
                <div className="meta-item">
                  <span>⏱️</span>
                  <span>{cours.duration || 'Auto-rythme'}</span>
                </div>
              </div>

              {/* ✔ On renvoie l’ID vers PageCours */}
              <Link
                to={`/cours/${encodeURIComponent(matiere)}/${cours.id}`}
                className="open-btn"
              >
                Commencer le cours
              </Link>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CoursParMatiere;
