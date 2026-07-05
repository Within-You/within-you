"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { encounters } from "../../lib/encounters";

export default function EncounterDetailPage() {
  const params = useParams();
  const id = Number(params.id);
  const encounter = encounters.find((item) => item.day === id);

  if (!encounter) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8F6F2]">
        Begegnung nicht gefunden.
      </main>
    );
  }

  const nextRoute =
    encounter.type === "reflection"
      ? "/chat"
      : encounter.type === "origins"
      ? "/past"
      : encounter.type === "becoming"
      ? "/future"
      : encounter.type === "treatment"
      ? "/treatments"
      : "/encounters";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F6F2] px-6 text-[#3B352F]">
      <section className="max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.5em] text-[#9C948B]">
          {encounter.weekTitle} · {encounter.subtitle}
        </p>

        <h1 className="mt-8 font-serif text-5xl leading-tight md:text-7xl">
          {encounter.title}
        </h1>

        <p className="mt-12 text-lg leading-9 text-[#6D665F]">
          {encounter.impulse}
        </p>

        <Link
          href={nextRoute}
          className="mt-14 inline-block rounded-full border border-[#9B948C] px-10 py-4 text-xs uppercase tracking-[0.3em]"
        >
          {encounter.button}
        </Link>
      </section>
    </main>
  );
}