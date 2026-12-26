# PulseClose AI

**AI-Powered B2B Lead Scoring, Human-in-the-Loop Follow-Ups, and Pipeline Recovery Platform**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=0B1C30)](https://react.dev/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115+-009688?style=flat-square&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=flat-square&logo=python&logoColor=white)](https://www.python.org/)
[![Gemini API](https://img.shields.io/badge/Gemini_API-Structured_JSON-4F46E5?style=flat-square&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](https://opensource.org/licenses/MIT)

PulseClose AI helps B2B revenue teams, SDRs, and account executives cut through noisy inbound pipelines and act on high-intent buyers immediately. It scores every lead on a transparent `0–100` scale, flags stalled deals going cold, drafts channel- and tone-tailored follow-ups for human approval, and converts recurring pipeline objections into ready-to-launch recovery campaigns.

---

## Core Features

- **Explainable Hybrid Lead Scoring (`0–100`):** Evaluates **Profile Fit** (`0–30`), **Behavioral Intent** (`0–45`), and **Urgency & Risk** (`0–25`), assigning **Hot (`80+`)**, **Warm (`50–79`)**, and **Cold (`<50`)** tiers with a 3-bullet **"Why This Score"** breakdown.
- **Human-in-the-Loop Follow-Up Drawer:** Click any lead to review its buying signals, switch between **Email** and **WhatsApp** and across **Professional**, **Friendly**, and **Urgent** tones, edit the message, and click **Approve & Send Follow-Up** before outreach is dispatched.
- **Bulk CSV Parallel Scoring:** Upload a `.csv` file (such as [`sample_leads.csv`](./sample_leads.csv)) to parse leads in the browser and score up to 15 leads concurrently via FastAPI + Gemini.
- **Live Pipeline Analytics:** Real-time KPI strip (**Revenue Protected**, **Avg AI Lead Score**, **At-Risk Pipeline ($)**) paired with Recharts **Lead Distribution by Tier** and **Pipeline Value ($) by Tier** charts.
- **Objection-to-Campaign Engine:** Analyzes live pipeline signals, scoring reasons, and stalled accounts (`3+ days`) to detect the top 3 recurring blockers with revenue at risk, then generates a **LinkedIn Retargeting Ad**, a **Recommended Content Asset**, and a **3-Day Social Recovery Sequence** with one-click copy actions.
- **Workspace Persistence:** Automatically saves leads, follow-up counts, and generated campaigns in `localStorage` with a one-click **Reset Demo Data** control.

---

## Product Preview

### Lead Intelligence Dashboard & Real-Time Scoring
![Lead Intelligence Dashboard](./docsscreenshots/SS%201.png)

### Simulate New Lead Modal
![Simulate New Lead Modal](./docsscreenshots/SS%202.png)

### Human-in-the-Loop Follow-Up Drawer
![AI Follow-Up Drawer](./docsscreenshots/SS%203.png)

### Pipeline Analytics & Tier Distribution
![Pipeline Analytics Dashboard](./docsscreenshots/SS%204.png)

### Objection-to-Campaign Engine
![Objection-to-Campaign Engine](./docsscreenshots/SS%205.png)

### FastAPI OpenAPI Specification
![FastAPI Backend API Docs](./docsscreenshots/SS%206.png)

---

## Architecture Overview

```text
┌─────────────────────────────────────┐         HTTP / JSON          ┌─────────────────────────────────────┐
│        React + Vite Frontend        │ ───────────────────────────► │       Python FastAPI Backend        │
│  Tailwind CSS • Recharts • Drawer   │                              │  Pydantic v2 • Async Thread Pool    │
│  Browser CSV Parser • localStorage  │ ◄─────────────────────────── │  Structured Gemini JSON Generation  │
└─────────────────────────────────────┘     http://localhost:8000    └──────────────────┬──────────────────┘
                                                                                        │
                                                                                        ▼
                                                                     ┌─────────────────────────────────────┐
                                                                     │          Google Gemini API          │
                                                                     │  gemini-3.5-flash → flash-lite      │
                                                                     └─────────────────────────────────────┘
```

- **Frontend (`src/`):** React 18, Vite 6, Tailwind CSS 3, and Recharts following the design tokens in [`docs/DESIGN.md`](./docs/DESIGN.md).
- **Backend (`backend/main.py`):** FastAPI service validating inputs and enforcing strict Pydantic output schemas (`LeadAnalysis`, `CampaignPlan`) via the `google-genai` SDK with automatic model fallback.

---

## AI Agent Skill (Agensi.io)

PulseClose AI is also packaged as a standalone, agent-agnostic skill for **Claude Code**, **Cursor**, and **Codex** via **Agensi.io**. It brings the exact `0–100` hybrid scoring rubric, Email/WhatsApp multi-tone drafting with mandatory human approval, and the Objection-to-Campaign recovery engine directly into your coding or GTM agent—with optional lead enrichment via Agensi's built-in Apollo, Hunter, ContactOut, and company enrichment tools.

- **Agensi.io Listing:** [Install PulseClose AI Skill on Agensi.io](https://agensi.io/skills/pulseclose-ai) *(placeholder link — swap in once approved)*
- **Local Skill Package:** [`agensi-skill/SKILL.md`](./agensi-skill/SKILL.md) • Schemas: [`agensi-skill/references/output-schemas.json`](./agensi-skill/references/output-schemas.json)

---

## API Endpoints

| Method | Endpoint | Request Body | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | — | Health check returning backend status and active primary Gemini model. |
| `POST` | `/api/score-lead` | `LeadInput` (`name`, `role`, `company`, `dealValue`, `pricingVisits`, `daysStalled`, `inquiry`) | Scores a single lead and returns `LeadAnalysis` (`score`, `tier`, `keySignal`, `reasons`, `isAtRisk`, `drafts`). |
| `POST` | `/api/score-batch` | `{ "leads": [LeadInput, ...] }` | Concurrently scores up to 15 leads from CSV uploads and returns them sorted by score descending. |
| `POST` | `/api/send-followup` | `{ "leadId", "channel", "message" }` | Dispatches/logs an approved follow-up and returns `{ success, leadId, sentAt }`. |
| `POST` | `/api/generate-campaign` | `{ "leads": [CampaignLeadInput, ...] }` | Analyzes pipeline signals, reasons, and stalled deals to return a structured `CampaignPlan`. |

---

## Local Setup

### Prerequisites
- **Node.js** 18+ and **npm**
- **Python** 3.10+
- A **Google Gemini API Key**

### 1. Start the Backend (`backend/`)

```bash
cd backend
python -m venv venv

# Activate virtual environment
# Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# macOS / Linux:
# source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
```

Add your key to `backend/.env`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Run the API server from the repository root:
```bash
uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
```

### 2. Start the Frontend (Repository Root)

```bash
npm install
npm run dev
```

Open **`http://localhost:5173`** in your browser. To test bulk scoring right away, click **Upload CSV** in the top header and select [`sample_leads.csv`](./sample_leads.csv).
