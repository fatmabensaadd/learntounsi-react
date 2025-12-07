// src/viewmodels/useQuizViewModel.js
import { useState } from "react";
import quizData from "../allquizs.json";

export function useQuizViewModel(matiere, cours) {
  console.log("Matiere:", matiere);
  console.log("Cours (titre):", cours);
  console.log("Quiz Data:", quizData);

  // On utilise directement : quizData[matiere][cours]
  const quiz = quizData[matiere]?.[cours] || [];

  console.log("Quiz trouvé:", quiz);

  const [questions] = useState(
    quiz.map((q, i) => ({
      id: i + 1,
      question: q.question,
      options: q.options,
      correctIndex: q.correct
    }))
  );

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [finished, setFinished] = useState(false);

  const selectAnswer = (qIndex, optionIndex) => {
    const copy = [...answers];
    copy[qIndex] = optionIndex;
    setAnswers(copy);
  };

  const next = () => {
    if (index < questions.length - 1) setIndex(index + 1);
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };

  const finish = () => setFinished(true);

  const score = () =>
    answers.reduce((acc, ans, i) =>
      ans === questions[i].correctIndex ? acc + 1 : acc,
      0
    );

  return {
    questions,
    index,
    answers,
    finished,
    selectAnswer,
    next,
    prev,
    finish,
    score,
  };
}
