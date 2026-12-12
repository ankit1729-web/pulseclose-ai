const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:8000';

export function normalizeBackendLead(raw) {
  return {
    id: String(raw.id),
    name: raw.name,
    role: raw.role || 'Decision Maker',
    company: raw.company,
    value: Number(raw.dealValue ?? raw.value ?? 0),
    score: Number(raw.score ?? 0),
    tier: raw.tier,
    signal: raw.keySignal || raw.signal || '',
    scoreReasons: Array.isArray(raw.reasons)
      ? raw.reasons
      : raw.scoreReasons || [],
    atRisk: Boolean(raw.isAtRisk ?? raw.atRisk),
    status: raw.status || 'Pending Action',
    daysStalled: Number(raw.daysStalled ?? 0),
    drafts: raw.drafts || null,
  };
}

async function parseErrorMessage(response) {
  try {
    const data = await response.json();
    if (typeof data?.detail === 'string') return data.detail;
    if (typeof data?.message === 'string') return data.message;
  } catch {
    // ignore JSON parse errors
  }
  return `Request failed with status ${response.status}`;
}

export async function scoreLeadApi(leadInput) {
  const response = await fetch(`${API_BASE_URL}/api/score-lead`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(leadInput),
  });

  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }

  const data = await response.json();
  return normalizeBackendLead(data);
}

export async function scoreBatchApi(leads) {
  const response = await fetch(`${API_BASE_URL}/api/score-batch`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ leads }),
  });

  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }

  const data = await response.json();
  return (data.leads || []).map(normalizeBackendLead);
}

export async function sendFollowUpApi({ leadId, channel, message }) {
  const response = await fetch(`${API_BASE_URL}/api/send-followup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      leadId: String(leadId),
      channel,
      message,
    }),
  });

  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }

  return response.json();
}

export async function generateCampaignApi(leads) {
  const payload = {
    leads: leads.map((lead) => ({
      name: lead.name,
      company: lead.company,
      tier:
        lead.tier ||
        (lead.score >= 80 ? 'Hot' : lead.score >= 50 ? 'Warm' : 'Cold'),
      dealValue: Number(lead.value ?? lead.dealValue ?? 0),
      keySignal: lead.signal || lead.keySignal || '',
      reasons: Array.isArray(lead.scoreReasons)
        ? lead.scoreReasons
        : lead.reasons || [],
      daysStalled: Number(lead.daysStalled ?? (lead.atRisk ? 3 : 0)),
      status: lead.status || 'Pending Action',
    })),
  };

  const response = await fetch(`${API_BASE_URL}/api/generate-campaign`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }

  return response.json();
}
