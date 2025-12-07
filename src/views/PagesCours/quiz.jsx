import { useParams, useNavigate } from "react-router-dom";
import { useQuizViewModel } from "../../viewmodels/quizViewModel";
import "./quiz.css";

import { getAuth } from "firebase/auth";
import { db } from "../../services/firebase/firebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useEffect, useState } from "react";

import { getCourseByTitle, getUserData } from "../../services/firebase/firestoreService";

function Quiz() {
  const { matiere, cours } = useParams();  // cours = TITRE
  const vm = useQuizViewModel(matiere, cours);
  const navigate = useNavigate();

  const auth = getAuth();
  const user = auth.currentUser;

  const [courseData, setCourseData] = useState(null);
  const [userData, setUserData] = useState(null);

  // Charger le cours PAR TITRE
  useEffect(() => {
    async function load() {
      const data = await getCourseByTitle(cours);
      setCourseData(data);
    }
    load();
  }, [cours]);

  // Charger user Firestore
  useEffect(() => {
    async function loadUser() {
      if (!user) return;
      const data = await getUserData(user.uid);
      setUserData(data);
    }
    loadUser();
  }, [user]);

  // Sauvegarde Firestore
  async function saveQuizScore() {
    if (!userData || !courseData) return;

    try {
      await addDoc(collection(db, "quiz"), {
        Ncours: courseData.titre,
        email: user.email,
        nomutilisateur: userData.prenom,
        scores: `${vm.score()} / ${vm.questions.length}`,
        matiere: matiere,
        titre: cours,
        date: serverTimestamp()
      });

    } catch (error) {
      console.error("Erreur Firestore :", error);
    }
  }

  if (vm.questions.length === 0) {
    return <h2>Aucun quiz disponible pour ce cours.</h2>;
  }

  const q = vm.questions[vm.index];

  if (vm.finished) {
    return (
      <div className="quiz-container">
        <h2>Résultat final</h2>
        <p>Score : {vm.score()} / {vm.questions.length}</p>

        <button
          className="primary-btn"
          onClick={async () => {
            await saveQuizScore();
            navigate("/");
          }}
        >
          Terminer
        </button>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <h2>{cours} — Question {vm.index + 1}/{vm.questions.length}</h2>

      <div className="question-box">
        <p className="question-text">{q.question}</p>

        <div className="options">
          {q.options.map((opt, i) => (
            <button
              key={i}
              className={`option-btn ${vm.answers[vm.index] === i ? "selected" : ""}`}
              onClick={() => vm.selectAnswer(vm.index, i)}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="quiz-actions">
          <button 
            className="secondary-btn" 
            onClick={vm.prev} 
            disabled={vm.index === 0}
          >
            Précédent
          </button>

          {vm.index < vm.questions.length - 1 ? (
            <button className="primary-btn" onClick={vm.next}>
              Suivant
            </button>
          ) : (
            <button className="primary-btn" onClick={() => vm.finish()}>
              Terminer
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Quiz;
