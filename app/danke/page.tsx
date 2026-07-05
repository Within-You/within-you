"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type TypeName = "Solis" | "Elara" | "Noéa" | "Veyra";
type Scores = Record<TypeName, number>;

type TypeText = {
  title: string;
  essence: string;
  description: string;
  strengths: string[];
  potential: string[];
};

const typeTexts: Record<TypeName, TypeText> = {
  Solis: {
    title: "Richtung, Mut und innere Bewegung",
    essence: "In dir wirkt ein Anteil, der nach Klarheit und Handlung sucht.",
    description:
      "Solis ist der Teil in dir, der nicht endlos warten möchte. Er spürt, wann etwas entschieden, bewegt oder ausgesprochen werden will.",
    strengths: ["Mut", "Entscheidungskraft", "Fokus", "Selbstführung"],
    potential: [
      "langsamer werden, ohne stehenzubleiben",
      "Gefühle nicht überspringen",
      "weicher mit dir selbst umgehen",
    ],
  },
  Elara: {
    title: "Verbindung, Gefühl und emotionale Wahrheit",
    essence: "In dir wirkt ein Anteil, der tief fühlt und echte Nähe sucht.",
    description:
      "Elara ist der Teil in dir, der Zwischentöne wahrnimmt. Du spürst oft, was zwischen Menschen passiert, auch wenn es niemand ausspricht.",
    strengths: ["Empathie", "Wärme", "Nähe", "Feingefühl"],
    potential: [
      "dich selbst nicht verlassen, um Nähe zu halten",
      "klarere Grenzen setzen",
      "deine Bedürfnisse genauso ernst nehmen wie die anderer",
    ],
  },
  Noéa: {
    title: "Tiefe, Intuition und innere Stille",
    essence: "In dir wirkt ein Anteil, der unter die Oberfläche schaut.",
    description:
      "Noéa ist der Teil in dir, der nicht nur verstehen, sondern spüren möchte. Du brauchst Bedeutung, Ruhe und einen inneren Raum, in dem Dinge reifen dürfen.",
    strengths: ["Intuition", "Tiefe", "Ruhe", "Bewusstsein"],
    potential: [
      "deine Wahrnehmung sichtbarer machen",
      "nicht zu lange im Inneren bleiben",
      "Vertrauen ins Handeln entwickeln",
    ],
  },
  Veyra: {
    title: "Klarheit, Struktur und Mustererkennung",
    essence: "In dir wirkt ein Anteil, der Zusammenhänge sichtbar macht.",
    description:
      "Veyra ist der Teil in dir, der verstehen möchte, was wirklich passiert. Du erkennst Muster, innere Logiken und Widersprüche oft sehr schnell.",
    strengths: ["Analyse", "Struktur", "Klarheit", "Mustererkennung"],
    potential: [
      "nicht alles kontrollieren müssen",
      "Gefühle nicht nur einordnen, sondern zulassen",
      "mehr Leichtigkeit erlauben",
    ],
  },
};

const fallbackScores: Scores = {
  Solis: 0,
  Elara: 0,
  Noéa: 0,
  Veyra: 0,
};

function getRecommendedRoom(mainType: TypeName, lifePosition: string) {
  const text = lifePosition.toLowerCase();

  if (
    text.includes("umbruch") ||
    text.includes("verändern") ||
    text.includes("neues") ||
    mainType === "Solis"
  ) {
    return {
      href: "/future",
      label: "Becoming öffnen",
      title: "Becoming könnte dein nächster Schritt sein.",
      reason:
        "Da gerade Entwicklung, Richtung oder Veränderung in dir sichtbar wird, kann Becoming dir helfen, deine nächste Version bewusster zu gestalten.",
    };
  }

  if (
    text.includes("angekommen") ||
    text.includes("zuhause") ||
    text.includes("ganz ich") ||
    mainType === "Noéa"
  ) {
    return {
      href: "/past",
      label: "Origins erkunden",
      title: "Origins könnte jetzt wertvoll sein.",
      reason:
        "Wenn es um Ankommen, Zugehörigkeit oder innere Herkunft geht, kann Origins helfen, Muster weicher zu verstehen.",
    };
  }

  if (
    text.includes("verbindung") ||
    text.includes("selbst") ||
    mainType === "Elara"
  ) {
    return {
      href: "/chat",
      label: "Reflexionsraum öffnen",
      title: "Der Reflexionsraum könnte heute passen.",
      reason:
        "Wenn Verbindung und Gefühl im Vordergrund stehen, hilft der Reflexionsraum, Gedanken und Empfindungen zuerst in Ruhe zu sortieren.",
    };
  }

  return {
    href: "/chat",
    label: "Reflexionsraum öffnen",
    title: "Beginne im Reflexionsraum.",
    reason:
      "Wenn noch nicht klar ist, was gerade Aufmerksamkeit braucht, ist der Reflexionsraum ein sanfter Einstieg.",
  };
}

