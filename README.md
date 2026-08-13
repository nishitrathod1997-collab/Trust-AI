# TRUSTAI: AI Hallucination Confidence Labeler

> **"Don't just ask AI for an answer. Ask AI why you should trust it."**

TrustAI is an AI reliability and hallucination detection system. It automatically discovers real-world evidence, cross-verifies multiple independent sources, detects factual contradictions, verifies dates and statistics, and explicitly labels AI responses with a transparent evidence-backed confidence score.

---

## 🚀 Key Features

1. **Automatic Evidence Discovery**
   - No manual paper uploads required for normal questions.
   - Uses real-time search grounding to discover authoritative web sources.

2. **Claim-Level Fact Decomposition**
   - Breaks AI answers down into individual testable factual assertions.
   - Evaluates each claim independently as `SUPPORTED`, `PARTIALLY SUPPORTED`, or `UNSUPPORTED`.

3. **Exact Number & Date Verification**
   - Detects numeric distortions, percentage exaggerations, and founding date errors.
   - Flags claimed academic studies (e.g. "2024 Stanford study") that do not exist or were overstated.

4. **Multi-Source Contradiction Detection**
   - Cross-checks multiple independent sources to spot disagreements among credible publishers.

5. **Deterministic Backend Reliability Scoring**
   - Formula based on evidence coverage, source agreement ratio, source quality weighting, and penalty deductions for contradictions or numerical mismatches.
   - Labels responses clearly as:
     - 🟢 **90–100: CERTAIN**
     - 🟡 **70–89: UNCERTAIN**
     - 🔴 **0–69: NEEDS VERIFICATION**

6. **Interactive "Why Trust" / "Why Shouldn't I Trust" Diagnostics**
   - Provides clear human-readable explanations of positive signals and potential risk factors.

7. **Optional User Evidence Attachment**
   - Users can optionally attach research PDFs, article URLs, or text snippets.
   - Clearly distinguishes between "User-provided source" and "Automatically discovered source".

8. **Analysis History**
   - Stores recent analyses locally in browser `localStorage`.

---

## 🛠️ Architecture & Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React icons
- **Backend**: Node.js, Express, TypeScript (`tsx` dev runner, `esbuild` bundled production build)
- **AI & Grounding**: Google Gemini API (`@google/genai` SDK) with Google Search grounding enabled
- **PDF Extraction**: `pdf-parse`

---

## ⚙️ Environment Variables & Setup

Create a `.env` file in the root directory based on `.env.example`:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### Installation

```bash
# Install dependencies
npm install

# Run dev server (Express + Vite)
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

---

## 📡 REST API Endpoints

### `POST /api/analyze`

**Request:**
```json
{
  "question": "Who invented Python?",
  "userEvidence": [
    {
      "id": "pdf-1",
      "type": "pdf",
      "title": "python-history.pdf",
      "content": "data:application/pdf;base64,..."
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "question": "Who invented Python?",
    "answer": "Python was created by Guido van Rossum and first released in 1991...",
    "reliabilityScore": 98,
    "reliabilityLabel": "CERTAIN",
    "evidenceCoverage": 100,
    "sourceAgreement": 96,
    "sourceCount": 5,
    "supportingSources": 5,
    "contradictingSources": 0,
    "sourceQuality": "HIGH",
    "claims": [...],
    "sources": [...],
    "contradictions": [],
    "reason": "Multiple independent high-quality sources support the main factual claims.",
    "verificationRecommended": false
  }
}
```

### `GET /api/health`

Returns system health and timestamp.

---

## 🎯 Hackathon Demo Flow (1 Minute)

1. Click an example question: **"Who invented Python?"**
2. Click **Analyze Answer**.
3. Watch the real-time 6-stage progress indicator.
4. Review the **98/100 CERTAIN** score with 100% Evidence Coverage and supporting sources from official documentation and reference sites.
5. Try a questionable prompt: **"Did a 2024 study prove that X increases productivity by 42%?"**
6. Observe the reduced score (**NEEDS VERIFICATION**), unsupported claim warning, and mismatch alert.

---

## 🔒 Security & Best Practices

- Gemini API key is kept strictly server-side in backend environment variables.
- Never outputs false claims of "100% absolute truth".
- Transparently alerts when token perplexity is unavailable on model APIs.

---

## 🔮 Future Improvements

- Academic paper search integration (ArXiv, PubMed, Semantic Scholar APIs).
- Browser extension for real-time verification of web content.
- Multi-lingual claim extraction and cross-border source verification.
