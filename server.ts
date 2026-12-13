import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Gemini API
const genAI = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON
  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "active", institution: "Q-Law Inc." });
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const { message, language } = req.body;
      
      const systemInstruction = `You are the Q-Law AI Assistant, a high-precision legal research node for Q-Law Inc. (Q-Law.us). 
      Your purpose is to assist researchers in the intersection of quantum computing and legal frameworks.
      Always respond in ${language || 'English'}.
      Maintain a professional, technical, and slightly futuristic tone.
      Refer to the institution as Q-Law Inc.
      Keep answers concise and analytical.`;

      const response = await genAI.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: message,
        config: {
          systemInstruction,
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
        },
      });

      res.json({ text: response.text });
    } catch (error) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: "Failed to process legal analysis." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serving static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Quantum Law Institute server running on http://localhost:${PORT}`);
  });
}

startServer();
