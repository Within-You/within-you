"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ENCOUNTER_ACCESS_CODE, encounters } from "../lib/encounters";

export default function EncountersPage() {
  const [code, setCode] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("withinYouEncountersUnlocked") === "true") {
      setUnlocked(true);
    }
  }, []);

  function unlock() {
    if (code.trim() === ENCOUNTER_ACCESS_CODE) {
      localStorage.setItem("withinYouEncountersUnlocked", "true");
      setUnlocked(true);
      return;
    }

    alert("Der Zugangscode ist nicht gültig.");
  }

  if (!unlocked) {
    return (
      <main className="min-h-screen bg-[#F8F6F2] flex items-center justify-center px-6">
        <section className="max-w-xl text-center">

          <p className="uppercase tracking-[0.45em] text-sm text-[#9C948B]">
            Within You
          </p>

          <h1 className="mt-8 font-serif text-5xl">
            49 Begegnungen
            <br />
            mit dir selbst
          </h1>

          <p className="mt-8 leading-8 text-[#6D665F]">
            Dieser Bereich ist ausschließlich für Teilnehmer des
            Luxury Experience Day gedacht.
          </p>

          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Zugangscode"
            className="mt-10 w-full rounded-xl border px-5 py-4 text-center"
          />

          <button
            onClick={unlock}
            className="mt-6 rounded-full border px-8 py-3"
          >
            Öffnen
          </button>

          <div className="mt-12">
            <Link href="/dashboard">
              Zurück
            </Link>
          </div>

        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F6F2] px-6 py-10">

      <header className="mx-auto max-w-5xl">

        <p className="uppercase tracking-[0.45em] text-sm text-[#9C948B]">
          Within You
        </p>

        <h1 className="mt-6 font-serif text-6xl">
          49 Begegnungen
          <br />
          mit dir selbst
        </h1>

        <p className="mt-8 max-w-2xl leading-8 text-[#6D665F]">
          Jede Begegnung ist eine Einladung.
          Nicht zum Funktionieren.
          Sondern zum Begegnen.
        </p>

      </header>

      <section className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-3">

        {encounters.map((encounter) => (
          <div
            key={encounter.day}
            className="rounded-3xl border bg-white p-8"
          >
            <p className="text-xs uppercase tracking-[0.35em] text-[#A89E92]">
  {encounter.subtitle}
</p>

            <h2 className="mt-5 font-serif text-2xl">
              {encounter.title}
            </h2>

            <p className="mt-6 leading-8 text-[#6D665F]">
              {encounter.impulse}
            </p>

           <Link
  href={`/encounters/${encounter.day}`}
  className="mt-8 inline-block rounded-full border px-6 py-2"
>
  Begegnung öffnen
</Link>
          </div>
        ))}

      </section>

    </main>
  );
}