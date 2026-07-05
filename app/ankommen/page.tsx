"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

const feelings = [
  "Ruhig",
  "Klar",
  "Dankbar",
  "Hoffnungsvoll",
  "Suchend",
  "Angespannt",
  "Erschöpft",
  "Leicht",
];

function getTimeGreeting() {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 11) {
    return {
      title: "Willkommen.",
      lines: ["Ein neuer Tag beginnt.", "Beginnen wir bei dir."],
    };
  }

  if (hour >= 11 && hour < 17) {
    return {
      title: "Willkommen.",
      lines: ["Mitten im Tag", "gehört dieser Moment dir."],
    };
  }

  if (hour >= 17 && hour < 22) {
    return {
      title: "Willkommen.",
      lines: ["Der Tag trägt bereits seine Geschichten.", "Schön, dass du hier bist."],
    };
  }

  return {
    title: "Willkommen.",
    lines: ["Manche Begegnungen beginnen,", "wenn es still geworden ist."],
  };
}

export default function AnkommenPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedFeelings, setSelectedFeelings] = useState<string[]>([]);
  const [thoughts, setThoughts] = useState("");

  const greeting = useMemo(() => getTimeGreeting(), []);

  function toggleFeeling(feeling: string) {
    setSelectedFeelings((current) =>
      current.includes(feeling)
        ? current.filter((item) => item !== feeling)
        : [...current, feeling]
    );
  }

  function finishAnkommen() {
    localStorage.setItem(
      "withinYouAnkommen",
      JSON.stringify({
        date: new Date().toISOString(),
        feelings: selectedFeelings,
        thoughts,
      })
    );

    setStep(6);
  }

  return (
    <main className="min-h-screen bg-[#F6F2EB] px-6 text-[#3B352F]">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center text-center">
        {step === 1 && (
          <>
            <p className="text-[11px] uppercase tracking-[0.55em] text-[#8C857D]">
              Die Räume
            </p>

            <h1 className="mt-8 font-serif text-6xl leading-none tracking-[-0.05em] md:text-7xl">
              Ankommen.
            </h1>

            <div className="mx-auto mt-14 max-w-2xl font-serif text-3xl leading-tight tracking-[-0.04em] md:text-5xl">
              <p>{greeting.title}</p>
              {greeting.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div className="mt-20 flex flex-col items-center gap-5">
              <button
                onClick={() => setStep(2)}
                className="rounded-full border border-[#9B948C] px-11 py-4 text-[11px] uppercase tracking-[0.42em] transition duration-500 hover:bg-[#ECE6DE]"
              >
                Ich komme an.
              </button>

              <button
                onClick={() => setStep(6)}
                className="text-[11px] uppercase tracking-[0.35em] text-[#8C857D] transition hover:text-[#3B352F]"
              >
                Später ankommen
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <div className="animate-[fadeIn_0.8s_ease-out]">
            <p className="font-serif text-4xl leading-tight tracking-[-0.04em] md:text-6xl">
              Nimm diesen Moment bewusst wahr.
            </p>

            <button
              onClick={() => setStep(3)}
              className="mt-20 rounded-full border border-[#9B948C] px-11 py-4 text-[11px] uppercase tracking-[0.42em] transition duration-500 hover:bg-[#ECE6DE]"
            >
              Weiter
            </button>
          </div>
        )}

        {step === 3 && (
          <>
            <h2 className="font-serif text-4xl leading-tight tracking-[-0.04em] md:text-6xl">
              Wie bist du heute hier?
            </h2>

            <div className="mt-16 flex max-w-3xl flex-wrap justify-center gap-4">
              {feelings.map((feeling) => {
                const active = selectedFeelings.includes(feeling);

                return (
                  <button
                    key={feeling}
                    onClick={() => toggleFeeling(feeling)}
                    className={`rounded-full border px-6 py-3 text-sm tracking-[0.08em] transition duration-300 ${
                      active
                        ? "border-[#3B352F] bg-[#3B352F] text-[#F8F7F4]"
                        : "border-[#D8D1C8] bg-transparent text-[#5C5650] hover:bg-[#ECE6DE]"
                    }`}
                  >
                    {feeling}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setStep(4)}
              className="mt-20 rounded-full border border-[#9B948C] px-11 py-4 text-[11px] uppercase tracking-[0.42em] transition duration-500 hover:bg-[#ECE6DE]"
            >
              Weiter
            </button>
          </>
        )}

        {step === 4 && (
          <>
            <h2 className="font-serif text-4xl leading-tight tracking-[-0.04em] md:text-6xl">
              Was begleitet dich heute?
            </h2>

            <textarea
              value={thoughts}
              onChange={(event) => setThoughts(event.target.value)}
              placeholder="Schreibe, was heute Raum bekommen darf."
              className="mt-14 min-h-[180px] w-full max-w-2xl resize-none rounded-[2rem] border border-[#D8D1C8] bg-[#FBFAF8]/70 p-8 text-lg leading-8 text-[#3B352F] outline-none placeholder:text-[#A9A097] focus:border-[#9B948C]"
            />

            <p className="mt-6 text-sm text-[#8C857D]">
              Jeder Gedanke ist willkommen.
            </p>

            <button
              onClick={finishAnkommen}
              className="mt-16 rounded-full border border-[#9B948C] px-11 py-4 text-[11px] uppercase tracking-[0.42em] transition duration-500 hover:bg-[#ECE6DE]"
            >
              Weiter
            </button>
          </>
        )}

        {step === 6 && (
          <>
            <p className="text-[11px] uppercase tracking-[0.55em] text-[#8C857D]">
              Dein nächster Schritt
            </p>

            <h2 className="mt-8 font-serif text-4xl leading-tight tracking-[-0.04em] md:text-6xl">
              Wohin führt dich
              <br />
              dein nächster Schritt?
            </h2>

            <div className="mt-16 w-full max-w-2xl rounded-[2.5rem] border border-[#D8D1C8] bg-[#FBFAF8]/70 p-10 text-left">
              <p className="text-[11px] uppercase tracking-[0.45em] text-[#8C857D]">
                Unsere Empfehlung
              </p>

              <h3 className="mt-6 font-serif text-4xl tracking-[-0.04em]">
                Innere Signatur
              </h3>

              <p className="mt-6 text-base leading-8 text-[#756F67]">
                Die Innere Signatur beschreibt nicht, wer du bist.
                Sie hält fest, wie du der Welt heute begegnest.
              </p>

              <p className="mt-8 text-sm leading-7 text-[#8C857D]">
                Jede Begegnung hilft Within You, dich aufmerksamer zu begleiten.
                Nicht, um dich festzulegen. Sondern, um dir immer wieder neu zu begegnen.
              </p>

              <button
                onClick={() => router.push("/typentest")}
                className="mt-10 rounded-full border border-[#9B948C] px-8 py-4 text-[11px] uppercase tracking-[0.35em] transition duration-500 hover:bg-[#ECE6DE]"
              >
                Innere Signatur beginnen
              </button>
            </div>

            <button
              onClick={() => router.push("/dashboard")}
              className="mt-10 text-[11px] uppercase tracking-[0.35em] text-[#8C857D] transition hover:text-[#3B352F]"
            >
              Einen anderen Raum wählen
            </button>
          </>
        )}
      </section>
    </main>
  );
}