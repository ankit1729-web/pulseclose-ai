---
name: pulseclose-ai
description: B2B revenue intelligence, hybrid lead scoring (0-100 Hot/Warm/Cold tiers with 3 explainable reasons), human-in-the-loop Email and WhatsApp follow-up drafting (Professional/Friendly/Urgent tones), bulk CSV lead triage, and Objection-to-Campaign recovery generation for stalled SaaS and enterprise pipelines.
---

# PulseClose AI — Revenue Intelligence & Follow-Up Skill

Use this skill to score B2B leads on a deterministic `0–100` scale, explain every score transparently, draft multi-channel follow-ups gated behind human approval, and convert recurring stalled-deal objections into targeted recovery campaigns.

Structured JSON output contracts for `LeadAnalysis` and `CampaignPlan` are defined in [`references/output-schemas.json`](references/output-schemas.json).

---

## Step 1: Intake & Optional Lead Enrichment

Accept lead inputs in any of these forms:
- **Pasted lead notes or single lead details** (`name`, `role`, `company`, `dealValue`, `pricingVisits`, `daysStalled`, `inquiry`).
- **CSV / tabular lead lists** (e.g., columns `name,role,company,dealValue,pricingVisits,daysStalled,inquiry`).
- **Company names or domains only**: If the user supplies only a company name or domain without contact or role details, you may **optionally enrich the lead first** using Agensi's built-in lead tools (**Apollo**, **Hunter**, **ContactOut**, or **company enrichment**) to resolve decision-maker name, title/seniority, company profile, and contact details before scoring.

When optional fields are missing in direct input, apply these defaults:
- `role`: `"Decision Maker"`
- `dealValue`: `10000`
- `pricingVisits`: `0`
- `daysStalled`: `0`

---

## Step 2: Hybrid Lead Scoring & Tiering (`LeadAnalysis`)

Evaluate each lead using PulseClose AI's 100-point hybrid rubric:

1. **Profile Fit (`0–30` pts):** Buyer seniority (`VP`, `CRO`, `Founder`, `Director`, C-suite) and `dealValue` magnitude.
2. **Behavioral Intent (`0–45` pts):** Pricing page visits (`pricingVisits`), demo requests, security/`SOC2`/SLA questions, and team or sandbox invites.
3. **Urgency & Risk (`0–25` pts):** Buying timeline urgency and `daysStalled` without a reply.

Apply these strict classification and explainability rules:
- **Score Bounds:** Clamp `score` to an integer in `0–100`.
- **Tier Rules:**
  - `Hot`: `80–100`
  - `Warm`: `50–79`
  - `Cold`: `0–49`
- **At-Risk Flag (`isAtRisk`):** Set to `true` if a `Hot` or `Warm` lead has `daysStalled >= 3` without a reply (and `status` is not `"Contacted"`); otherwise `false`.
- **`keySignal`:** Write a crisp 5–8 word summary highlighting the top intent/risk driver (e.g., `"Visited pricing 4x • Stalled 3d"`).
- **`reasons`:** Provide **exactly 3** concise bullet points explaining why the score was assigned.
- **Ranking (Batch / CSV):** When scoring multiple leads, sort results by `score` descending (highest intent first).

---

## Step 3: Email & WhatsApp Follow-Up Drafting (Human-in-the-Loop Gate)

For every scored lead, generate tailored, human-sounding follow-up drafts under `drafts` that directly reference the lead's specific `inquiry` and `company`:

- **Email (`drafts.email`):**
  - `subject`: Specific, non-generic subject line tied to the lead's company and inquiry.
  - `professional`: Executive, structured B2B follow-up with clear next step.
  - `friendly`: Warm, conversational check-in without heavy sales pressure.
  - `urgent`: Action-oriented follow-up addressing timeline, security/SLA blockers, or stalled momentum.
- **WhatsApp (`drafts.whatsapp`):**
  - `professional`, `friendly`, and `urgent` variants — keep every WhatsApp draft **concise (`2–3` sentences)**.

### Mandatory Human Approval Before Sending

- **ALWAYS pause for explicit human approval before sending any outreach.**
- Present the lead's `score`, `tier`, `isAtRisk` status, 3 `reasons`, and the drafted follow-up options (`Email` / `WhatsApp` across `Professional` / `Friendly` / `Urgent` tones).
- Never dispatch an email, WhatsApp message, or external notification automatically. Wait for the user to confirm the channel, tone, and any edits before marking the lead `"Contacted"` or triggering any send action.

---

## Step 4: Objection-to-Campaign Engine (`CampaignPlan`)

When asked to diagnose pipeline blockers or generate a recovery campaign across a set of leads (using `name`, `company`, `tier`, `dealValue`, `keySignal`, `reasons`, `daysStalled`, and `status`):

1. **Compute Pipeline Context:**
   - Total leads analyzed and total pipeline `dealValue` (USD).
   - Stalled / unreplied deals (`daysStalled >= 3` and `status != "Contacted"`) and total stalled revenue at risk.
2. **Detect Top 3 Recurring Blockers (`topObjections`):**
   - Analyze the actual `keySignal`, `reasons`, and `daysStalled` across the provided leads (do not invent generic objections).
   - Return **exactly 3** objects ranked by revenue impact, each with:
     - `objection`: Recurring blocker/objection name.
     - `affectedCount`: Integer count of affected leads (`<= total leads`).
     - `revenueAtRisk`: Sum of affected leads' `dealValue` in USD.
     - `insight`: Concise diagnosis explaining why this blocker stalls deals.
3. **Generate the Recovery Campaign (`CampaignPlan`):**
   - `campaignName`: Catchy, specific B2B campaign name directly tied to the detected blockers.
   - `targetSegment`: Specific buyer segment (e.g., `"Stalled Enterprise & Warm SaaS Buyers"`).
   - `linkedinAd`: `{ headline, body, cta }` — a high-converting LinkedIn sponsored post tackling the #1 blocker head-on without generic fluff.
   - `contentAsset`: `{ title, format, keyPoints }` — one high-signal enablement asset (e.g., `Security & ROI One-Pager`, `Executive Playbook`, `Interactive Checklist`) with **exactly 3** actionable `keyPoints` sales and marketing can send immediately.
   - `socialSequence`: **Exactly 3** sequential social posts `{ day, platform, hook, postCopy }` spaced across the recovery window (e.g., `Day 1`, `Day 3`, `Day 5`) that address the recurring objections with proof and urgency.

---

## Output Formatting & Constraints

- When structured JSON is requested or downstream tooling consumes the output, conform strictly to `LeadAnalysis` or `CampaignPlan` in [`references/output-schemas.json`](references/output-schemas.json).
- When presenting results interactively to a user, display a prioritized table or summary first, highlight stalled/at-risk deals (`3d+`), and clearly wait for approval before any outreach is sent.
- Never read, print, or transmit API keys, `.env` files, or environment variables.
