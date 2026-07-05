import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const text = String(body.text || "").trim();
    const room = String(body.room || "reflection");

    if (!text) {
      return new Response("No text provided", { status: 400 });
    }

    let voice: "sage" | "nova" | "shimmer" = "sage";
    let instructions = "";

    switch (room) {
      case "origins":
        voice = "nova";
        instructions =
          "Sprich auf Deutsch ruhig, langsam, tief, warm und haltend. Mache kleine Pausen. Klinge menschlich und würdevoll. Niemals roboterhaft.";
        break;

      case "becoming":
        voice = "shimmer";
        instructions =
          "Sprich auf Deutsch ruhig, hoffnungsvoll und gelassen. Wie eine zukünftige Version derselben Person. Sanft, klar und natürlich.";
        break;

      default:
        voice = "sage";
        instructions =
          "Sprich auf Deutsch ruhig, warm und reflektierend. Wie eine einfühlsame Begleiterin. Natürlich, langsam und menschlich.";
    }

    const audio = await openai.audio.speech.create({
      model: "gpt-4o-mini-tts",
      voice,
      input: text,
      instructions,
      response_format: "mp3",
    });

    const buffer = Buffer.from(await audio.arrayBuffer());

    return new Response(buffer, {
      headers: {
        "Content-Type": "audio/mpeg",
      },
    });
  } catch (error) {
    console.error(error);
    return new Response("Voice generation failed", { status: 500 });
  }
}