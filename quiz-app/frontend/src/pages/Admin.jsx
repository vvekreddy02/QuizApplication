import { useState, useEffect, useCallback } from "react";
import api from "../api";
import "../admin.css";

export default function Admin() {
  const [subject, setSubject] = useState("");
  const [questions, setQuestions] = useState([]);

  const [form, setForm] = useState({
    question: "",
    options: ["", "", "", ""],
    answer: ""
  });

  const [editId, setEditId] = useState(null);

  const subjects = [
    "DataStructure",
    "OOP",
    "DBMS",
    "Probability",
    "WebTech"
  ];

  const fetchQuestions = useCallback(async () => {
    if (!subject) return;
    try {
      const res = await api.get(`/api/quiz/${subject}`);
      setQuestions(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load questions");
    }
  }, [subject]);

  useEffect(() => {
    if (!subject) return;
    let active = true;
    api
      .get(`/api/quiz/${subject}`)
      .then((res) => {
        if (active) setQuestions(res.data);
      })
      .catch((err) => {
        console.error(err);
        if (active) alert("Failed to load questions");
      });
    return () => {
      active = false;
    };
  }, [subject]);

  const resetForm = () => {
    setEditId(null);
    setForm({
      question: "",
      options: ["", "", "", ""],
      answer: ""
    });
  };

  // ADD OR UPDATE
  const handleSubmit = async () => {
    if (!subject) return alert("Select Subject");

    try {
      if (editId) {
        await api.put(`/api/quiz/update/${editId}`, {
          subject,
          ...form
        });
        alert("Question Updated");
      } else {
        await api.post("/api/quiz/add", {
          subject,
          ...form
        });
        alert("Question Added");
      }

      resetForm();
      fetchQuestions();
    } catch (err) {
      console.error(err);
      alert("Failed to save question");
    }
  };

  // DELETE
  const deleteQuestion = async (id) => {
    try {
      await api.delete(`/api/quiz/delete/${id}`);
      fetchQuestions();
    } catch (err) {
      console.error(err);
      alert("Failed to delete question");
    }
  };

  // EDIT FUNCTION
  const editQuestion = (q) => {
    setEditId(q._id);
    setSubject(q.subject);
    setForm({
      question: q.question,
      options: [...(q.options || ["", "", "", ""])],
      answer: q.answer
    });
  };

  return (
    <>
      <div className="header-bar"></div>

      <div className="admin-container">
        <h2 className="title">Admin Panel</h2>

        {/* SUBJECT BOX */}
        <div className="box">
          <label>Select Subject</label>
          <select
            value={subject}
            onChange={(e) => {
              const nextSubject = e.target.value;
              setSubject(nextSubject);
              if (!nextSubject) setQuestions([]);
            }}
          >
            <option value="">Select Subject</option>
            {subjects.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* ADD / UPDATE MCQ BOX */}
        <div className="box">
          <h3>{editId ? "Update MCQ" : "Add MCQ"}</h3>

          <input
            placeholder="Enter Question"
            value={form.question}
            onChange={(e) =>
              setForm({ ...form, question: e.target.value })
            }
          />

          {form.options.map((opt, i) => (
            <input
              key={i}
              placeholder={`Option ${i + 1}`}
              value={opt}
              onChange={(e) => {
                const newOpts = [...form.options];
                newOpts[i] = e.target.value;
                setForm({ ...form, options: newOpts });
              }}
            />
          ))}

          <input
            placeholder="Correct Answer"
            value={form.answer}
            onChange={(e) =>
              setForm({ ...form, answer: e.target.value })
            }
          />

          <button onClick={handleSubmit}>
            {editId ? "Update MCQ" : "Add MCQ"}
          </button>
          {editId && (
            <button type="button" onClick={resetForm} style={{ marginLeft: "8px" }}>
              Cancel
            </button>
          )}
        </div>

        {/* VIEW MCQ BOX */}
        <div className="box">
          <h3>All Questions</h3>

          {questions.map((q) => (
            <div key={q._id} className="question-card">
              <p className="q-title">{q.question}</p>

              <div className="options">
                {q.options.map((opt, i) => (
                  <p key={i}>• {opt}</p>
                ))}
              </div>

              <p className="answer">Answer: {q.answer}</p>

              <button onClick={() => editQuestion(q)}>Edit</button>

              <button
                className="delete-btn"
                onClick={() => deleteQuestion(q._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
