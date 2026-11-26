import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";
import "../quiz.css";

export default function QuizForm() {
  const { subject } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // FETCH QUESTIONS
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await api.get(`/api/quiz/${subject}`);
        const data = res.data.slice(0, 5);
        setQuestions(data);
        setAnswers(new Array(data.length).fill(""));
      } catch (err) {
        console.error(err);
        setError("Failed to load quiz questions. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [subject]);

  // HANDLE SUBMIT
  const handleSubmit = () => {
    if (questions.length === 0) return;

    if (answers.includes("")) {
      setError("Please attempt all questions before submitting");
      return;
    }

    let score = 0;

    questions.forEach((q, i) => {
      if (answers[i] === q.answer) score++;
    });

    navigate("/result", { state: { score, total: questions.length } });
  };

  // PROGRESS %
  const progress =
    questions.length > 0
      ? (answers.filter((a) => a !== "").length / questions.length) * 100
      : 0;

  return (
    <>
      <div className="header-bar"></div>

      <div className="quiz-container">
        {/* SUBJECT */}
        <h2 className="quiz-title">{subject} Quiz</h2>

        {/* PROGRESS */}
        <div className="progress-container">
          <div
            className="progress-bar"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* ERROR MESSAGE */}
        {error && <p className="error-text">{error}</p>}

        {loading && <p>Loading questions...</p>}

        {!loading && questions.length === 0 && !error && (
          <p className="error-text">
            No questions available for {subject} yet. Please add questions in Admin Panel.
          </p>
        )}

        {/* QUESTIONS */}
        {questions.map((q, i) => (
          <div className="question-box" key={q._id || i}>
            <h4>{i + 1}. {q.question}</h4>

            {q.options.map((opt, index) => (
              <label key={index} className="option">
                <input
                  type="radio"
                  name={`q${i}`}
                  value={opt}
                  checked={answers[i] === opt}
                  onChange={() => {
                    const newAns = [...answers];
                    newAns[i] = opt;
                    setAnswers(newAns);
                    setError("");
                  }}
                />
                {opt}
              </label>
            ))}
          </div>
        ))}

        {questions.length > 0 && (
          <button onClick={handleSubmit}>Submit Quiz</button>
        )}
      </div>
    </>
  );
}
