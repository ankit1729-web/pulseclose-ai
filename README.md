# PulseClose AI

> **Problem Statement 02:** AI-Powered Business Growth & Marketing Automation Platform

PulseClose AI is an AI-powered B2B revenue intelligence, lead scoring, and automated follow-up platform built for sales and growth teams. It evaluates inbound and stalled pipeline leads using Gemini AI, explains every score transparently, drafts channel- and tone-matched outreach for human approval, and turns recurring pipeline objections into targeted recovery campaigns.

---

## Key Features

- **Explainable AI Lead Scoring:** Scores leads (`0–100`) across Profile Fit, Behavioral Intent, and Urgency/Risk, classifying accounts into **Hot (`80+`)**, **Warm (`50–79`)**, and **Cold (`<50`)** tiers with a 3-bullet **"Why This Score"** rationale.
- **Human-in-the-Loop Email & WhatsApp Follow-Ups:** Interactive slide-over drawer synced with each lead's score and signals. Switch dynamically between **Email** and **WhatsApp** and across **Professional**, **Friendly**, and **Urgent** tones before clicking **Approve & Send Follow-Up**.
- **Bulk CSV Parallel Scoring:** Upload a `.csv` file (such as the included `sample_leads.csv`) to parse leads in the browser and score up to 15 leads concurrently via FastAPI + Gemini.
- **Live Analytics Dashboard:** Real-time KPI strip (**Revenue Protected**, **Avg AI Lead Score**, **At-Risk Pipeline ($)**) paired with Recharts **Lead Distribution** (donut chart) and **Pipeline Value by Tier** (bar chart) visualizations.
- **Objection-to-Campaign Engine:** Scans live pipeline signals, scoring reasons, and stalled deals to surface the top 3 recurring blockers with affected lead counts and revenue at risk, then generates a **LinkedIn Retargeting Ad**, a **Recommended Content Asset**, and a **3-Day Social Recovery Sequence** with one-click copy actions.
- **Demo Persistence:** Automatically persists `leads`, `followUpsSent`, and the latest `generatedCampaign` in `localStorage`, with a **Reset Demo Data** action in the sidebar.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite 6, Tailwind CSS 3, Recharts |
| **Backend** | Python 3, FastAPI, Uvicorn, Pydantic v2, `python-dotenv` |
| **AI Engine** | Google Gemini API (`google-genai` SDK with structured JSON schema output & automatic model fallback) |

---

## Local Setup & Run Instructions

### Prerequisites
- **Node.js** 18+ and **npm**
- **Python** 3.10+
- A valid **Google Gemini API Key**

### 1. Backend Setup (`backend/`)

```bash
# 1. Navigate to the backend directory
cd backend

# 2. Create and activate a virtual environment
python -m venv venv
# Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# macOS / Linux:
# source venv/bin/activate

# 3. Install Python dependencies
pip install -r requirements.txt

# 4. Configure environment variables
# Copy backend/.env.example to backend/.env and add your real key
cp .env.example .env
```

Edit `backend/.env`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Start the FastAPI server from the repository root (or inside `backend/`):
```bash
# From the repository root:
uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
```

The backend will be available at `http://localhost:8000`.

### 2. Frontend Setup (Repository Root)

Open a new terminal in the repository root folder:

```bash
# 1. Install Node dependencies
npm install

# 2. Start the Vite development server
npm run dev
```

Open **`http://localhost:5173`** in your browser.

> **Tip:** You can test bulk scoring immediately by clicking **Upload CSV** in the top header and selecting [`sample_leads.csv`](./sample_leads.csv).

---

## API Endpoints

| Method | Endpoint | Request Body | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/score-lead` | `LeadInput` (`name`, `role`, `company`, `dealValue`, `pricingVisits`, `daysStalled`, `inquiry`) | Scores a single lead with Gemini structured output and generates Email + WhatsApp drafts across 3 tones. |
| `POST` | `/api/score-batch` | `{ "leads": [LeadInput, ...] }` | Concurrently scores up to 15 leads from CSV uploads and returns them sorted by score descending. |
| `POST` | `/api/send-followup` | `{ "leadId", "channel", "message" }` | Records/dispatches an approved follow-up message and returns `{ success, leadId, sentAt }`. |
| `POST` | `/api/generate-campaign` | `{ "leads": [...] }` | Analyzes live pipeline signals, reasons, and stalled deals to return a structured `CampaignPlan` (top 3 objections, LinkedIn ad, content asset, and 3-day social sequence). |
