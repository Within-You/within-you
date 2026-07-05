"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  becomingQuestions,
  defaultBecomingProfile,
  defaultBecomingMemory,
  updateBecomingMemory,
  type BecomingProfile,
  type BecomingMemory,
} from "../lib/becomingProfile";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function BecomingPage() {
  const [profile, setProfile] = useState<BecomingProfile>(defaultBecomingProfile);
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [becomingMemory, setBecomingMemory] =
  useState<BecomingMemory>(defaultBecomingMemory);

  useEffect(() => {
    const savedProfile = localStorage.getItem("withinYouBecomingProfile");
    const savedMessages = localStorage.getItem("withinYouBecomingMessages");
const savedMemory = localStorage.getItem("withinYouBecomingMemory");

if (savedMemory) {
  try {
    setBecomingMemory({
      ...defaultBecomingMemory,
      ...JSON.parse(savedMemory),
    });
  } catch {
    setBecomingMemory(defaultBecomingMemory);
  }
}
    if (savedProfile) {
      try {
        setProfile({ ...defaultBecomingProfile, ...JSON.parse(savedProfile) });
      } catch {
        setProfile(defaultBecomingProfile);
      }
    }

    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages));
      } catch {
        setMessages([]);
      }
    }
  }, []);

  const currentQuestion = becomingQuestions[step];

  function saveAnswer() {
    if (!answer.trim()) return;

    const key = currentQuestion.key;
    const nextProfile: BecomingProfile = { ...profile };

    if (key === "values" || key === "qualities") {
      nextProfile[key] = answer
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    } else {
      nextProfile[key] = answer.trim();
    }

    setAnswer("");

    if (step < becomingQuestions.length - 1) {
      setProfile(nextProfile);
      setStep(step + 1);
      return;
    }

    const completedProfile = {
      ...nextProfile,
      created: true,
      dailyPrinciple:
        "Ich handle heute aus der Version von mir, die ich bewusst werden möchte.",
    };

    const intro: Message = {
      role: "assistant",
      content:
        "Ich glaube, ich beginne zu verstehen, wer wir werden möchten.\n\nAb jetzt antworte ich nicht mehr als Beobachter.\n\nIch antworte aus der Perspektive dieser Version von dir.",
    };

    setProfile(completedProfile);
    setMessages([intro]);

    localStorage.setItem(
      "withinYouBecomingProfile",
      JSON.stringify(completedProfile)
    );
    localStorage.setItem("withinYouBecomingMessages", JSON.stringify([intro]));
  }

  async function sendMessage() {
    if (!answer.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: answer.trim(),
    };
    const updatedBecomingMemory = updateBecomingMemory(
  becomingMemory,
  userMessage.content
);

setBecomingMemory(updatedBecomingMemory);
localStorage.setItem(
  "withinYouBecomingMemory",
  JSON.stringify(updatedBecomingMemory)
);

    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    localStorage.setItem("withinYouBecomingMessages", JSON.stringify(nextMessages));
    setAnswer("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mode: "becoming",
          messages: nextMessages,
          becomingProfile: profile,
        }),
      });

      const data = await response.json();

      const assistantMessage: Message = {
        role: "assistant",
        content:
          data?.message?.content ||
          "Wenn ich diese Version von uns bin, würde ich heute mit einem kleinen klaren Schritt beginnen.",
      };

      const finalMessages = [...nextMessages, assistantMessage];

      setMessages(finalMessages);
      localStorage.setItem(
        "withinYouBecomingMessages",
        JSON.stringify(finalMessages)
      );
    } catch {
      const fallback = [
        ...nextMessages,
        {
          role: "assistant" as const,
          content:
            "Gerade konnte keine Antwort entstehen. Aber die Richtung bleibt da.",
        },
      ];

      setMessages(fallback);
      localStorage.setItem("withinYouBecomingMessages", JSON.stringify(fallback));
    }
  }

  if (!profile.created) {
    return (
      <main className="min-h-screen bg-[#FBF7E8] px-6 py-10 text-[#3F3728]">
        <Link
          href="/dashboard"
          className="fixed right-6 top-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#E9DFAF] bg-[#FFFDF4] font-serif text-lg shadow-[0_12px_35px_rgba(80,60,40,0.08)]"
        >
          WY
        </Link>

        <section className="mx-auto flex min-h-[90vh] max-w-4xl flex-col items-center justify-center text-center">
          <p className="text-[11px] uppercase tracking-[0.6em] text-[#B8A75D]">
            Within You · Becoming
          </p>

          <h1 className="mt-10 font-serif text-5xl leading-tight tracking-[-0.06em] md:text-7xl">
            Bevor ich dein
            <br />
            zukünftiges Ich sein kann,
            <br />
            muss ich verstehen,
            <br />
            wer du werden möchtest.
          </h1>

          <div className="mt-16 w-full max-w-2xl border border-[#E9DFAF] bg-[#FFFDF4] px-8 py-10 text-left shadow-[0_20px_60px_rgba(80,60,40,0.06)]">
            <p className="text-[11px] uppercase tracking-[0.4em] text-[#B8A75D]">
              Frage {step + 1} von {becomingQuestions.length}
            </p>

            <h2 className="mt-6 font-serif text-3xl leading-tight tracking-[-0.04em]">
              {currentQuestion.question}
            </h2>

            <textarea
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              placeholder="Schreibe frei. Ein Satz reicht."
              className="mt-8 min-h-[160px] w-full resize-none border border-[#E9DFAF] bg-[#FBF7E8] p-5 leading-8 outline-none placeholder:text-[#A99A66]"
            />

            <button
              onClick={saveAnswer}
              className="mt-8 rounded-full border border-[#D9C96F] bg-[#FFFDF4] px-8 py-3 text-[11px] uppercase tracking-[0.32em]"
            >
              Weiter
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FBF7E8] px-6 py-10 text-[#3F3728]">
      <Link
        href="/dashboard"
        className="fixed right-6 top-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#E9DFAF] bg-[#FFFDF4] font-serif text-lg shadow-[0_12px_35px_rgba(80,60,40,0.08)]"
      >
        WY
      </Link>

      <section className="mx-auto max-w-5xl border border-[#E9DFAF] bg-[#FFFDF4] shadow-[0_22px_70px_rgba(80,60,40,0.06)]">
        <header className="border-b border-[#E9DFAF] px-8 py-12 md:px-14">
          <p className="text-[11px] uppercase tracking-[0.6em] text-[#B8A75D]">
            Within You · Becoming
          </p>

          <h1 className="mt-8 font-serif text-5xl leading-tight tracking-[-0.06em] md:text-7xl">
            Die Version,
            <br />
            die in dir entsteht.
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#7A7048]">
            Solis antwortet aus der Perspektive deines zukünftigen Ichs.
          </p>
        </header>

        <div className="space-y-12 bg-[#FBF7E8] px-6 py-10 md:px-12">
          {messages.map((message, index) => (
            <article
              key={index}
              className={`max-w-3xl ${
                message.role === "user" ? "ml-auto bg-[#F1E8B8]" : "bg-[#FFFDF4]"
              } border border-[#E9DFAF] px-8 py-8 leading-8`}
            >
              <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-[#B8A75D]">
                {message.role === "user" ? "Du" : "Solis"}
              </p>
              <p className="whitespace-pre-wrap">{message.content}</p>
            </article>
          ))}
        </div>

        <footer className="border-t border-[#E9DFAF] bg-[#FBF7E8] px-5 py-5 md:px-10">
          <div className="flex gap-3 rounded-full border border-[#E9DFAF] bg-[#FFFDF4] p-2">
            <input
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") sendMessage();
              }}
              placeholder="Was würde dein zukünftiges Ich dazu sagen?"
              className="min-w-0 flex-1 bg-transparent px-5 py-3 outline-none placeholder:text-[#A99A66]"
            />

            <button
              onClick={sendMessage}
              className="rounded-full border border-[#D9C96F] px-6 py-3 text-[11px] uppercase tracking-[0.28em]"
            >
              Senden
            </button>
          </div>
        </footer>
      </section>
    </main>
  );
}