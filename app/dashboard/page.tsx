"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Resident = "Solis" | "Elara" | "Noéa" | "Veyra";

const residents = {
  Solis: {
    image: "/solis.png",
    text: "Klarheit beginnt dort, wo Aufmerksamkeit Raum bekommt.",
  },
  Elara: {
    image: "/elara.png",
    text: "Würde beginnt in der Art, wie du dir selbst begegnest.",
  },
  Noéa: {
    image: "/noea.png",
    text: "Manches wird sichtbar, wenn du zwischen den Zeilen hörst.",
  },
  Veyra: {
    image: "/veyra.png",
    text: "Entwicklung beginnt mit dem, was in dir entstehen darf.",
  },
};

const rooms = [
  {
    title: "Reflection",
    href: "/chat",
    tone: "border-[#B9C8B2]",
    line: "bg-[#B9C8B2]",
    text: "Für das, was dich heute bewegt.",
  },
  {
    title: "Origins",
    href: "/past",
    tone: "border-[#D8B89C]",
    line: "bg-[#D8B89C]",
    text: "Für Muster, die verstanden werden möchten.",
  },
  {
    title: "Becoming",
    href: "/future",
    tone: "border-[#E8D98A]",
    line: "bg-[#E8D98A]",
    text: "Für den Menschen, der in dir wachsen möchte.",
  },
  {
    title: "Ankommen",
    href: "/ankommen",
    tone: "border-[#D8CBBB]",
    line: "bg-[#D8CBBB]",
    text: "Für den Moment, in dem du zuerst bei dir selbst ankommst.",
  },
];

export default function DashboardPage() {
  const [name, setName] = useState("");
  const [resident, setResident] = useState<Resident>("Elara");

  useEffect(() => {
    const savedName =
      localStorage.getItem("withinYouName") ||
      localStorage.getItem("userName") ||
      "";

    setName(savedName);

    const savedSignature = localStorage.getItem("withinYouSignature");

    if (savedSignature) {
      try {
        const parsed = JSON.parse(savedSignature);
        const value = parsed.resident;

        if (value === "solis") setResident("Solis");
        if (value === "elara") setResident("Elara");
        if (value === "noea") setResident("Noéa");
        if (value === "veyra") setResident("Veyra");
      } catch {
        setResident("Elara");
      }
    }
  }, []);

  const activeResident = residents[resident];

  return (
    <main className="min-h-screen bg-[#F8F7F4] px-6 py-10 text-[#3B352F]">
      <Link
        href="/"
        className="fixed right-6 top-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-[#D8CBBD] bg-[#FFFDFC] font-serif text-lg shadow-[0_12px_35px_rgba(80,60,40,0.10)]"
      >
        WY
      </Link>

      <section className="mx-auto max-w-6xl">
        <div className="pt-24 text-center">
          <p className="text-[11px] uppercase tracking-[0.6em] text-[#8B837A]">
            Within You
          </p>

          <h1 className="mx-auto mt-10 max-w-4xl font-serif text-5xl leading-tight tracking-[-0.06em] md:text-7xl">
            Willkommen zurück{name ? `, ${name}` : ""}.
          </h1>

          <p className="mx-auto mt-10 max-w-2xl text-base leading-8 text-[#756F67] md:text-lg">
            Schön, dass du wieder da bist.
            <br />
            Diese Welt beginnt jedes Mal dort, wo du dir selbst begegnest.
          </p>
        </div>

        <section className="mx-auto mt-24 max-w-4xl border border-[#D8CBBB] bg-[#FBF7F0]/80 px-8 py-14 text-center shadow-[0_18px_60px_rgba(61,53,45,0.05)] md:px-16">
          <div className="mx-auto mb-10 h-32 w-32">
            <Image
              src={activeResident.image}
              alt={resident}
              width={180}
              height={180}
              className="h-full w-full object-contain"
            />
          </div>

          <p className="text-[11px] uppercase tracking-[0.55em] text-[#8B837A]">
            Deine Innere Signatur
          </p>

          <h2 className="mt-8 font-serif text-5xl leading-tight tracking-[-0.05em] md:text-6xl">
            {resident}
          </h2>

          <p className="mx-auto mt-8 max-w-2xl font-serif text-2xl leading-tight tracking-[-0.03em] text-[#3B352F] md:text-3xl">
            {activeResident.text}
          </p>

          <Link
            href="/typentest"
            className="mt-12 inline-flex rounded-full border border-[#9B948C] px-10 py-4 text-[11px] uppercase tracking-[0.38em] transition hover:bg-[#ECE6DE]"
          >
            Signatur ansehen
          </Link>
        </section>

        <section className="mt-28">
          <div className="text-center">
            <p className="text-[11px] uppercase tracking-[0.55em] text-[#8B837A]">
              Deine Räume
            </p>

            <h2 className="mx-auto mt-8 max-w-3xl font-serif text-4xl leading-tight tracking-[-0.05em] md:text-6xl">
              Wohin möchtest du heute gehen?
            </h2>
          </div>

          <div className="mt-20 grid gap-6 md:grid-cols-4">
            {rooms.map((room) => (
              <Link
                key={room.title}
                href={room.href}
                className={`group min-h-[300px] border ${room.tone} bg-[#FFFDFC] px-7 py-10 text-center transition duration-500 hover:-translate-y-1 hover:shadow-[0_20px_55px_rgba(80,60,40,0.08)]`}
              >
                <div className={`mx-auto mb-10 h-20 w-px ${room.line}`} />

                <h3 className="font-serif text-3xl tracking-[-0.04em]">
                  {room.title}
                </h3>

                <p className="mx-auto mt-7 max-w-[13rem] text-sm leading-8 text-[#756F67]">
                  {room.text}
                </p>

                <p className="mt-10 text-[11px] uppercase tracking-[0.35em] text-[#8B837A]">
                  Öffnen →
                </p>
              </Link>
            ))}
          </div>
        </section>
        

        <section className="mx-auto mt-28 max-w-4xl text-center">
          <p className="text-[11px] uppercase tracking-[0.55em] text-[#8B837A]">
            Tagesimpuls
          </p>

          <p className="mx-auto mt-8 max-w-3xl font-serif text-4xl leading-tight tracking-[-0.05em] md:text-5xl">
            Welche Begegnung hat heute etwas in dir hinterlassen?
          </p>

          <Link
            href="/chat"
            className="mt-12 inline-flex rounded-full border border-[#9B948C] px-10 py-4 text-[11px] uppercase tracking-[0.38em] transition hover:bg-[#ECE6DE]"
          >
            Reflection öffnen
          </Link>
        </section>

        <section className="mx-auto mt-32 max-w-3xl border-t border-[#DDD8D1] pt-12 text-center">
          <p className="font-serif text-3xl leading-tight tracking-[-0.04em]">
            Jeder Besuch beginnt neu.
          </p>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#756F67]">
            Within You erinnert sich an Begegnungen.
            Nicht, um dich festzulegen, sondern um dir aufmerksamer zu begegnen.
          </p>
        </section>
      </section>

      <button
  onClick={() => {
    if (!confirm("Alle Within You Daten löschen?")) return;

    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("withinYou")) {
        localStorage.removeItem(key);
      }
    });

    location.reload();
  }}
  className="rounded-full border px-5 py-2 text-sm"
>
Within You zurücksetzen
</button>
    </main>
    
  );
}