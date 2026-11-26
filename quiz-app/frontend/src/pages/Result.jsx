import { useLocation } from "react-router-dom";
import "../form.css";

export default function Result() {
  const location = useLocation();

  const score = location.state?.score ?? 0;
  const total = location.state?.total ?? 5;

  // FEEDBACK LOGIC
  const getFeedback = () => {
    if (total === 0) return "No questions attempted";
    const ratio = score / total;
    if (ratio === 0) return "Poor 😔";
    if (ratio <= 0.25) return "Needs Practice 📚";
    if (ratio <= 0.5) return "Work More 🛠️";
    if (ratio <= 0.75) return "Good 🙂";
    if (ratio < 1) return "Great Job 🎉";
    return "Perfect 💯";
  };

  return (
    <>
      <div className="header-bar"></div>

      <div className="form-container" style={{ textAlign: "center" }}>
        <h2 className="form-title">Your Result</h2>

        <h1>{score} / {total}</h1>

        <h3>{getFeedback()}</h3>
      </div>
    </>
  );
}
