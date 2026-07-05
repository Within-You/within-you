import Link from "next/link";

export default function BuyEncountersPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F6F2] px-6 text-center text-[#3B352F]">
      <section className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.5em] text-[#9C948B]">
          Luxury Experience Day
        </p>

        <h1 className="mt-8 font-serif text-5xl leading-tight">
          49 Begegnungen
          <br />
          mit dir selbst
        </h1>

        <p className="mt-8 leading-8 text-[#6D665F]">
          Ein exklusiver Begleiter für deine persönliche Entwicklung.
        </p>

        <p className="mt-8 font-serif text-4xl">997 €</p>

        <div className="mt-10 flex flex-col items-center gap-4">
          <a
            href="mailto:hello@withinyou.app?subject=49 Begegnungen kaufen"
            className="rounded-full border px-10 py-4 text-xs uppercase tracking-[0.3em]"
          >
            Kaufen anfragen
          </a>

          <a
            href="mailto:hello@withinyou.app?subject=Ratenzahlung 49 Begegnungen"
            className="text-xs uppercase tracking-[0.25em] text-[#6D665F]"
          >
            Ratenzahlung anfragen
          </a>

          <Link href="/encounters" className="mt-6 text-sm">
            Ich habe bereits einen Zugangscode
          </Link>
        </div>
      </section>
    </main>
  );
}