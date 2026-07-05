"use client";

import { useState } from "react";

export default function Frage3() {
  const [antwort, setAntwort] = useState("");

  const handleWeiter = () => {
    localStorage.setItem("antwort3", antwort);
    window.location.href = "/danke";
  };

  const handleZurueck = () => {
    window.location.href = "/frage2";
  };

  return (
    <main className="page-shell">
      <section className="question-card">
        <div className="question-top">
          <button onClick={handleZurueck} className="back-button">
            Zurück
          </button>
          <div className="progress-text">Öffnen · 3 von 3</div>
        </div>

        <div className="progress-bar">
          <div className="progress-fill" style={{ width: "100%" }} />
        </div>

        <h1 className="question-title">
          Was wünschst du dir gerade am meisten?
        </h1>

        <textarea
          value={antwort}
          onChange={(e) => setAntwort(e.target.value)}
          placeholder="Was fehlt dir, wonach sehnst du dich, was soll anders werden?"
          className="question-textarea"
        />

        <p className="helper-text">
          Der Wunsch zeigt oft klarer als das Problem, wohin etwas in dir
          eigentlich will.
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