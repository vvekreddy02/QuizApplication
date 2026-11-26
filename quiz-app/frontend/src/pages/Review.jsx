import { useState } from "react";
import api from "../api";
import "../review.css";

export default function Review() {
  const [review, setReview] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    if (!review.trim()) {
      setError("Review is mandatory");
      return;
    }

    try {
      await api.post("/api/review", { review: review.trim() });
      setError("");
      setSubmitted(true);
      setReview("");
    } catch (err) {
      console.error(err);
      setError("Failed to submit review. Please try again.");
    }
  };

  return (
    <>
      <div className="header-bar"></div>

      <div className="review-container">
        <h2 className="title">Feedback / Review</h2>

        <div className="box">
          <label>Your Review</label>

          <textarea
            placeholder="Write your review here..."
            value={review}
            onChange={(e) => {
              setReview(e.target.value);
              setError("");
              setSubmitted(false);
            }}
          ></textarea>

          {/* Validation */}
          {error && <p className="error">{error}</p>}
        </div>

        <button onClick={handleSubmit}>Submit</button>

        {/* Success message */}
        {submitted && (
          <p className="success">Thank you for your feedback 😊</p>
        )}
      </div>
    </>
  );
}
