import { Router, type IRouter } from "express";

const router: IRouter = Router();

const XAI_API_URL = "https://api.x.ai/v1/chat/completions";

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

router.post("/chat", async (req, res) => {
  try {
    const apiKey = process.env["XAI_API_KEY"];
    if (!apiKey) {
      res.status(500).json({ error: "Chat service is not configured." });
      return;
    }

    const { messages } = req.body as { messages: { role: string; content: string }[] };

    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: "Messages array is required." });
      return;
    }

    const response = await fetch(XAI_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-3-fast",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        stream: false,
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      req.log.error({ status: response.status, body: errorText }, "xAI API error");
      res.status(502).json({ error: "Failed to get response from AI service." });
      return;
    }

    const data = await response.json() as {
      choices: { message: { content: string } }[];
    };

    const reply = data.choices?.[0]?.message?.content ?? "I'm unable to respond right now. Please contact us directly.";
    res.json({ reply });
  } catch (err) {
    req.log.error({ err }, "Chat route error");
    res.status(500).json({ error: "Internal server error." });
  }
});

export default router;
