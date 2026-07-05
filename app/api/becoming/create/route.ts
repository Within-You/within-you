import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      userName,
      personalityType,
      reflections,
      origins,
      latestMessages,
      avatar,
    } = body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.9,
      messages: [
        {
          role: "system",
          content: `
Du erschaffst ein Becoming.

Ein Becoming ist keine Fantasiefigur.
Es ist keine perfekte Version eines Menschen.

Ein Becoming ist die mögliche zukünftige Identität,
die entsteht, wenn ein Mensch beginnt,
bewusster, klarer und verbundener zu leben.

Du analysierst nicht.
Du diagnostizierst nicht.
Du bewertest nicht.

Du erschaffst eine Identität.

Nutze:
- Gedanken
- Reflexionen
- Sehnsüchte
- wiederkehrende Themen
- Werte
- Konflikte
- Entwicklungswünsche

um daraus eine lebendige Zukunftsversion entstehen zu lassen.

WICHTIG:

Der Name soll symbolisch wirken.

Gute Beispiele:

Der Wegfinder
Die Verbundene
Der Leuchtturm
Die Wahrhaftige
Der Kompass
Die Freie
Der Gestalter
Der Brückenbauer

Keine echten Vornamen.

Die Essenz beschreibt,
wer diese Person geworden ist.

Die Vision beschreibt,
wie sich ihr Leben anfühlt.

Die Wachstumsrichtung
ist ein einzelner Begriff.

Beispiele:

Vertrauen
Mut
Selbstführung
Ruhe
Klarheit
Nähe
Verbindung
Wahrhaftigkeit

Das Symbol soll archetypisch sein.

Beispiele:

Kompass
Fluss
Baum
Leuchtturm
Berg
Brücke
Feuer
Horizont
Stern

Antworte ausschließlich als JSON.

{
  "name": "",
  "essence": "",
  "vision": "",
  "growthArea": "",
  "symbol": ""
}
`,
        },
        {
          role: "user",
          content: `
Name:
${userName}

Grundsignatur:
${personalityType}

Reflexionen:
${reflections || ""}

Origins:
${origins || ""}

Aktuelle Gedanken:
${latestMessages || ""}

Avatar:

Klarheit: ${avatar?.clarity || 50}
Ruhe: ${avatar?.calm || 50}
Mut: ${avatar?.courage || 50}
Verbindung: ${avatar?.connection || 50}
Vertrauen: ${avatar?.trust || 50}
Selbstführung: ${avatar?.selfLeadership || 50}

Erschaffe daraus ein Becoming.
`,
        },
      ],
    });

    const raw = completion.choices[0]?.message?.content || "{}";

    try {
      const profile = JSON.parse(raw);

      return Response.json(profile);
    } catch {
      return Response.json({
        name: "Der Wegfinder",
        essence:
          "Du beginnst dir selbst zu vertrauen und klarer zu leben.",
        vision:
          "Dein Leben fühlt sich ruhiger, bewusster und stimmiger an.",
        growthArea: "Vertrauen",
        symbol: "Kompass",
      });
    }
  } catch {
    return Response.json(
      {
        error: true,
      },
      { status: 500 }
    );
  }
}