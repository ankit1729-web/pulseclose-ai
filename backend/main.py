import asyncio
import os
import random
import time
from pathlib import Path
from typing import List, Literal, Optional, Type, TypeVar

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from google import genai
from pydantic import BaseModel, Field

# Always load backend/.env regardless of the working directory
ENV_PATH = Path(__file__).resolve().parent / ".env"
load_dotenv(dotenv_path=ENV_PATH)

PRIMARY_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash")
FALLBACK_MODELS = [PRIMARY_MODEL, "gemini-3.5-flash-lite"]

app = FastAPI(title="PulseClose AI Backend")

# Allow Vite React app to call this API without wildcard+credentials spec conflict
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

_client: Optional[genai.Client] = None


def get_genai_client() -> genai.Client:
    global _client
    if _client is not None:
        return _client

    api_key = (os.getenv("GEMINI_API_KEY") or "").strip().strip('"').strip("'")
    if not api_key:
        raise RuntimeError(
            f"GEMINI_API_KEY is missing or empty. Check {ENV_PATH}."
        )
    _client = genai.Client(api_key=api_key)
    return _client


# --- 1. Request Models ---
class LeadInput(BaseModel):
    id: Optional[str] = None
    name: str
    role: str = "Decision Maker"
    company: str
    dealValue: float = 10000
    pricingVisits: int = 0
    daysStalled: int = 0
    inquiry: str


class BatchLeadInput(BaseModel):
    leads: List[LeadInput]


class FollowUpRequest(BaseModel):
    leadId: str
    channel: str
    message: str


class CampaignLeadInput(BaseModel):
    name: str
    company: str
    tier: str = "Warm"
    dealValue: float = 0
    keySignal: str = ""
    reasons: List[str] = Field(default_factory=list)
    daysStalled: int = 0
    status: str = "Pending Action"


class CampaignRequest(BaseModel):
    leads: List[CampaignLeadInput]


# --- 2. Strict AI Output Schema (Pydantic) ---
class EmailDrafts(BaseModel):
    subject: str
    professional: str
    friendly: str
    urgent: str


class WhatsAppDrafts(BaseModel):
    professional: str
    friendly: str
    urgent: str


class DraftCollection(BaseModel):
    email: EmailDrafts
    whatsapp: WhatsAppDrafts


class LeadAnalysis(BaseModel):
    score: int = Field(ge=0, le=100, description="Lead score from 0 to 100")
    tier: Literal["Hot", "Warm", "Cold"]
    keySignal: str = Field(
        description="Short 5-8 word summary like 'Visited pricing 4x • Stalled 3d'"
    )
    reasons: List[str] = Field(
        description="Exactly 3 crisp bullet points explaining why this score was given"
    )
    isAtRisk: bool = Field(
        description="True if Hot/Warm lead has not replied in 3+ days"
    )
    drafts: DraftCollection


class ObjectionItem(BaseModel):
    objection: str = Field(description="Recurring blocker or buyer objection detected across leads")
    affectedCount: int = Field(ge=0, description="Number of leads affected by this objection")
    revenueAtRisk: float = Field(ge=0, description="Total USD deal value of affected leads")
    insight: str = Field(description="Concise diagnosis explaining why this blocker stalls deals")


class LinkedInAd(BaseModel):
    headline: str
    body: str
    cta: str


class ContentAsset(BaseModel):
    title: str
    format: str = Field(description="e.g., Security & ROI One-Pager, Executive Playbook, Interactive Checklist")
    keyPoints: List[str] = Field(description="Exactly 3 actionable key points addressing the top objections")


class SocialPost(BaseModel):
    day: str = Field(description="e.g., Day 1, Day 3, Day 5")
    platform: str = Field(description="e.g., LinkedIn, X / Twitter")
    hook: str
    postCopy: str


