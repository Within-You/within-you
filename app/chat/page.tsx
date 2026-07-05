"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type Resident = "Solis" | "Elara" | "Noéa" | "Veyra";

type Message = {
  role: "user" | "assistant";
  content: string;
  resident?: Resident;
  image?: string | null;
  createdAt: string;
};

const residentMap: Record<string, Resident> = {
  solis: "Solis",
  elara: "Elara",
  noea: "Noéa",
  veyra: "Veyra",
};

const colors = {
  background: "#EEF3EC",
  paper: "#FCFBF7",
  journal: "#F8FAF6",
  sage: "#D7E0D4",
  sageDark: "#73816F",
  text: "#3F413D",
  secondary: "#616A63",
}

export default function ReflectionPage() {
  const [name, setName] = useState("");
  const [resident, setResident] = useState<Resident>("Elara");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [speakingIndex, setSpeakingIndex] = useState<number | null>(null);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    setName(localStorage.getItem("withinYouName") || localStorage.getItem("userName") || "");

    const savedSignature = localStorage.getItem("withinYouSignature");
    if (savedSignature) {
      try {
        const parsed = JSON.parse(savedSignature);
        setResident(residentMap[parsed.resident] || "Elara");
      } catch {
        setResident("Elara");
      }
    }

    const savedMessages = localStorage.getItem("withinYouReflectionMessages");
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
    localStorage.setItem("withinYouReflectionMessages", JSON.stringify(next));
  }

  function startVoiceInput() {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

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
    utterance.rate = 0.78;
    utterance.pitch = 1.08;
    utterance.volume = 0.85;

    utterance.onend = () => setSpeakingIndex(null);
    utterance.onerror = () => setSpeakingIndex(null);

    setSpeakingIndex(index);
    window.speechSynthesis.speak(utterance);
  }

  async function sendMessage() {
    if ((!input.trim() && !image) || loading) return;

    const userMessage: Message = {
      role: "user",
      content: input.trim(),
      image,
      createdAt: new Date().toISOString(),
    };

    const nextMessages = [...messages, userMessage];

    saveMessages(nextMessages);
    setInput("");
    setImage(null);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userName: name,
          personalityType: resident,
          mode: "reflection",
          constitution: true,
          messages: nextMessages,
          image,
        }),
      });

      const data = await response.json();

      const assistantMessage: Message = {
        role: "assistant",
        content:
          data?.message?.content ||
          data?.message ||
          "Ich bin da. Lass uns diesen Gedanken behutsam aufnehmen.",
        resident: data?.detectedEnergy || data?.message?.detectedEnergy || resident,
        createdAt: new Date().toISOString(),
      };

      saveMessages([...nextMessages, assistantMessage]);
    } catch {
      saveMessages([
        ...nextMessages,
        {
          role: "assistant",
          content: "Gerade konnte keine Antwort entstehen. Dein Gedanke ist trotzdem angekommen.",
          resident,
          createdAt: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleImageUpload(file?: File) {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setImage(String(reader.result));
    };
    reader.readAsDataURL(file);
  }

  return (
    <main className="min-h-screen bg-[#F6F5F2] px-3 py-4 text-[#3F3A36] md:px-6 md:py-8">
      <Link
        href="/dashboard"
        className="fixed right-5 top-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[#E7E2DB] bg-[#FCFBF8] font-serif text-base shadow-[0_12px_35px_rgba(80,60,40,0.08)] md:h-14 md:w-14 md:text-lg"
      >
        WY
      </Link>

      <section className="mx-auto flex min-h-[94vh] max-w-5xl flex-col overflow-hidden border border-[#E7E2DB] bg-[#FCFBF8] shadow-[0_22px_70px_rgba(80,60,40,0.06)]">
        <header className="border-b border-[#E7E2DB] bg-[#FCFBF8] px-6 py-12 md:px-14 md:py-16">
          <Link href="/dashboard" className="text-[10px] uppercase tracking-[0.42em] text-[#A8B3A7]">
            ← Dashboard
          </Link>

          <p className="mt-12 text-[11px] uppercase tracking-[0.6em] text-[#A8B3A7]">
            Within You · Reflection
          </p>

          <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-tight tracking-[-0.06em] md:text-7xl">
            Was möchte heute
            <br />
            gesehen werden?
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#7E7770] md:text-lg">
            Schreibe. Sprich. Oder zeige, was gerade Raum braucht.
          </p>
        </header>

        <div className="flex-1 overflow-y-auto bg-[#F6F5F2] px-4 py-10 md:px-12">
          {messages.length === 0 && (
            <div className="mx-auto max-w-2xl border border-[#E7E2DB] bg-[#FCFBF8] px-8 py-12 text-center">
              <p className="font-serif text-4xl leading-tight tracking-[-0.05em]">
                Ein Satz reicht.
                <br />
                Ein Gefühl reicht.
              </p>
              <p className="mx-auto mt-7 max-w-md text-sm leading-7 text-[#7E7770]">
                Reflection beginnt dort, wo du etwas nicht mehr allein in dir tragen möchtest.
              </p>
            </div>
          )}

          <div className="space-y-14">
            {messages.map((message, index) => (
              <article key={index} className="mx-auto max-w-3xl">
                {message.role === "user" ? (
                  <div className="ml-auto max-w-[72%] bg-[#F1EAE0] px-7 py-6 text-[#3F3A36]">
                    <p className="mb-4 text-[10px] uppercase tracking-[0.45em] text-[#9A9188]">
                      Du
                    </p>

                    {message.image && (
                      <img
                        src={message.image}
                        alt="Hochgeladenes Bild"
                        className="mb-5 max-h-[420px] w-full object-contain"
                      />
                    )}

                    <p className="whitespace-pre-wrap leading-8">{message.content}</p>
                  </div>
                ) : (
                  <div className="border border-[#E7E2DB] bg-[#FCFBF8] px-8 py-9 shadow-[0_18px_45px_rgba(80,60,40,0.04)] md:px-12 md:py-12">
                    <div className="mb-8 flex items-center justify-between gap-6">
                      <p className="text-[10px] uppercase tracking-[0.45em] text-[#A8B3A7]">
                        {(message.resident || resident)} begegnet deinem Gedanken
                      </p>

                      <button
                        onClick={() => speak(message.content, index)}
                        className="flex h-9 w-14 items-center justify-center gap-[3px] rounded-full border border-[#D7DFD3] bg-[#F6F5F2]"
                        aria-label="Antwort anhören"
                      >
                        {[1, 2, 3, 4].map((bar) => (
                          <span
                            key={bar}
                            className={`w-[2px] rounded-full bg-[#A8B3A7] ${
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

                    <p className="whitespace-pre-wrap text-[1.05rem] leading-9 text-[#4F4A45]">
                      {message.content}
                    </p>
                  </div>
                )}
              </article>
            ))}
          </div>

          {loading && (
            <div className="mx-auto mt-12 max-w-3xl border border-[#E7E2DB] bg-[#FCFBF8] px-8 py-8 text-[#A8B3A7]">
              Reflection nimmt deinen Gedanken auf …
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {listening && (
          <div className="border-t border-[#E7E2DB] bg-[#D7DFD3]/35 px-6 py-3 text-center text-[11px] uppercase tracking-[0.35em] text-[#63725D]">
            Reflection hört zu · Tippe erneut auf die Linien, um zu stoppen
          </div>
        )}

        {image && (
          <div className="border-t border-[#E7E2DB] bg-[#FCFBF8] px-6 py-4">
            <div className="mx-auto flex max-w-4xl items-center gap-4">
              <img src={image} alt="Vorschau" className="h-20 w-20 object-cover" />
              <p className="text-sm text-[#7E7770]">Bild wurde hinzugefügt.</p>
              <button onClick={() => setImage(null)} className="ml-auto text-xs uppercase tracking-[0.25em] text-[#A8B3A7]">
                Entfernen
              </button>
            </div>
          </div>
        )}

        <footer className="border-t border-[#E7E2DB] bg-[#D7DFD3]/35 px-3 py-4 md:px-8 md:py-5">
          <div className="flex items-end gap-3 rounded-[2rem] border border-[#E7E2DB] bg-[#FCFBF8] p-2">
            <button
              onClick={listening ? stopVoiceInput : startVoiceInput}
              type="button"
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D7DFD3] ${
                listening ? "bg-[#D7DFD3]" : "bg-[#F6F5F2]"
              }`}
            >
              <span className="flex h-6 w-7 items-center justify-center gap-[3px]">
                {[1, 2, 3, 4, 5].map((bar) => (
                  <span
                    key={bar}
                    className={`w-[2px] rounded-full bg-[#63725D] ${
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

            <label className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D7DFD3] bg-[#F6F5F2] text-xl text-[#63725D]">
              +
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(event) => handleImageUpload(event.target.files?.[0])}
              />
            </label>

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
              placeholder="Schreibe oder sprich, was heute Raum braucht."
              className="max-h-[260px] min-h-[52px] flex-1 resize-none overflow-hidden bg-transparent px-4 py-3 text-base leading-7 text-[#3F3A36] outline-none placeholder:text-[#9A9188]"
            />

            <button
              onClick={sendMessage}
              disabled={loading}
              className="shrink-0 rounded-full border border-[#D7DFD3] bg-[#F6F5F2] px-5 py-3 text-[10px] uppercase tracking-[0.24em] text-[#3F3A36] disabled:opacity-40 md:px-6 md:text-[11px]"
            >
              Senden
            </button>
          </div>
        </footer>
      </section>
    </main>
  );
}