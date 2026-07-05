export type BecomingProfile = {
  created: boolean;
  vision: string;
  values: string[];
  qualities: string[];
  boundaries: string;
  oldVersion: string;
  recognition: string;
  dailyPrinciple: string;
};

export const defaultBecomingProfile: BecomingProfile = {
  created: false,
  vision: "",
  values: [],
  qualities: [],
  boundaries: "",
  oldVersion: "",
  recognition: "",
  dailyPrinciple: "",
};

export const becomingQuestions = [
  {
    key: "vision",
    question:
      "Wenn Menschen in fünf Jahren über dich sprechen – was sollen sie über dich sagen?",
  },
  {
    key: "values",
    question:
      "Wofür möchtest du stehen, selbst wenn niemand zusieht?",
  },
  {
    key: "qualities",
    question:
      "Welche Eigenschaften möchtest du jeden Tag verkörpern?",
  },
  {
    key: "oldVersion",
    question:
      "Welche Version von dir möchtest du bewusst hinter dir lassen?",
  },
  {
    key: "boundaries",
    question:
      "Welche Grenze hält dein zukünftiges Ich klarer als du heute?",
  },
  {
    key: "recognition",
    question:
      "Wenn dein zukünftiges Ich heute neben dir sitzen würde – woran würdest du erkennen, dass es wirklich du bist?",
  },
] as const;
export type BecomingMemory = {
  futureBeliefs: string[];
  oldBeliefs: string[];
  growthMoments: string[];
};

export const defaultBecomingMemory: BecomingMemory = {
  futureBeliefs: [],
  oldBeliefs: [],
  growthMoments: [],
};

export function updateBecomingMemory(
  memory: BecomingMemory,
  userMessage: string
): BecomingMemory {
  const updated =
    typeof structuredClone === "function"
      ? structuredClone(memory)
      : JSON.parse(JSON.stringify(memory));

  const text = userMessage.trim();
  const lower = text.toLowerCase();

  if (!text) return updated;

  if (
    lower.includes("ich möchte") ||
    lower.includes("ich will") ||
    lower.includes("ich wünsche")
  ) {
    addUnique(updated.futureBeliefs, text);
  }

  if (
    lower.includes("angst") ||
    lower.includes("ich kann nicht") ||
    lower.includes("ich schaffe") ||
    lower.includes("ich bin verloren")
  ) {
    addUnique(updated.oldBeliefs, text);
  }

  if (
    lower.includes("trotzdem") ||
    lower.includes("ich habe mich getraut") ||
    lower.includes("ich bin geblieben") ||
    lower.includes("ich habe nicht abgesagt") ||
    lower.includes("ich habe nein gesagt")
  ) {
    addUnique(updated.growthMoments, text);
  }

  return updated;
}

function addUnique(list: string[], value: string) {
  if (!list.includes(value)) list.push(value);
}