function getLifeReflection(lifePosition: string, lifeText: string) {
  const source = lifeText.trim() || lifePosition;

  if (!source) {
    return "Du musst gerade noch nicht genau wissen, wo du stehst. Manchmal beginnt Klarheit erst, wenn ein Raum entsteht, in dem nichts sofort entschieden werden muss.";
  }

  const lower = source.toLowerCase();

  if (lower.includes("weg") && lower.includes("kennen")) {
    return "Das wirkt nach einer Phase, in der bereits Richtung da ist. Vielleicht geht es jetzt weniger darum, dich neu zu suchen, sondern deine Richtung bewusster zu leben.";
  }

  if (lower.includes("funktioniere") || lower.includes("angekommen")) {
    return "Das klingt nach einem Zwischenraum. Ein Teil von dir hält den Alltag, während ein anderer Teil spürt, dass bloßes Funktionieren nicht mehr reicht.";
  }

  if (lower.includes("ort") || lower.includes("ganz ich") || lower.includes("zuhause")) {
    return "Das klingt nach einer Sehnsucht nach Zugehörigkeit. Vielleicht suchst du nicht nur einen Ort, sondern ein Gefühl, in dem du dich nicht erklären musst.";
  }

  if (lower.includes("neues") || lower.includes("entstehen")) {
    return "Das wirkt wie eine Übergangsphase. Noch nicht ganz sichtbar, aber bereits spürbar: Etwas in dir möchte mehr Raum bekommen.";
  }

  if (lower.includes("umbruch")) {
    return "Umbruch bedeutet oft, dass etwas Altes nicht mehr ganz trägt, während das Neue noch keine feste Form hat. Genau dort braucht Entwicklung besonders viel Sanftheit.";
  }

  if (lower.includes("verbindung")) {
    return "Das klingt nach dem Wunsch, wieder näher bei dir selbst anzukommen. Nicht durch Druck, sondern durch ehrlicheres Hinhören.";
  }

  return "Das, was du beschrieben hast, wird zu deinem persönlichen Startpunkt. Within You darf dich von dort aus begleiten, nicht von einer idealen Version von dir.";
}

