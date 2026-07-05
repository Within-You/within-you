import Image from "next/image";
import Link from "next/link";

const principles = [
  {
    title: "Würde",
    text: "Der Wert eines Menschen muss niemals bewiesen werden.",
  },
  {
    title: "Wahrheit",
    text: "Wir behaupten niemals mehr, als wir wissen.",
  },
  {
    title: "Freiheit",
    text: "Ein Mensch soll freier gehen, als er gekommen ist.",
  },
  {
    title: "Bedeutung",
    text: "Wir suchen nicht nach Informationen. Wir suchen nach Bedeutung.",
  },
];

const residents = [
  {
    name: "Elara",
    image: "/elara.png",
    text: "Ich halte den Raum, in dem du dir selbst mit Würde begegnen darfst.",
    imageClass: "h-40 w-40",
  },
  {
    name: "Noéa",
    image: "/noea.png",
    text: "Ich höre auf das, was zwischen den Zeilen sichtbar werden möchte.",
    imageClass: "h-40 w-40",
  },
  {
    name: "Solis",
    image: "/solis.png",
    text: "Ich suche Klarheit, damit du deinen nächsten Schritt freier sehen kannst.",
    imageClass: "h-40 w-40",
  },
  {
    name: "Veyra",
    image: "/veyra.png",
    text: "Ich erkenne Muster und öffne den Blick für das, was entstehen darf.",
    imageClass: "h-36 w-36",
  },
];

