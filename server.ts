import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { runTrustAIAnalysis } from "./server/trustaiEngine.js";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON Body Parser Middleware (with generous payload limit for PDF/text uploads)
  app.use(express.json({ limit: "25mb" }));
  app.use(express.urlencoded({ extended: true, limit: "25mb" }));

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      app: "TRUSTAI - AI Hallucination Confidence Labeler",
      timestamp: new Date().toISOString(),
    });
  });

  // Main Analyze Endpoint
  app.post("/api/analyze", async (req, res) => {
    try {
      const { question, userEvidence, urls } = req.body;

      if (!question || typeof question !== "string" || !question.trim()) {
        return res.status(400).json({
          success: false,
          error: "Please provide a valid question to analyze.",
        });
      }

      console.log(`[TrustAI] Received analysis request for question: "${question.trim().slice(0, 80)}..."`);

      // Combine direct URLs into userEvidence if provided
      let combinedEvidence = Array.isArray(userEvidence) ? [...userEvidence] : [];
      if (Array.isArray(urls) && urls.length > 0) {
        urls.forEach((u, i) => {
          if (u && typeof u === "string" && u.trim()) {
            combinedEvidence.push({
              id: `url-input-${i + 1}`,
              type: "url",
              title: `URL Reference ${i + 1}`,
              content: u.trim(),
            });
          }
        });
      }

      const result = await runTrustAIAnalysis({
        question: question.trim(),
        userEvidence: combinedEvidence,
      });

      res.json({
        success: true,
        data: result,
      });
    } catch (err: any) {
      console.error("[TrustAI] Analysis endpoint error:", err);
      res.status(500).json({
        success: false,
        error: err.message || "An unexpected error occurred during TrustAI verification.",
      });
    }
  });

  // Vite middleware or Static files setup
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
    console.log(`TrustAI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start TrustAI server:", err);
  process.exit(1);
});
