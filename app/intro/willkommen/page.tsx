"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function WillkommenPage() {
  const router = useRouter();
  const [name, setName] = useState("");

  useEffect(() => {
    const savedName = localStorage.getItem("withinYouName");
    if (savedName) setName(savedName);

    const timer = setTimeout(() => {
      router.push("/ankommen");
    }, 4200);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F3EFE8] px-6 text-[#3B352F]">
      <section className="text-center">
        <div
  className="
    mx-auto mb-14
    h-32 w-32
    rounded-full
    bg-white
    border border-[#E8E2D8]
    shadow-[0_12px_40px_rgba(0,0,0,0.05)]
    animate-[pulse_3s_ease-in-out_infinite]
  "
/>

        <p className="font-serif text-4xl leading-tight tracking-[-0.04em] md:text-6xl">
          Schön, dass du da bist{name ? `, ${name}` : ""}.
        </p>

        <p className="mt-8 text-[11px] uppercase tracking-[0.5em] text-[#7C756E]">
          Deine Reise beginnt jetzt
        </p>
      </section>
    </main>
  );
}