const rooms = [
  {
    title: "Ankommen",
    text: "Für den Moment, in dem du zuerst bei dir selbst ankommst.",
  },
  {
    title: "Innere Signatur",
    text: "Für die Art, wie du der Welt heute begegnest.",
  },
  {
    title: "Reflection",
    text: "Für das, was dich gerade bewegt.",
  },
  {
    title: "Origins",
    text: "Für Muster, die verstanden werden möchten.",
  },
  {
    title: "Becoming",
    text: "Für den Weg zu dem Menschen, der du werden möchtest.",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F7F4] text-[#3B352F]">
      {/* HERO */}
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <Image
          src="/withinyoulogo.png"
          alt="Within You"
          width={230}
          height={230}
          priority
          className="mx-auto object-contain"
        />

        <p className="mt-24 text-[11px] uppercase tracking-[0.6em] text-[#756F67]">
          Die Welt, die in dir beginnt
        </p>

        <h1 className="mx-auto mt-10 max-w-5xl font-serif text-[3.4rem] leading-[1.06] tracking-[-0.06em] md:text-[6rem]">
          Jeder Mensch trägt
          <br />
          eine innere Welt.
        </h1>

        <p className="mx-auto mt-12 max-w-2xl font-serif text-3xl leading-tight tracking-[-0.04em] text-[#3B352F] md:text-4xl">
          Within You gibt ihr Sprache.
        </p>

        <p className="mx-auto mt-10 max-w-2xl text-base leading-8 text-[#756F67] md:text-lg">
          Eine Welt aus Begegnung, Reflexion und bewusster Entwicklung —
          gestaltet für das, was bereits in dir lebt.
        </p>

        <Link
          href="/intro"
          className="mt-16 rounded-full border border-[#9B948C] px-11 py-4 text-[11px] uppercase tracking-[0.42em] transition duration-500 hover:bg-[#ECE6DE]"
        >
          Die Welt betreten
        </Link>
      </section>

      {/* PHILOSOPHIE */}
      <section className="mx-auto max-w-6xl px-6 py-44 text-center">
        <p className="text-[11px] uppercase tracking-[0.55em] text-[#8B837A]">
          Philosophie
        </p>

        <h2 className="mx-auto mt-10 max-w-4xl font-serif text-4xl leading-tight tracking-[-0.05em] md:text-6xl">
          Der wichtigste Ort,
          <br />
          dem du im Leben begegnest,
          <br />
          bist du selbst.
        </h2>

        <p className="mx-auto mt-12 max-w-xl text-base leading-9 text-[#756F67] md:text-lg">
          Within You beginnt nicht mit Antworten.
          <br />
          Es beginnt mit einer Begegnung.
          <br />
          Mit dir.
        </p>
      </section>

      {/* PRINZIPIEN */}
      <section className="mx-auto max-w-6xl px-6 py-36">
        <div className="grid gap-20 md:grid-cols-4">
          {principles.map((item) => (
            <div key={item.title} className="text-center">
              <h3 className="text-[12px] uppercase tracking-[0.45em] text-[#756F67]">
                {item.title}
              </h3>

              <div className="mx-auto my-8 h-px w-14 bg-[#DDD8D1]" />

              <p className="mx-auto max-w-[13rem] font-serif text-2xl leading-snug tracking-[-0.03em]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FRAGE */}
      <section className="mx-auto max-w-5xl px-6 py-44 text-center">
        <p className="mx-auto max-w-4xl font-serif text-[2.7rem] leading-[1.22] tracking-[-0.045em] md:text-[5rem]">
          Nicht jede Antwort
          <br />
          verändert ein Leben.
          <br />
          <br />
          Manchmal genügt
          <br />
          eine einzige ehrliche Frage.
        </p>
      </section>

      {/* BEWOHNER */}
      <section className="mx-auto max-w-6xl px-6 py-40 text-center">
        <p className="text-[11px] uppercase tracking-[0.55em] text-[#8B837A]">
          Die vier Bewohner
        </p>

        <h2 className="mx-auto mt-10 max-w-4xl font-serif text-4xl leading-tight tracking-[-0.05em] md:text-6xl">
          Vier Perspektiven einer Welt,
          <br />
          die dich begleitet.
        </h2>

        <p className="mx-auto mt-10 max-w-2xl text-base leading-8 text-[#756F67]">
          Elara, Noéa, Solis und Veyra sind keine Funktionen. Sie sind Bewohner
          von Within You – jede mit einer eigenen Art, dem Menschen zu begegnen.
        </p>

        <div className="mt-24 grid gap-8 md:grid-cols-4">
          {residents.map((item) => (
            <div
              key={item.name}
              className="rounded-t-full border border-[#D8CBBB] bg-[#FBF7F0]/70 px-7 pb-12 pt-16 text-center backdrop-blur"
            >
              <div className={`mx-auto mb-12 ${item.imageClass}`}>
                <Image
                  src={item.image}
                  alt={item.name}
                  width={240}
                  height={240}
                  className="h-full w-full object-contain"
                />
              </div>

              <h3 className="text-xs uppercase tracking-[0.5em] text-[#6F6258]">
                {item.name}
              </h3>

              <p className="mx-auto mt-7 max-w-[220px] text-sm leading-7 text-[#71675D]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SIGNATURE JOURNAL */}
<section className="relative mx-auto max-w-6xl px-6 py-44">
  <div className="mx-auto max-w-5xl border border-[#D8CBBB] bg-[#FBF7F0]/95 px-6 py-14 shadow-[0_24px_80px_rgba(61,53,45,0.08)] md:px-14 md:py-20">
    
    <div className="text-center">
      <Image
        src="/withinyoulogo.png"
        alt="Within You"
        width={90}
        height={90}
        className="mx-auto object-contain opacity-90"
      />

      <p className="mt-8 text-[11px] uppercase tracking-[0.65em] text-[#9B8B7C]">
        Within You
      </p>

      <h2 className="mx-auto mt-8 max-w-4xl font-serif text-5xl leading-none tracking-[-0.06em] text-[#2F2924] md:text-7xl">
        The Signature Journal
      </h2>

      <div className="mx-auto mt-10 flex max-w-xl items-center justify-center gap-6">
        <div className="h-px flex-1 bg-[#CBBEAF]" />
        <p className="text-[11px] uppercase tracking-[0.45em] text-[#9B8B7C]">
          Ausgabe 01
        </p>
        <div className="h-px flex-1 bg-[#CBBEAF]" />
      </div>

      <h3 className="mx-auto mt-10 max-w-3xl font-serif text-4xl leading-tight tracking-[-0.05em] md:text-6xl">
        Die erste Begegnung
      </h3>
    </div>

    <div className="mt-16 grid gap-14 md:grid-cols-[0.9fr_1.1fr] md:items-center">
      <div className="mx-auto w-full max-w-[280px]">
        <div className="relative aspect-[3/4] border border-[#D8CBBB] bg-[#F7F1E8] px-8 py-10 shadow-[18px_20px_45px_rgba(61,53,45,0.12)]">
          <div className="absolute left-0 top-0 h-full w-6 border-r border-[#D8CBBB] bg-[#EFE6DA]/60" />

          <div className="flex h-full flex-col items-center justify-center text-center">
            <p className="text-[10px] uppercase tracking-[0.45em] text-[#9B8B7C]">
              The
            </p>

            <p className="mt-5 font-serif text-3xl leading-tight tracking-[-0.04em]">
              Signature
              <br />
              Journal
            </p>

            <p className="mt-8 text-[10px] uppercase tracking-[0.35em] text-[#9B8B7C]">
              Ausgabe 01
            </p>

            <div className="mt-10 h-16 w-16">
              <Image
                src="/elara.png"
                alt="Elara"
                width={90}
                height={90}
                className="h-full w-full object-contain opacity-80"
              />
            </div>
          </div>
        </div>
      </div>

      <article className="text-left">
        <p className="text-base leading-8 text-[#71675D] md:text-lg">
          Es gibt Welten, die entstehen nicht auf Papier.
        </p>

        <p className="mt-6 text-base leading-8 text-[#71675D] md:text-lg">
          Sie beginnen in einer Frage. Nicht laut. Nicht spektakulär.
          Sondern leise genug, dass man sie beinahe überhört.
        </p>

        <p className="mt-9 font-serif text-3xl italic leading-tight tracking-[-0.04em] text-[#3D352D] md:text-4xl">
          Was wäre, wenn ein Mensch sich selbst wieder begegnen könnte?
        </p>

        <div className="my-9 h-px w-24 bg-[#CBBEAF]" />

        <p className="text-base leading-8 text-[#71675D] md:text-lg">
          Aus dieser Frage entstand kein Werkzeug. Sondern ein Ort.
          Ein Ort für Würde, Wahrheit, Freiheit und Bedeutung.
        </p>

        <p className="mt-6 text-base leading-8 text-[#71675D] md:text-lg">
          Ein Ort, der nicht lauter werden musste, um Bedeutung zu haben.
          Sondern still genug bleiben durfte, um Begegnung möglich zu machen.
        </p>
      </article>
    </div>

    <div className="mt-20 border border-[#D8CBBB] px-6 py-12 text-center md:px-10">
      <p className="text-[11px] uppercase tracking-[0.6em] text-[#9B8B7C]">
        Die vier Bewohner
      </p>

      <p className="mx-auto mt-5 max-w-2xl font-serif text-2xl leading-tight tracking-[-0.04em] md:text-3xl">
        Vier Perspektiven.
        <br />
        Eine gemeinsame Sprache.
      </p>

      <div className="mt-12 grid gap-10 md:grid-cols-4">
        {residents.map((item) => (
          <div key={item.name} className="text-center">
            <div
              className={`mx-auto mb-7 ${
                item.name === "Veyra" ? "h-16 w-16" : "h-24 w-24"
              }`}
            >
              <Image
                src={item.image}
                alt={item.name}
                width={140}
                height={140}
                className="h-full w-full object-contain"
              />
            </div>

            <p className="text-[11px] uppercase tracking-[0.45em] text-[#6F6258]">
              {item.name}
            </p>

            <p className="mx-auto mt-5 max-w-[13rem] text-sm leading-7 text-[#71675D]">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>

    <div className="mt-8 grid overflow-hidden border border-[#D8CBBB] md:grid-cols-[0.9fr_1.1fr]">
      <div className="min-h-[260px] bg-[#EFE6DA]/60 px-10 py-12">
        <div className="h-full border border-[#D8CBBB]/60 p-8">
          <div className="h-full w-full bg-[radial-gradient(circle_at_center,rgba(155,139,124,0.18),transparent_60%)]" />
        </div>
      </div>

      <div className="flex flex-col justify-center px-8 py-12 text-left md:px-14">
        <p className="font-serif text-4xl leading-tight tracking-[-0.05em] md:text-5xl">
          Jede Welt beginnt
          <br />
          mit einer ersten Begegnung.
          <br />
          Dies ist unsere.
        </p>

        <p className="mt-10 text-[11px] uppercase tracking-[0.45em] text-[#9B8B7C]">
          Verfasst von den Bewohnern von Within You
        </p>

        <p className="mt-8 font-serif text-3xl italic text-[#6F6258]">
          WY
        </p>
      </div>
    </div>

    <div className="mt-14 text-center">
      <div className="mx-auto mb-8 h-px max-w-xl bg-[#D8CBBB]" />

      <p className="text-[11px] uppercase tracking-[0.45em] text-[#9B8B7C]">
        Kein Feed. Kein Vergleich. Kein Ergebnis.
      </p>

      <p className="mt-5 font-serif text-2xl italic leading-tight tracking-[-0.03em] text-[#3D352D] md:text-3xl">
        Nur du. Und deine Geschichte.
      </p>
    </div>
  </div>
</section>
      {/* RÄUME */}
      <section className="mx-auto max-w-6xl px-6 py-44">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.55em] text-[#8B837A]">
            Die Räume
          </p>

          <h2 className="mx-auto mt-10 max-w-4xl font-serif text-4xl leading-tight tracking-[-0.05em] md:text-6xl">
            Wo möchtest du heute beginnen?
          </h2>
        </div>

        <div className="mt-28 grid gap-x-12 gap-y-20 md:grid-cols-5">
          {rooms.map((room) => (
            <div
              key={room.title}
              className="group flex min-h-[300px] flex-col items-center text-center"
            >
              <div className="mx-auto mb-9 h-28 w-px bg-[#DDD8D1]" />

              <h3 className="font-serif text-3xl tracking-[-0.04em]">
                {room.title}
              </h3>

              <p className="mx-auto mt-6 max-w-[12rem] text-sm leading-8 text-[#756F67]">
                {room.text}
              </p>

              <div className="mt-auto pt-8 text-xl transition duration-500 group-hover:translate-x-2">
                →
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABSCHLUSS */}
      <section className="mx-auto max-w-5xl px-6 py-44 text-center">
        <p className="mx-auto max-w-4xl font-serif text-4xl leading-tight tracking-[-0.05em] md:text-6xl">
          Solange auch nur
          <br />
          ein Mensch
          <br />
          <br />
          einem anderen Menschen
          <br />
          mit Würde begegnet,
          <br />
          <br />
          lebt Within You.
        </p>

        <Link
          href="/intro"
          className="mt-16 inline-flex rounded-full border border-[#9B948C] px-11 py-4 text-[11px] uppercase tracking-[0.42em] transition duration-500 hover:bg-[#ECE6DE]"
        >
          Ich möchte beginnen
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#DDD8D1] px-6 py-12 text-center">
        <p className="mx-auto mb-10 max-w-2xl font-serif text-2xl leading-snug tracking-[-0.03em]">
          Within You ist kein Ort, den du besuchst.
          <br />
          Es ist ein Ort, den du in dir entdeckst.
        </p>

        <div className="mb-8 flex justify-center gap-8 text-[11px] uppercase tracking-[0.28em] text-[#756F67]">
          <Link href="/datenschutz">Datenschutz</Link>
          <Link href="/impressum">Impressum</Link>
          <Link href="mailto:hello@withinyou.app">Kontakt</Link>
        </div>

        <p className="mx-auto max-w-3xl text-xs text-[#756F67]">
          Within You ersetzt keine medizinische, psychotherapeutische,
          rechtliche oder akute Hilfe.
        </p>
      </footer>
    </main>
  );
}