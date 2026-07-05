"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function IntroPage() {
  const router = useRouter();
  const [name, setName] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) return;

    localStorage.setItem("withinYouName", trimmedName);
    router.push("/intro/vereinbarung");
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F7F4] text-[#3B352F]">
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <Image
          src="/withinyoulogo.png"
          alt="Within You"
          width={150}
          height={150}
          priority
          className="mx-auto object-contain"
        />

        <p className="mt-20 text-[11px] uppercase tracking-[0.6em] text-[#756F67]">
          Within You
        </p>

        <h1 className="mt-10 font-serif text-4xl leading-tight tracking-[-0.04em] md:text-6xl">
          Schön, dass du da bist.
        </h1>

        <p className="mx-auto mt-10 max-w-xl text-base leading-9 text-[#756F67] md:text-lg">
          Jede Begegnung beginnt damit,
          <br />
          einem Menschen aufmerksam zu begegnen.
          <br />
          <br />
          Heute dürfen wir dir begegnen.
        </p>

        <form onSubmit={handleSubmit} className="mt-16 w-full max-w-md">
          <label
            htmlFor="name"
            className="block font-serif text-2xl leading-tight tracking-[-0.03em] md:text-3xl"
          >
            Wie dürfen wir dich nennen?
          </label>

          <input
            id="name"
            name="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="given-name"
            className="mt-8 w-full border-b border-[#BEB6AD] bg-transparent px-2 py-4 text-center font-serif text-3xl tracking-[-0.03em] outline-none transition placeholder:text-[#BEB6AD] focus:border-[#3B352F]"
            placeholder="Dein Name"
          />

          <button
            type="submit"
            disabled={!name.trim()}
            className="mt-12 rounded-full border border-[#9B948C] px-10 py-4 text-[11px] uppercase tracking-[0.42em] text-[#3B352F] transition duration-500 hover:bg-[#ECE6DE] disabled:cursor-not-allowed disabled:opacity-35"
          >
            Einladung annehmen
          </button>
        </form>
      </section>
    </main>
  );
}