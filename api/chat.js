import Groq from "groq-sdk";

const SYSTEM_MESSAGE = {
  role: "system",
  content: "Answer in two short sentences.",
};

const MAX_MESSAGES = 9;
const MAX_MESSAGE_LENGTH = 4000;

const isValidMessage = (m) =>
  (m?.role === "user" || m?.role === "assistant") &&
  typeof m.content === "string" &&
  m.content.length <= MAX_MESSAGE_LENGTH;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { messages } = req.body;

  if (
    !Array.isArray(messages) ||
    messages.length === 0 ||
    messages.length > MAX_MESSAGES ||
    !messages.every(isValidMessage)
  ) {
    return res.status(400).json({ error: "Invalid messages" });
  }

  const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

  try {
    const completion = await groq.chat.completions.create({
      messages: [
        SYSTEM_MESSAGE,
        ...messages.map(({ role, content }) => ({ role, content })),
      ],
      model: "openai/gpt-oss-20b",
      max_tokens: 1024,
    });
    return res.status(200).json(completion);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
