"use client";

import Link from "next/link";

export default function InnerAccessPage() {
  const paypalLink =
    "https://paypal.me/withinyou26?country.x=DE&locale.x=de_DE";

  const unlockForTesting = () => {
    localStorage.setItem("premiumUser", "true");
    window.location.href = "/dashboard";
  };

  return (
    <main className="min-h-screen bg-[#f8f4ee] px-6 py-10 text-[#3e342c]">
      <Link href="/dashboard" className={wyButton}>
        WY
      </Link>

      <section className="mx-auto max-w-3xl rounded-[36px] border border-[#e6ddd3] bg-[#fffdfa] p-10 text-center shadow-[0_20px_70px_rgba(80,60,40,0.06)]">
        <p className="text-xs uppercase tracking-[0.45em] text-[#9f8f81]">
          Within You · Inner Access
        </p>

        <h1 className="mt-6 font-serif text-5xl leading-tight">
          Öffne deinen vollständigen Raum.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-[#6f6258]">
          Mit Inner Access erhältst du mehr Raum für Reflexion, Becoming und
          Origins — ohne Begrenzung.
        </p>

        <div className="mt-12 rounded-[28px] border border-[#e6ddd3] bg-[#f8f4ee] p-8">
          <p className="text-sm uppercase tracking-[0.25em] text-[#9f8f81]">
            Inner Access
          </p>

          <h2 className="mt-4 font-serif text-5xl">4,99 €</h2>

          <p className="mt-4 leading-8 text-[#6f6258]">
            Ein ruhiger Zugang zu deinem gesamten Within-You-Raum.
          </p>

          <a
            href={paypalLink}
            target="_blank"
            rel="noopener noreferrer"
            className={mainButton}
          >
            Inner Access öffnen
          </a>

          <button onClick={unlockForTesting} className={secondaryButton}>
            Testweise freischalten
          </button>
        </div>

        <Link
          href="/dashboard"
          className="mt-8 inline-block text-sm uppercase tracking-[0.2em] text-[#9f8f81] no-underline"
        >
          Zur Übersicht
        </Link>
      </section>
    </main>
  );
}

const wyButton =
  "fixed right-6 top-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-[#d8cbbd] bg-[#fffdfa] font-serif text-lg text-[#5c5045] no-underline shadow-[0_12px_35px_rgba(80,60,40,0.12)] transition hover:bg-[#f8f3ec]";

const mainButton =
  "mt-8 inline-block rounded-full border border-[#d8cbbd] bg-[#efe7dc] px-10 py-5 text-sm uppercase tracking-[0.22em] text-[#5c5045] no-underline transition hover:bg-[#f8f3ec]";

const secondaryButton =
  "mt-5 block w-full rounded-full border border-[#d8cbbd] bg-[#fffdfa] px-8 py-4 text-sm uppercase tracking-[0.18em] text-[#5c5045] transition hover:bg-[#f8f3ec]";