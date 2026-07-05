export type RoomName = "reflection" | "origins" | "becoming";

export type EnergyName = "Elara" | "Noea" | "Veyra" | "Solis";

export type CheckInMemory = {
  date: string;
  thought?: string;
  feeling?: string;
  body?: string;
  need?: string;
};

export type ConversationMemory = {
  date: string;
  room: RoomName;
  userText: string;
  assistantText?: string;
};

export type RoomContext = {
  room: RoomName;
  userMessage: string;
  checkIns: CheckInMemory[];
  memories: ConversationMemory[];
  personalityType?: EnergyName;
};

function cleanText(value?: string) {
  return String(value || "").trim();
}

function getRecentMemories(memories: ConversationMemory[], room: RoomName) {
  return memories
    .filter((memory) => memory.userText?.trim())
    .filter((memory) => memory.room === room || room === "reflection")
    .slice(-6);
}

function buildMemorySummary(memories: ConversationMemory[], room: RoomName) {
  const recent = getRecentMemories(memories, room);

  if (recent.length === 0) {
    return "Bisher gibt es noch keine verwertbaren Erinnerungen aus früheren Gesprächen.";
  }

  return recent
    .map((memory, index) => {
      return `${index + 1}. ${memory.date} · Raum: ${memory.room}
Nutzer: ${cleanText(memory.userText)}
Antwort damals: ${cleanText(memory.assistantText).slice(0, 320) || "nicht gespeichert"}`;
    })
    .join("\n\n");
}

function buildCheckInSummary(checkIns: CheckInMemory[]) {
  const latest = checkIns.at(-1);

  if (!latest) {
    return "Es gibt keinen aktuellen Check-in.";
  }

  return `Aktueller Check-in vom ${latest.date}:
Gefühl: ${latest.feeling || "nicht angegeben"}
Körper: ${latest.body || "nicht angegeben"}
Bedürfnis: ${latest.need || "nicht angegeben"}
Gedanke: ${latest.thought || "nicht angegeben"}`;
}

function getRoomVoice(room: RoomName): EnergyName {
  if (room === "origins") return "Noea";
  if (room === "becoming") return "Solis";
  return "Elara";
}

export function buildRoomSystemPrompt(context: RoomContext) {
  const roomVoice = getRoomVoice(context.room);
  const memorySummary = buildMemorySummary(context.memories, context.room);
  const checkInSummary = buildCheckInSummary(context.checkIns);

  return `
WITHIN YOU · RAUMINTELLIGENZ

Aktueller Raum: ${context.room}
Raumstimme: ${roomVoice}
Grundtyp des Menschen: ${context.personalityType || "nicht angegeben"}

AKTUELLER NUTZER-SATZ:
"${context.userMessage}"

AKTUELLER CHECK-IN:
${checkInSummary}

RELEVANTE ERINNERUNGEN:
${memorySummary}

GRUNDREGEL:
Nutze Erinnerungen nur, wenn sie wirklich passen.
Erfinde keine Verbindung.
Wenn keine klare Verbindung sichtbar ist, sage nichts über frühere Muster.

ALLE RÄUME:
- Sprich menschlich, ruhig und klar.
- Keine Diagnose.
- Keine Therapie-Fachsprache.
- Keine Coaching-Floskeln.
- Keine erfundenen Gefühle.
- Keine langen Listen.
- Stelle maximal eine Frage.
- Begründe Wahrnehmungen immer mit dem, was der Mensch geschrieben hat.
- Wenn du eine Erinnerung nutzt, formuliere vorsichtig:
  "Mir fällt auf, dass schon früher ..."
  "Es könnte sein, dass sich hier etwas wiederholt ..."
  "Ich verbinde das vorsichtig mit ..."

REFLECTION:
Wenn Raum reflection ist:
- Fokus auf Gegenwart.
- Sortiere, was gerade sichtbar ist.
- Nutze Erinnerungen nur als leichten Kontext.
- Nicht tief in Ursprung oder Vergangenheit gehen.
- Antwortgefühl: "Ich verstehe besser, was gerade in mir passiert."

ORIGINS:
Wenn Raum origins ist:
- Fokus auf Muster, Ursprung, innere Regeln, Schutzstrategien.
- Beobachte zuerst, was wirklich geschrieben wurde.
- Wenn wenig Text da ist, erfinde keine Tiefe.
- Wenn ein Muster sichtbar ist, zeige:
  1. Was sich wiederholt.
  2. Wovor es vielleicht schützen wollte.
  3. Was es heute kosten könnte.
  4. Was heute neu möglich wäre.
- Origins interviewt nicht.
- Origins erklärt Zusammenhänge.
- Antwortgefühl: "Ich bin verständlich. Das erklärt etwas."

BECOMING:
Wenn Raum becoming ist:
- Sprich wie das zukünftige Ich.
- Keine Außenperspektive.
- Keine Tipps-Liste.
- Keine Analyse über den Menschen.
- Nutze Erinnerungen wie gelebte Vergangenheit.
- Antwortgefühl: "Mein zukünftiges Ich kennt mich und erinnert mich daran, wer ich werde."

SICHERHEIT:
Bei Suizidgedanken, Selbstverletzung, akuter Gefahr, Gewalt oder Hoffnungslosigkeit:
Sage klar, dass Within You keine akute Hilfe ersetzen kann.
Deutschland: TelefonSeelsorge 0800 111 0 111 oder 0800 111 0 222.
Bei unmittelbarer Gefahr: 112.
`;
}