export default function DankePage() {
  const [userName, setUserName] = useState("Du");
  const [scores, setScores] = useState<Scores | null>(null);
  const [lifePosition, setLifePosition] = useState("");
  const [lifeText, setLifeText] = useState("");
  const [activeInfo, setActiveInfo] = useState<TypeName | null>(null);

  useEffect(() => {
    setUserName(localStorage.getItem("userName") || "Du");

    const saved = localStorage.getItem("personalityScores");
    const savedLifePosition = localStorage.getItem("currentLifePosition") || "";
    const savedLifeText = localStorage.getItem("currentLifePositionText") || "";

    setLifePosition(savedLifePosition);
    setLifeText(savedLifeText);

    if (saved) {
      setScores({ ...fallbackScores, ...JSON.parse(saved) });
    }
  }, []);

  const results = useMemo(() => {
    if (!scores) return [];

    const total = Object.values(scores).reduce((sum, value) => sum + value, 0);

    return Object.entries(scores)
      .map(([type, score]) => ({
        type: type as TypeName,
        score,
        percentage: total > 0 ? Math.round((score / total) * 100) : 0,
      }))
      .sort((a, b) => b.percentage - a.percentage);
  }, [scores]);

  useEffect(() => {
    if (results.length === 0) return;

    const main = results[0];
    const second = results[1]?.percentage === main.percentage ? results[1] : null;
    const dominantTypes = second ? [main.type, second.type] : [main.type];

    localStorage.setItem("personalityType", main.type);
    localStorage.setItem(
      "dominantPersonalityTypes",
      JSON.stringify(dominantTypes)
    );
  }, [results]);

  if (!scores || results.length === 0) {
    return (
      <main className="min-h-screen bg-[#f1f0f6] px-6 py-10 text-[#303040]">
        <Link href="/dashboard" className={wyButton}>
          WY
        </Link>

        <section className="mx-auto max-w-3xl rounded-[34px] border border-[#dcd8ea] bg-[#fffdfa] p-10">
          <p className="text-xs uppercase tracking-[0.4em] text-[#7d7898]">
            Innere Signatur
          </p>

          <h1 className="mt-5 font-serif text-5xl">Kein Ergebnis gefunden.</h1>

          <Link href="/typentest" className={mainButton}>
            Test starten
          </Link>
        </section>
      </main>
    );
  }

  const main = results[0];
  const second = results[1]?.percentage === main.percentage ? results[1] : null;
  const mainText = typeTexts[main.type];
  const recommendation = getRecommendedRoom(main.type, lifeText || lifePosition);
  const lifeReflection = getLifeReflection(lifePosition, lifeText);
  const shownLife = lifeText.trim() || lifePosition;

  return (
    <main className="min-h-screen bg-[#f1f0f6] px-6 py-10 text-[#303040]">
      <Link href="/dashboard" className={wyButton}>
        WY
      </Link>

      <section className="mx-auto max-w-6xl">
        <Link
          href="/dashboard"
          className="text-xs uppercase tracking-[0.45em] text-[#7d7898] no-underline"
        >
          {userName} · Innere Signatur
        </Link>

        <h1 className="mt-8 max-w-4xl font-serif text-5xl leading-[1.1] md:text-7xl">
          Deine innere
          <br />
          Signatur.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-9 text-[#6f6a80]">
          Das ist kein Etikett. Es ist ein erster Blick auf die Kräfte, die
          gerade besonders deutlich in dir wirken.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[34px] border border-[#dcd8ea] bg-[#fffdfa] p-10 shadow-[0_20px_70px_rgba(60,55,90,0.08)]">
            <p className="text-xs uppercase tracking-[0.4em] text-[#7d7898]">
              Was gerade in dir wirkt
            </p>

            <h2 className="mt-5 font-serif text-5xl leading-tight">
              {second ? `${main.type} · ${second.type}` : main.type}
            </h2>

            <p className="mt-7 text-lg leading-9 text-[#6f6a80]">
              {mainText.essence}
            </p>

            <p className="mt-6 text-lg leading-9 text-[#6f6a80]">
              {mainText.description}
            </p>

            {second && (
              <p className="mt-6 rounded-[26px] border border-[#dcd8ea] bg-[#f8f6fb] p-5 leading-8 text-[#5c5870]">
                Bei dir sind {main.type} und {second.type} aktuell gleich stark
                sichtbar. Within You orientiert sich zuerst an {main.type}, wird
                aber beide Signaturen berücksichtigen.
              </p>
            )}

            <div className="mt-10">
              <p className="text-xs uppercase tracking-[0.35em] text-[#7d7898]">
                Deine Stärken
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                {mainText.strengths.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#d8d3e8] bg-[#f8f6fb] px-4 py-2 text-sm text-[#5c5870]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <p className="text-xs uppercase tracking-[0.35em] text-[#7d7898]">
                Was wachsen darf
              </p>

              <div className="mt-4 grid gap-3">
                {mainText.potential.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-[#dcd8ea] bg-[#f8f6fb] px-5 py-4 text-[#5c5870]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="rounded-[34px] border border-[#dcd8ea] bg-[#fffdfa] p-10 shadow-[0_20px_70px_rgba(60,55,90,0.06)]">
              <p className="text-xs uppercase tracking-[0.4em] text-[#7d7898]">
                Ausprägung
              </p>

              <div className="mt-8 grid gap-6">
                {results.map((item) => (
                  <div key={item.type}>
                    <div className="mb-2 flex items-center justify-between gap-3 text-sm text-[#5c5870]">
                      <div className="flex items-center gap-2">
                        <span>{item.type}</span>

                        <button
                          onClick={() => setActiveInfo(item.type)}
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-[#c9c5d8] bg-[#f8f6fb] text-xs text-[#7d7898]"
                          type="button"
                        >
                          i
                        </button>
                      </div>

                      <span>{item.percentage}%</span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-[#e5e1ef]">
                      <div
                        className="h-full rounded-full bg-[#8f89aa] transition-all duration-500"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[34px] border border-[#dcd8ea] bg-[#f8f6fb] p-8">
              <p className="text-xs uppercase tracking-[0.35em] text-[#7d7898]">
                Wo du gerade stehst
              </p>

              {shownLife && (
                <p className="mt-5 rounded-[24px] border border-[#dcd8ea] bg-[#fffdfa] p-5 leading-8 text-[#5c5870]">
                  „{shownLife}“
                </p>
              )}

              <p className="mt-5 leading-8 text-[#6f6a80]">
                {lifeReflection}
              </p>
            </div>

            <div className="rounded-[34px] border border-[#dcd8ea] bg-[#fffdfa] p-8">
              <p className="text-xs uppercase tracking-[0.35em] text-[#7d7898]">
                Dein nächster Schritt
              </p>

              <h3 className="mt-4 font-serif text-3xl leading-tight">
                {recommendation.title}
              </h3>

              <p className="mt-5 leading-8 text-[#6f6a80]">
                {recommendation.reason}
              </p>

              <div className="mt-7 grid gap-4">
                <Link href={recommendation.href} className={mainButton}>
                  {recommendation.label}
                </Link>

                <Link href="/dashboard" className={secondaryButton}>
                  Zur Übersicht
                </Link>

                <Link href="/typentest" className={secondaryButton}>
                  Test erneut machen
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {activeInfo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#303040]/30 px-6 backdrop-blur-sm">
          <div className="max-w-xl rounded-[34px] border border-[#dcd8ea] bg-[#fffdfa] p-8 shadow-[0_20px_70px_rgba(60,55,90,0.18)]">
            <p className="text-xs uppercase tracking-[0.4em] text-[#7d7898]">
              Innere Signatur
            </p>

            <h2 className="mt-5 font-serif text-4xl">{activeInfo}</h2>

            <p className="mt-5 leading-8 text-[#6f6a80]">
              {typeTexts[activeInfo].description}
            </p>

            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[#7d7898]">
                Stärken
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {typeTexts[activeInfo].strengths.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#d8d3e8] bg-[#f8f6fb] px-3 py-2 text-sm text-[#5c5870]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[#7d7898]">
                Was wachsen darf
              </p>

              <div className="mt-3 grid gap-2">
                {typeTexts[activeInfo].potential.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-[#dcd8ea] bg-[#f8f6fb] px-4 py-3 text-[#5c5870]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <button onClick={() => setActiveInfo(null)} className={mainButton}>
              Schließen
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

const wyButton =
  "fixed right-6 top-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-[#c9c5d8] bg-[#fffdfa] font-serif text-lg text-[#5c5870] no-underline shadow-[0_12px_35px_rgba(60,55,90,0.12)] transition hover:bg-[#f8f6fb]";

const mainButton =
  "mt-6 inline-block rounded-full border border-[#c9c5d8] bg-[#e8e4f2] px-7 py-3 text-center text-sm uppercase tracking-[0.18em] text-[#5c5870] no-underline transition hover:bg-[#f8f6fb]";

const secondaryButton =
  "inline-block rounded-full border border-[#c9c5d8] bg-[#fffdfa] px-7 py-3 text-center text-sm uppercase tracking-[0.18em] text-[#5c5870] no-underline transition hover:bg-[#f8f6fb]";