class CampaignPlan(BaseModel):
    campaignName: str = Field(description="Catchy, specific B2B recovery campaign name")
    targetSegment: str = Field(description="e.g., Stalled Enterprise & Warm SaaS Buyers")
    topObjections: List[ObjectionItem] = Field(
        description="Exactly 3 top recurring objections/blockers ranked by revenue impact"
    )
    linkedinAd: LinkedInAd
    contentAsset: ContentAsset
    socialSequence: List[SocialPost] = Field(
        description="Exactly 3 sequential social posts designed to overcome the blockers"
    )


T = TypeVar("T", bound=BaseModel)


def generate_structured_json(prompt: str, schema_model: Type[T]) -> T:
    """Call Gemini with model fallback and validate output against a Pydantic schema."""
    genai_client = get_genai_client()
    last_error: Optional[Exception] = None
    response = None
    seen_models = []

    for model_name in FALLBACK_MODELS:
        if model_name in seen_models:
            continue
        seen_models.append(model_name)
        try:
            response = genai_client.models.generate_content(
                model=model_name,
                contents=prompt,
                config={
                    "response_mime_type": "application/json",
                    "response_json_schema": schema_model.model_json_schema(),
                },
            )
            if response and response.text:
                break
        except Exception as exc:
            last_error = exc
            continue

    if response is None or not response.text:
        raise RuntimeError(
            f"All configured Gemini models failed: {last_error}"
        )

    return schema_model.model_validate_json(response.text)


# --- 3. Core AI Functions ---
def analyze_lead_sync(lead: LeadInput) -> dict:
    prompt = f"""
You are an expert B2B Revenue Intelligence AI for PulseClose AI.
Analyze this lead using hybrid scoring:
- Profile Fit (0-30 pts): Seniority (VP/CRO/Founder/Director) & Deal Value.
- Behavioral Intent (0-45 pts): Pricing page visits, demo requests, security/SOC2 questions, team invites.
- Urgency & Risk (0-25 pts): Buying timeline and days stalled without a reply.

Tier rules: Hot (80-100), Warm (50-79), Cold (0-49).

Lead Data:
- Name: {lead.name}
- Role: {lead.role}
- Company: {lead.company}
- Deal Value: ${lead.dealValue}
- Pricing Page Visits: {lead.pricingVisits}
- Days Since Last Reply: {lead.daysStalled}
- Recent Activity / Inquiry: "{lead.inquiry}"

Write tailored, human-sounding follow-up drafts that directly reference their specific inquiry and company. Keep WhatsApp drafts concise (2-3 sentences).
"""

    ai_result = generate_structured_json(prompt, LeadAnalysis).model_dump()
    score = max(0, min(100, int(ai_result["score"])))
    tier = "Hot" if score >= 80 else ("Warm" if score >= 50 else "Cold")
    ai_result["score"] = score
    ai_result["tier"] = tier
    ai_result["reasons"] = (ai_result.get("reasons") or [])[:3]

    return {
        "id": lead.id
        or f"lead-{int(time.time() * 1000)}-{random.randint(100, 999)}",
        "name": lead.name,
        "role": lead.role,
        "company": lead.company,
        "dealValue": lead.dealValue,
        "daysStalled": lead.daysStalled,
        "status": "Pending Action",
        **ai_result,
    }


