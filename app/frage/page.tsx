"use client";

import { useState } from "react";

export default function Frage() {
  const [antwort, setAntwort] = useState("");

  const handleWeiter = () => {
    localStorage.setItem("antwort1", antwort);
    window.location.href = "/frage2";
  };

  return (
    <main className="page-shell">
      <section className="question-card">
        <div className="question-top">
          <div className="progress-text">Ankommen · 1 von 3</div>
        </div>

        <div className="progress-bar">
          <div className="progress-fill" style={{ width: "33%" }} />
        </div>

        <h1 className="question-title">
          Was beschäftigt dich gerade am meisten?
        </h1>

        <textarea
          value={antwort}
          onChange={(e) => setAntwort(e.target.value)}
          placeholder="Schreib hier frei, was gerade in dir präsent ist..."
          className="question-textarea"
        />

        <p className="helper-text">
          Du musst nichts perfekt formulieren. Schreib einfach so, wie es gerade
          da ist.
        </p>

        <div className="question-actions">
          <button onClick={handleWeiter} className="primary-button">
            Weiter
          </button>
        </div>
      </section>
    </main>
  );
}