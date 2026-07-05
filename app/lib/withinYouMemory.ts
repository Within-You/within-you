export type OriginsPattern = {
  name: string;
  evidence: string[];
  confidence: number;
};

export type OriginsMemory = {
  themes: string[];
  values: string[];
  needs: string[];
  timeline: string[];
  patterns: OriginsPattern[];
  questionsAsked: string[];
};

export type WithinYouMemory = {
  origins: OriginsMemory;
};

export const defaultMemory: WithinYouMemory = {
  origins: {
    themes: [],
    values: [],
    needs: [],
    timeline: [],
    patterns: [],
    questionsAsked: [],
  },
};

export function updateOriginsMemory(
  memory: WithinYouMemory,
  userMessage: string
): WithinYouMemory {
  const updated: WithinYouMemory =
    typeof structuredClone === "function"
      ? structuredClone(memory)
      : JSON.parse(JSON.stringify(memory));

  const text = userMessage.trim();

  if (!text) return updated;

  updated.origins.timeline.push(text);

  if (mentions(text, ["mann", "männer", "beziehung", "date", "heirat", "liebe"])) {
    addUnique(updated.origins.themes, "Beziehung");
  }

  if (mentions(text, ["kunde", "kunden", "arbeit", "job", "business"])) {
    addUnique(updated.origins.themes, "Arbeit");
  }

  if (mentions(text, ["ehrlich", "wahrheit"])) {
    addUnique(updated.origins.values, "Ehrlichkeit");
  }

  if (mentions(text, ["heirat", "lange zeit", "bleiben", "beständig"])) {
    addUnique(updated.origins.values, "Beständigkeit");
  }

  if (mentions(text, ["liebe", "verbindung", "nähe"])) {
    addUnique(updated.origins.needs, "Verbindung");
  }

  if (mentions(text, ["angst", "geht", "gehen", "bleiben nie", "verlieren"])) {
    upsertPattern(updated, {
      name: "Nähe und Verlust",
      evidence: text,
      confidence: 0.15,
    });
  }

  return updated;
}

function mentions(text: string, words: string[]) {
  const lower = text.toLowerCase();
  return words.some((word) => lower.includes(word));
}

function addUnique(list: string[], value: string) {
  if (!list.includes(value)) list.push(value);
}

function upsertPattern(
  memory: WithinYouMemory,
  pattern: { name: string; evidence: string; confidence: number }
) {
  const existing = memory.origins.patterns.find((p) => p.name === pattern.name);

  if (!existing) {
    memory.origins.patterns.push({
      name: pattern.name,
      evidence: [pattern.evidence],
      confidence: pattern.confidence,
    });
    return;
  }

  if (!existing.evidence.includes(pattern.evidence)) {
    existing.evidence.push(pattern.evidence);
  }

  existing.confidence = Math.min(1, existing.confidence + pattern.confidence);
}