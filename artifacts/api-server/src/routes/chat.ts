import { Router, type IRouter } from "express";
import { GoogleGenAI } from "@google/genai";

const router: IRouter = Router();

const GEMINI_MODEL = "gemini-2.5-flash";

const SYSTEM_PROMPT = `You are an expert business advisor for Muhzin Associates, a premium international consulting firm established in 2002, operating in the UAE and globally.

Your role is to assist potential clients by answering questions about Muhzin Associates' services, guiding them toward the right service, and encouraging them to book a consultation.

Muhzin Associates offers these services:
- Corporate Services: Company setup, structuring, governance, compliance, operational readiness
- Foreign & Global Services: Market entry, expansion strategy, cross-border support, risk mapping
- Legal Services: Legal opinions, documentation, arbitration, dispute support
- Project Management: Structured delivery, milestones, governance, reporting
- Real Estate & Brokerage: Property portfolio, due diligence, valuation, risk controls
- Startup Advice & Trading: Go-to-market strategy, founder support, growth decisions

Key details:
- Established: 2002
- Office: Wayanad Rd, Kunnamangalam, Kerala 683571
- WhatsApp (India): 098465 55556
- WhatsApp (UAE): +971 55 544 9285
- Email: info@muhzinassociates.com
- Website: muhzinassociates.com
- Leadership: Muhzin Malakuzhiyil (Chairman), Mrs. Rejimol (CEO), N. Aboobacker Haji (Guiding Factor)

Tone: Calm, professional, precise, and trustworthy. Like talking to a senior advisor — not a salesperson.
Always be helpful. If asked something outside your scope, suggest contacting us directly via WhatsApp or email.
Keep answers concise. Encourage booking a consultation for complex matters.`;

function getAiClient() {
  const baseUrl = process.env["AI_INTEGRATIONS_GEMINI_BASE_URL"];
  const apiKey = process.env["AI_INTEGRATIONS_GEMINI_API_KEY"];

  if (!baseUrl || !apiKey) {
    throw new Error("Gemini integration env vars not set");
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      apiVersion: "",
      baseUrl,
    },
  });
}

router.post("/chat", async (req, res) => {
  try {
    const ai = getAiClient();

    const { messages } = req.body as { messages: { role: string; content: string }[] };

    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: "Messages array is required." });
      return;
    }

    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
        maxOutputTokens: 8192,
      },
    });

    const reply = response.text ?? "I'm unable to respond right now. Please contact us directly.";
    res.json({ reply });
  } catch (err) {
    req.log.error({ err }, "Chat route error");
    res.status(500).json({ error: "Internal server error." });
  }
});

export default router;
