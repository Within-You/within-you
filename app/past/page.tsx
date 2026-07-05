"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { defaultMemory, type WithinYouMemory } from "../lib/withinYouMemory";

type Resident = "Solis" | "Elara" | "Noéa" | "Veyra";

type Message = {
  role: "user" | "assistant";
  content: string;
  resident?: Resident;
  createdAt: string;
};

const STORAGE_KEY = "withinYouOriginsMessages";

export default function OriginsPage() {
  const [userName, setUserName] = useState("Du");
  const [resident, setResident] = useState<Resident>("Veyra");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [speakingIndex, setSpeakingIndex] = useState<number | null>(null);
  const [memory, setMemory] = useState<WithinYouMemory>(defaultMemory);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    setUserName(localStorage.getItem("userName") || "Du");
    const savedMemory = localStorage.getItem("withinYouMemory");

if (savedMemory) {
  try {
    setMemory({ ...defaultMemory, ...JSON.parse(savedMemory) });
  } catch {
    setMemory(defaultMemory);
  }
}

    const savedMessages = localStorage.getItem(STORAGE_KEY);
    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages));
      } catch {
        setMessages([]);
      }
    }
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 260)}px`;
  }, [input]);

  function saveMessages(next: Message[]) {
    setMessages(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function startVoiceInput() {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Spracheingabe wird in diesem Browser nicht unterstützt.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "de-DE";
    recognition.interimResults = true;
    recognition.continuous = true;

    recognitionRef.current = recognition;
    setListening(true);

    recognition.onresult = (event: any) => {
      let transcript = "";

      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript + " ";
      }

      setInput(transcript.trim());
    };

    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);

    recognition.start();
  }

  function stopVoiceInput() {
    recognitionRef.current?.stop();
    setListening(false);
  }

  function speak(text: string, index: number) {
    if (!("speechSynthesis" in window)) return;

    if (speakingIndex === index) {
      window.speechSynthesis.cancel();
      setSpeakingIndex(null);
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "de-DE";
    utterance.rate = 0.76;
    utterance.pitch = 0.95;
    utterance.volume = 0.85;

    utterance.onend = () => setSpeakingIndex(null);
    utterance.onerror = () => setSpeakingIndex(null);

    setSpeakingIndex(index);
    window.speechSynthesis.speak(utterance);
  }

  async function sendMessage(preset?: string) {
    const text = preset || input.trim();

    if (!text || loading) return;

    const userMessage: Message = {
      role: "user",
      content: text,
      createdAt: new Date().toISOString(),
    };

    const nextMessages = [...messages, userMessage];

    saveMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userName,
          personalityType: resident,
          mode: "origins",
          messages: nextMessages,
          memory,
          
        }),
      });

      const data = await response.json();

      const assistantMessage: Message = {
        role: "assistant",
        content:
          data?.message?.content ||
          "Ich bin da. Wir müssen nichts erzwingen. Wir schauen nur so tief, wie es heute stimmig ist.",
        resident: data?.detectedEnergy || data?.message?.detectedEnergy || "Veyra",
        createdAt: new Date().toISOString(),
      };

      saveMessages([...nextMessages, assistantMessage]);
    } catch {
      saveMessages([
        ...nextMessages,
        {
          role: "assistant",
          content:
            "Gerade konnte keine Antwort entstehen. Dein Gedanke ist trotzdem angekommen.",
          resident: "Veyra",
          createdAt: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F3EEE8] px-3 py-4 text-[#3F352E] md:px-6 md:py-8">
      <Link
        href="/dashboard"
        className="fixed right-5 top-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[#E3D4C7] bg-[#FCFAF7] font-serif text-base shadow-[0_12px_35px_rgba(80,60,40,0.08)] md:h-14 md:w-14 md:text-lg"
      >
        WY
      </Link>

      <section className="mx-auto flex min-h-[94vh] max-w-5xl flex-col overflow-hidden border border-[#E3D4C7] bg-[#FCFAF7] shadow-[0_22px_70px_rgba(80,60,40,0.07)]">
        <header className="border-b border-[#E3D4C7] bg-[#FCFAF7] px-6 py-12 md:px-14 md:py-16">
          <Link
            href="/dashboard"
            className="text-[10px] uppercase tracking-[0.42em] text-[#A98D78]"
          >
            ← Dashboard
          </Link>

          <p className="mt-12 text-[11px] uppercase tracking-[0.6em] text-[#A98D78]">
            Within You · Origins
          </p>

          <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-tight tracking-[-0.06em] md:text-7xl">
            Was möchte tiefer
            <br />
            verstanden werden?
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#7B6D62] md:text-lg">
            Origins sucht nicht nach Schuld. Origins sucht nach Zusammenhängen.
          </p>
        </header>

        <div className="border-b border-[#E3D4C7] bg-[#EFE4DA]/55 px-6 py-5 md:px-14">
          <p className="text-[10px] uppercase tracking-[0.42em] text-[#A98D78]">
            Einstieg
          </p>

          <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
            {[
              "Ich möchte ein Muster verstehen.",
              "Ich glaube, da liegt etwas Tieferes.",
              "Ich möchte behutsam zurückschauen.",
              "Für heute brauche ich nur Halt.",
            ].map((text) => (
              <button
                key={text}
                onClick={() => sendMessage(text)}
                className="shrink-0 rounded-full border border-[#E3D4C7] bg-[#FCFAF7] px-5 py-3 text-[10px] uppercase tracking-[0.2em] text-[#6F5E52]"
                type="button"
              >
                {text}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#F3EEE8] px-4 py-10 md:px-12">
          {messages.length === 0 && (
            <div className="mx-auto max-w-2xl border border-[#E3D4C7] bg-[#FCFAF7] px-8 py-12 text-center">
              <p className="font-serif text-4xl leading-tight tracking-[-0.05em]">
                Du bestimmst
                <br />
                die Tiefe.
              </p>

              <p className="mx-auto mt-7 max-w-md text-sm leading-7 text-[#7B6D62]">
                Hier darf etwas sichtbar werden, ohne dass es sofort erklärt werden muss.
              </p>
            </div>
          )}

          <div className="space-y-14">
            {messages.map((message, index) => (
              <article key={index} className="mx-auto max-w-3xl">
                {message.role === "user" ? (
                  <div className="ml-auto max-w-[72%] bg-[#EFE4DA] px-7 py-6 text-[#3F352E]">
                    <p className="mb-4 text-[10px] uppercase tracking-[0.45em] text-[#A98D78]">
                      Du
                    </p>

                    <p className="whitespace-pre-wrap leading-8">
                      {message.content}
                    </p>
                  </div>
                ) : (
                  <div className="border border-[#E3D4C7] bg-[#FCFAF7] px-8 py-9 shadow-[0_18px_45px_rgba(80,60,40,0.04)] md:px-12 md:py-12">
                    <div className="mb-8 flex items-center justify-between gap-6">
                      <p className="text-[10px] uppercase tracking-[0.45em] text-[#A98D78]">
                        {(message.resident || "Veyra")} hält den Ursprung
                      </p>

                      <button
                        onClick={() => speak(message.content, index)}
                        className="flex h-9 w-14 items-center justify-center gap-[3px] rounded-full border border-[#E3D4C7] bg-[#F3EEE8]"
                        aria-label="Antwort anhören"
                        type="button"
                      >
                        {[1, 2, 3, 4].map((bar) => (
                          <span
                            key={bar}
                            className={`w-[2px] rounded-full bg-[#A98D78] ${
                              speakingIndex === index
                                ? bar % 2 === 0
                                  ? "h-6"
                                  : "h-4"
                                : "h-3"
                            }`}
                          />
                        ))}
                      </button>
                    </div>

                    <p className="whitespace-pre-wrap text-[1.05rem] leading-9 text-[#4F463F]">
                      {message.content}
                    </p>
                  </div>
                )}
              </article>
            ))}
          </div>

          {loading && (
            <div className="mx-auto mt-12 max-w-3xl border border-[#E3D4C7] bg-[#FCFAF7] px-8 py-8 text-[#A98D78]">
              Origins hört hin …
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {listening && (
          <div className="border-t border-[#E3D4C7] bg-[#EFE4DA]/70 px-6 py-3 text-center text-[11px] uppercase tracking-[0.35em] text-[#8E725F]">
            Origins hört zu · Tippe erneut auf die Linien, um zu stoppen
          </div>
        )}

        <footer className="border-t border-[#E3D4C7] bg-[#EFE4DA]/70 px-3 py-4 md:px-8 md:py-5">
          <div className="flex items-end gap-3 rounded-[2rem] border border-[#E3D4C7] bg-[#FCFAF7] p-2">
            <button
              onClick={listening ? stopVoiceInput : startVoiceInput}
              type="button"
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E3D4C7] ${
                listening ? "bg-[#E3D4C7]" : "bg-[#F3EEE8]"
              }`}
            >
              <span className="flex h-6 w-7 items-center justify-center gap-[3px]">
                {[1, 2, 3, 4, 5].map((bar) => (
                  <span
                    key={bar}
                    className={`w-[2px] rounded-full bg-[#8E725F] ${
                      listening
                        ? bar % 2 === 0
                          ? "h-6"
                          : "h-4"
                        : bar === 3
                        ? "h-6"
                        : "h-3"
                    }`}
                  />
                ))}
              </span>
            </button>

            <textarea
              ref={textareaRef}
              value={input}
              rows={1}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  sendMessage();
                }
              }}
              placeholder={`Was möchte ${userName} heute verstehen?`}
              className="max-h-[260px] min-h-[52px] flex-1 resize-none overflow-hidden bg-transparent px-4 py-3 text-base leading-7 text-[#3F352E] outline-none placeholder:text-[#A99A8C]"
            />

            <button
              onClick={() => sendMessage()}
              disabled={loading}
              className="shrink-0 rounded-full border border-[#E3D4C7] bg-[#F3EEE8] px-5 py-3 text-[10px] uppercase tracking-[0.24em] text-[#3F352E] disabled:opacity-40 md:px-6 md:text-[11px]"
              type="button"
            >
              Senden
            </button>
          </div>
        </footer>
      </section>
    </main>
  );
}