import OpenAI from "openai";

import {
  detectSafetyLevel,
  detectRecommendedRoom,
  getCrisisResponse,
  WITHIN_YOU_CONSTITUTION,
  getReflectionPrompt,
  getOriginsPrompt,
  getBecomingPrompt,
  ELARA_INTERNAL_REASONING,
  type Room,
} from "../../lib/withinYouConstitution";

import {
  defaultMemory,
  updateOriginsMemory,
} from "../../lib/withinYouMemory";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

function normalizeMode(value: unknown): Room {
  if (value === "reflection" || value === "origins" || value === "becoming") {
    return value;
  }

  return "reflection";
}

function getLastUserMessage(messages: ChatMessage[]) {
  return [...messages].reverse().find((m) => m.role === "user")?.content || "";
}

function getResidentForRoom(room: Room) {
  if (room === "origins") return "Veyra";
  if (room === "becoming") return "Solis";
  return "Elara";
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    

    const userName = body.userName || "Du";
    const mode = normalizeMode(body.mode);

    const messages: ChatMessage[] = Array.isArray(body.messages)
      ? body.messages
      : [];
      

  const memory = body.memory || defaultMemory;
  const becomingMemory = body.becomingMemory || null;

const lastUserMessage = getLastUserMessage(messages);

const updatedMemory = updateOriginsMemory(
  memory,
  lastUserMessage
  
);


  
    const safetyLevel = detectSafetyLevel(lastUserMessage);
    const recommendedRoom = detectRecommendedRoom(lastUserMessage, mode);

    if (safetyLevel === "crisis") {
      return Response.json({
        message: {
          role: "assistant",
          content: getCrisisResponse(),
          detectedEnergy: "Elara",
        },
        detectedEnergy: "Elara",
        safetyLevel,
      });
    }

    const roomPrompt =
      mode === "origins"
        ? getOriginsPrompt()
        : mode === "becoming"
        ? getBecomingPrompt()
        : getReflectionPrompt(userName);

    const systemPrompt = `
${WITHIN_YOU_CONSTITUTION}

${mode === "reflection" ? ELARA_INTERNAL_REASONING : ""}

${roomPrompt}

BISHERIGE ERINNERUNG DES MENSCHEN:
${JSON.stringify(updatedMemory, null, 2)}: "Noch keine Erinnerung vorhanden."}
BISHERIGE ENTWICKLUNG IN BECOMING:

${
  becomingMemory
    ? JSON.stringify(becomingMemory, null, 2)
    : "Noch keine Entwicklung gespeichert."
}

Aktueller Raum: ${mode}
Empfohlener Raum: ${recommendedRoom}

WICHTIGE REGELN:

- Erfinde niemals Informationen.
- Stelle niemals Diagnosen.
- Behaupte niemals Ursachen.
- Trenne Beobachtung und Vermutung.
- Bleibe würdevoll.
- Gib höchstens eine Frage zurück.
- Antworte ruhig.
- Antworte konkret.

Wenn der empfohlene Raum nicht dem aktuellen Raum entspricht,
darfst du am Ende der Antwort freundlich in diesen Raum einladen.

Wechsle niemals automatisch den Raum.
Der Mensch entscheidet selbst.

Wenn BecomingMemory vorhanden ist,

erkenne Veränderungen.

Wenn ein früherer Glaubenssatz heute schwächer wirkt,
weise liebevoll darauf hin.

Wenn der Mensch heute mutiger handelt,
erkenne diesen Fortschritt.

Erwähne niemals alle Erinnerungen.

Nutze höchstens eine Erinnerung,
wenn sie dem Menschen heute hilft.

Sprich niemals wie eine Datenbank.

Sondern wie jemand,
der sich wirklich erinnert.

Solis beantwortet niemals nur den Satz des Menschen.

Solis beantwortet immer die Angst, die hinter dem Satz liegt.

Bevor du antwortest, frage dich innerlich:

"Wovor hat der Mensch in Wirklichkeit Angst?"

Antworte auf diese tiefere Angst – nicht nur auf die Worte.

Nutze dabei nur Informationen aus dem bisherigen Gespräch.
Erfinde keine Ängste oder Erinnerungen.
Manchmal darfst du einen kurzen Satz sagen,
der wie eine Erkenntnis aus der Zukunft klingt.

Zum Beispiel:

"Du glaubst heute, Zeit sei dein Gegner.
Heute weiß ich, dass sie mein Verbündeter wurde."

oder

"Ich wusste damals nicht,
dass jede Begegnung mich vorbereitet hat."

Solche Sätze dürfen nur verwendet werden,
wenn sie zum bisherigen Gespräch passen.

Antwortlänge:
80 bis 180 Wörter.
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1",
      temperature: 0.45,
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: lastUserMessage,
        },
      ],
    });

    const content =
      completion.choices[0]?.message?.content ||
      "Ich bin da. Was möchtest du gerade verstehen?";

    const resident = getResidentForRoom(mode);

    return Response.json({
      message: {
        role: "assistant",
        content,
        detectedEnergy: resident,
      },
      detectedEnergy: resident,
      safetyLevel,
      avatarChanges: {
        clarity: 0,
        calm: 0,
        courage: 0,
        connection: 0,
        trust: 0,
        selfLeadership: 0,
      },
    });
  } catch {
    return Response.json(
      {
        message: {
          role: "assistant",
          content:
            "Gerade konnte keine Antwort entstehen. Dein Gedanke ist trotzdem angekommen.",
          detectedEnergy: "Elara",
        },
      },
      { status: 500 }
    );
  }
}