def generate_campaign_sync(leads: List[CampaignLeadInput]) -> dict:
    total_pipeline = sum(lead.dealValue for lead in leads)
    stalled_leads = [
        lead for lead in leads if lead.daysStalled >= 3 and lead.status != "Contacted"
    ]
    stalled_value = sum(lead.dealValue for lead in stalled_leads)

    lead_lines = []
    for idx, lead in enumerate(leads, start=1):
        reasons_text = "; ".join(lead.reasons) if lead.reasons else "No extra reasons provided"
        lead_lines.append(
            f"{idx}. {lead.name} ({lead.company}) | Tier: {lead.tier} | "
            f"DealValue: ${lead.dealValue:,.0f} | DaysStalled: {lead.daysStalled}d | "
            f"Status: {lead.status} | KeySignal: {lead.keySignal or 'N/A'} | "
            f"Reasons: {reasons_text}"
        )

    prompt = f"""
You are the PulseClose AI Objection-to-Campaign Engine for B2B revenue and demand-gen teams.
Analyze the actual pipeline leads below—specifically their key signals, scoring reasons, deal values, and stalled durations—to uncover the top recurring buyer objections/blockers stalling pipeline conversion, then build a hyper-targeted recovery campaign to overcome them.

Pipeline Summary:
- Total Leads Analyzed: {len(leads)}
- Total Pipeline Value: ${total_pipeline:,.0f}
- Stalled / Unreplied Leads (3+ days): {len(stalled_leads)} (${stalled_value:,.0f} at risk)

Pipeline Leads:
{chr(10).join(lead_lines)}

Strict Output Requirements:
1. campaignName: A catchy, specific B2B campaign name directly tied to the detected blockers.
2. targetSegment: Specific description of the buyers targeted (e.g., "Stalled Enterprise & Warm SaaS Buyers").
3. topObjections: Exactly 3 recurring objections/blockers grounded in the real signals and reasons above. For each, compute affectedCount (integer <= {len(leads)}) and revenueAtRisk (sum of affected leads' dealValue in USD), plus a sharp insight.
4. linkedinAd: A high-converting LinkedIn sponsored post (headline, body, cta) tackling the #1 blocker head-on without generic fluff.
5. contentAsset: One high-signal enablement asset (title, format, and exactly 3 keyPoints) sales & marketing can send immediately to unblock stalled deals.
6. socialSequence: Exactly 3 sequential organic social posts (day, platform, hook, postCopy) spaced across the recovery window (e.g., Day 1, Day 3, Day 5) that address the recurring objections with proof and urgency.
"""

    plan = generate_structured_json(prompt, CampaignPlan).model_dump()
    plan["topObjections"] = (plan.get("topObjections") or [])[:3]
    if "contentAsset" in plan and isinstance(plan["contentAsset"], dict):
        plan["contentAsset"]["keyPoints"] = (
            plan["contentAsset"].get("keyPoints") or []
        )[:3]
    plan["socialSequence"] = (plan.get("socialSequence") or [])[:3]
    return plan


# --- 4. API Endpoints ---
@app.get("/")
def health_check():
    return {"status": "PulseClose AI Python Backend is live", "model": PRIMARY_MODEL}


@app.post("/api/score-lead")
async def score_single_lead(lead: LeadInput):
    try:
        return await asyncio.to_thread(analyze_lead_sync, lead)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to score lead: {str(e)}")


@app.post("/api/score-batch")
async def score_batch_leads(payload: BatchLeadInput):
    if not payload.leads:
        return {"leads": []}
    try:
        # Process up to 15 leads concurrently
        tasks = [
            asyncio.to_thread(analyze_lead_sync, lead)
            for lead in payload.leads[:15]
        ]
        scored_leads = await asyncio.gather(*tasks)
        scored_leads.sort(key=lambda x: x["score"], reverse=True)
        return {"leads": scored_leads}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Batch scoring failed: {str(e)}")


@app.post("/api/send-followup")
def send_followup(req: FollowUpRequest):
    print(f"[SENT via {req.channel}] Lead {req.leadId}: {req.message[:60]}...")
    return {
        "success": True,
        "leadId": req.leadId,
        "sentAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
    }


@app.post("/api/generate-campaign")
async def generate_campaign(payload: CampaignRequest):
    if not payload.leads:
        raise HTTPException(
            status_code=400,
            detail="At least one lead is required to generate a campaign.",
        )
    try:
        return await asyncio.to_thread(generate_campaign_sync, payload.leads)
    except Exception as e:
        raise HTTPException(
            status_code=500, detail=f"Failed to generate campaign: {str(e)}"
        )


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("backend.main:app", host="127.0.0.1", port=8000, reload=True)
