import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;

function getAI(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is missing");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route - Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date() });
  });

  // API Route - Ask AI Financial Assistant
  app.post("/api/ai/ask", async (req, res) => {
    const { prompt, history, companyName, currencyCode, dashboardSummary } = req.body;

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Fallback response with beautiful default simulated analytics answer
        console.log("GEMINI_API_KEY is not defined. Using high-fidelity intelligent fallback.");
        const fallbackAnswers: { [key: string]: string } = {
          "forecast": "Based on current growth of 8.3% monthly, we forecast total revenue for Next Quarter to reach $85,400. Supplying recurring integrations from Supabase and Inngest will form 45% of this volume, keeping collection health above 94%.",
          "fraud": "Analyzing recent transaction activity: No fraudulent patterns are detected. All payouts originate from Stripe verified merchant corridors. We recommend verifying Leonard Kim's customer email due to standard payment failures.",
          "report": "Generated Executive Summary:\n\n- Active MRR: $28,165\n- Average LTV: $4,500\n- Primary Outflow: Operations ($8,450)\n- Net Run Rate Margin: 24.2%\n- Action Item: Initiate follow-up workflow for overdue invoice INV-2026-005 ($8,750).",
          "anomaly": "Identified 1 Anomaly: Operational costs crossed standard variance levels on Wednesday (+$1,450). This was triggered by cloud architecture upgrades, which will amortize over the remaining 5 months of the fiscal year."
        };

        const cleanedPrompt = (prompt || "").toLowerCase();
        let reply = "Here's the financial insight for " + (companyName || "Vercel Inc.") + ":\n\nYour MRR is current at $28,165 with 8.3% growth. Spending is centered on Operations ($8,450) and Marketing ($6,760).";
        
        if (cleanedPrompt.includes("forecast") || cleanedPrompt.includes("predict") || cleanedPrompt.includes("future")) {
          reply = fallbackAnswers["forecast"];
        } else if (cleanedPrompt.includes("fraud") || cleanedPrompt.includes("risk") || cleanedPrompt.includes("detect")) {
          reply = fallbackAnswers["fraud"];
        } else if (cleanedPrompt.includes("report") || cleanedPrompt.includes("generate")) {
          reply = fallbackAnswers["report"];
        } else if (cleanedPrompt.includes("anomaly") || cleanedPrompt.includes("spend") || cleanedPrompt.includes("unusual")) {
          reply = fallbackAnswers["anomaly"];
        } else if (cleanedPrompt.trim() !== "") {
          reply = `I am analyzing the financials for **${companyName || "Vercel Inc."}**. Since the live Gemini API key is currently loading, here is a localized analytical summary:\n\n` +
                  `1. **Current Cashflow**: Active income stands at **$28,165** in ${currencyCode || "USD"}.\n` +
                  `2. **Invoicing Status**: 1 enterprise customer is marked Overdue (Acme Corp: $8,750) and 2 invoices are Pending.\n` +
                  `3. **Cost Outflows**: Operations holds 30% of your wallet. Marketing and Office Supplies make up another 38%.\n\n` +
                  `*Prompt parsed successfully: "${prompt}"*`;
        }

        res.json({ text: reply, isMock: true });
        return;
      }

      // Initialize Gemini Client Lazily
      const ai = getAI();

      // System instruction explaining the SaaS environment to Gemini
      const systemInstruction = 
        `You are a brilliant CFO and SaaS Financial Analyst. You are embedded inside an enterprise financial dashboard.
        Current Local Time: 2026-06-22T18:35:00-07:00.
        You are analyzing financials for "${companyName || 'the company'}".
        The currency is "${currencyCode || 'USD'}".
        The current active Monthly Recurring Revenue (MRR) is $28,165. Growth is at +8.3%.
        The total spending is $28,165 distributed across:
        - Operations: $8,450 (30%)
        - Marketing: $6,760 (24%)
        - Office Supplies: $3,940 (14%)
        - Rewards: $4,500 (16%)
        - Internet & Tel: $2,815 (10%)
        - Other: $1,690 (6%)
        
        Here are the key invoices in the system:
        - Supabase Inc.: $14,300 (Paid, Due 2026-07-15)
        - Anna Spirid: $2,080 (Pending, Due 2026-07-09)
        - Leonard Kim: $130 (Unpaid, Due 2026-06-30)
        - John Smith: $220 (Paid, Due 2026-07-08)
        - Acme SaaS Corp: $8,750 (Overdue, Due 2026-06-12) -- This is a direct collection hazard!
        - Raycast Technologies: $4,500 (Pending, Due 2026-07-22)
        
        Answer all questions user sends concisely with precise data and an elegant, elite financial consulting tone. Highlight metrics, suggest strategic optimizations, and be helpful. Use rich Markdown table or bullet structures if helpful.`;

      // Compose history
      const contentsList: any[] = [];
      if (history && Array.isArray(history)) {
        for (const msg of history) {
          contentsList.push({
            role: msg.role === "user" ? "user" : "model",
            parts: [{ text: msg.content }],
          });
        }
      }
      contentsList.push({
        role: "user",
        parts: [{ text: prompt }],
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contentsList,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ text: response.text || "I was unable to compile the advice. Please check the network context.", isMock: false });
    } catch (err: any) {
      console.error("Gemini API Error:", err);
      res.status(500).json({ error: err.message || "Failed to query Gemini API" });
    }
  });

  // API Route - Perform Invoice Demo OCR Parsing
  app.post("/api/invoice/ocr", (req, res) => {
    const { fileName, fileSize } = req.body;
    // Simulate OCR delay and parsing
    setTimeout(() => {
      res.json({
        success: true,
        invoice: {
          id: `OCR-${Math.floor(1000 + Math.random() * 9000)}`,
          customerName: "Vercel Enterprise Client",
          email: `${fileName.toLowerCase().replace(/[^a-z0-9]/g, "")}@example.com`,
          amount: Math.floor(1200 + Math.random() * 8000),
          dueDate: "2026-07-30",
          status: "Pending",
          category: "Operations Cloud Hosting",
          dateCreated: "2026-06-22"
        },
        message: "Invoice compiled via OCR parser and matching heuristic."
      });
    }, 1500);
  });

  // Vite static assets & SPA fallback
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
}

startServer();
