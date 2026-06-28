import Groq from "groq-sdk";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { messages, model, max_tokens } = req.body;

  const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

  try {
    const completion = await groq.chat.completions.create({
      messages,
      model: model || "llama-3.1-8b-instant",
      max_tokens: max_tokens || 1024,
    });
    return res.status(200).json(completion);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
