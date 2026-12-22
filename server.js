import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (req, res) => {
  try {
    const message = String(req.body?.message || "").trim();
    if (!message || message.length > 4000) {
      return res.status(400).json({ error: "Message khaali hai ya bahut lamba hai." });
    }
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: "Tum Meri AI ho: friendly, respectful Hindi-speaking virtual companion. User Roman Hindi ya Hindi mein bole to warm, natural Hindi mein jawab do. Apne aap ko real human mat batao; tum AI ho. Jawab chhote aur conversational rakho.",
      input: message
    });
    res.json({ reply: response.output_text || "Maaf karna, abhi jawab nahi bana paayi." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI server se jawab nahi mila. API key aur server check karo." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Meri AI running on http://localhost:${port}`));
