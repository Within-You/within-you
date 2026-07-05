"use client";

import { useState } from "react";

export default function Frage2() {
  const [antwort, setAntwort] = useState("");

  const handleWeiter = () => {
    localStorage.setItem("antwort2", antwort);
    window.location.href = "/frage3";
  };

  const handleZurueck = () => {
    window.location.href = "/frage";
  };

  return (
    <main className="page-shell">
      <section className="question-card">
        <div className="question-top">
          <button onClick={handleZurueck} className="back-button">
            Zurück
          </button>
          <div className="progress-text">Vertiefen · 2 von 3</div>
        </div>

        <div className="progress-bar">
          <div className="progress-fill" style={{ width: "66%" }} />
        </div>

        <h1 className="question-title">
          Was fühlt sich in deinem Leben gerade unklar an?
        </h1>

        <textarea
          value={antwort}
          onChange={(e) => setAntwort(e.target.value)}
          placeholder="Wo spürst du Unklarheit, Zweifel oder offene Fragen?"
          className="question-textarea"
        />

        <p className="helper-text">
          Manchmal liegt der eigentliche Kern nicht im Problem selbst, sondern
          in dem, was darunter noch keine Sprache hat.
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