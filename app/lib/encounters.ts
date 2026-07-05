export const ENCOUNTER_ACCESS_CODE = "LUXURY49";

export type EncounterRoom =
  | "reflection"
  | "origins"
  | "becoming"
  | "journal"
  | "ritual"
  | "treatment";

export type Encounter = {
  day: number;
  week: number;
  weekTitle: string;
  title: string;
  subtitle: string;
  type: EncounterRoom;
  impulse: string;
  button: string;
};

export const encounters: Encounter[] = [
  {
    day: 1,
    week: 1,
    weekTitle: "Der Anfang",
    title: "Der Gedanke der Woche",
    subtitle: "Begegnung I",
    type: "journal",
    impulse:
      "Nicht jeder Anfang fühlt sich wie ein Anfang an. Manchmal beginnt Veränderung in dem Moment, in dem du bemerkst, dass du dir selbst wieder näherkommen möchtest.",
    button: "Ich beginne",
  },
  {
    day: 2,
    week: 1,
    weekTitle: "Der Anfang",
    title: "Was brauche ich wirklich?",
    subtitle: "Begegnung II",
    type: "reflection",
    impulse:
      "Heute geht es nicht darum, sofort eine Lösung zu finden. Heute darfst du ehrlich hinschauen: Was brauchst du gerade wirklich?",
    button: "In Reflection öffnen",
  },
  {
    day: 3,
    week: 1,
    weekTitle: "Der Anfang",
    title: "Ein Moment im Alltag",
    subtitle: "Begegnung III",
    type: "ritual",
    impulse:
      "Trinke heute etwas bewusst. Kaffee, Tee oder Wasser. Nicht nebenbei. Nur für einen Moment. Frage dich dabei: Bin ich gerade bei mir?",
    button: "Ich nehme es mit",
  },
  {
    day: 4,
    week: 1,
    weekTitle: "Der Anfang",
    title: "Woher kenne ich das?",
    subtitle: "Begegnung IV",
    type: "origins",
    impulse:
      "Manche Gedanken gehören nicht nur zum heutigen Tag. Manche begleiten dich schon länger. Heute darfst du behutsam fragen: Woher kenne ich dieses Gefühl?",
    button: "In Origins öffnen",
  },
];