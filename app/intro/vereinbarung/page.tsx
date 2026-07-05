"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function VereinbarungPage() {
  const router = useRouter();
  const [accepted, setAccepted] = useState(false);

  function handleContinue() {
    if (!accepted) return;

    router.push("/intro/willkommen");
  }

  return (
    <main className="min-h-screen bg-[#F8F7F4] text-[#3B352F] flex items-center justify-center px-6">
      <section className="w-full max-w-3xl text-center">

        <p className="text-[11px] uppercase tracking-[0.55em] text-[#7C756E]">
          Bevor wir beginnen
        </p>

        <h1 className="mt-8 font-serif text-4xl md:text-6xl leading-tight tracking-[-0.03em]">
          Jede Begegnung
          <br />
          verdient Klarheit.
        </h1>

        <div className="mt-12 space-y-6 text-lg leading-9 text-[#6E675F]">

          <p>
            Within You begleitet dich durch Reflexion
            und persönliche Entwicklung.
          </p>

          <p>
            Wir stellen keine Diagnosen.
          </p>

          <p>
            Wir ersetzen keine medizinische oder psychotherapeutische
            Behandlung.
          </p>

          <p>
            Wir treffen keine Entscheidungen
            an deiner Stelle.
          </p>

          <p className="pt-4 text-base leading-8">
            Wenn du dich in einer akuten psychischen
            oder medizinischen Krise befindest,
            wende dich bitte an eine geeignete
            Fachperson oder den Notruf.
          </p>

        </div>

        <label className="mt-16 flex cursor-pointer items-start justify-center gap-4 text-left">

          <input
            type="checkbox"
            checked={accepted}
            onChange={() => setAccepted(!accepted)}
            className="mt-1 h-5 w-5 accent-[#3B352F]"
          />

          <span className="max-w-xl text-base leading-8 text-[#5E5852]">
            Ich habe verstanden, was Within You ist
            und was Within You nicht leisten kann.
          </span>

        </label>

        <button
          onClick={handleContinue}
          disabled={!accepted}
          className="mt-14 rounded-full border border-[#9B948C] px-10 py-4 text-[11px] uppercase tracking-[0.42em] transition hover:bg-[#ECE6DE] disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Verstanden und fortfahren
        </button>

      </section>
    </main>
  );
}