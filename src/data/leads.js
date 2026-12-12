export const INITIAL_LEADS = [
  {
    id: 1,
    name: 'Elena Rostova',
    role: 'VP of Revenue',
    company: 'Acme Corp',
    value: 36000,
    score: 94,
    signal: 'Visited pricing 4x • Requested SOC2',
    scoreReasons: [
      'Visited enterprise pricing page 4x in the last 48 hours',
      'Requested SOC2 Type II compliance documentation',
      'High-value enterprise deal ($36,000) with VP-level sponsor',
    ],
    atRisk: false,
    daysStalled: 0,
    status: 'Pending Action',
  },
  {
    id: 2,
    name: 'Marcus Chen',
    role: 'Head of Growth',
    company: 'LinearFlow',
    value: 28500,
    score: 88,
    signal: 'Demo completed • Stalled 3d',
    scoreReasons: [
      'Completed live technical product demo with 4 stakeholders',
      'No reply to post-demo recap in 3 days — risk of cooling off',
      'Strong expansion fit ($28,500) for LinearFlow SDR workflow',
    ],
    atRisk: true,
    daysStalled: 3,
    status: 'Pending Action',
  },
  {
    id: 3,
    name: 'Sophia Patel',
    role: 'Director of Sales Ops',
    company: 'Veloce SaaS',
    value: 24000,
    score: 85,
    signal: 'Invited 3 teammates to sandbox',
    scoreReasons: [
      'Invited 3 RevOps teammates into the PulseClose AI sandbox',
      'Connected test CRM webhook and ran initial lead scoring batch',
      'Director-level buyer evaluating $24,000 annual deployment',
    ],
    atRisk: false,
    status: 'Pending Action',
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'CRO',
    company: 'ScaleGrid',
    value: 22000,
    score: 82,
    signal: 'Replied to sequence • Asked for SLA',
    scoreReasons: [
      'Replied directly to outbound sequence within 2 hours',
      'Requested 99.95% uptime SLA and procurement terms',
      'Executive C-level sponsor aligned on Q3 rollout ($22,000)',
    ],
    atRisk: false,
    status: 'Contacted',
  },
  {
    id: 5,
    name: 'Priya Nair',
    role: 'VP of Operations',
    company: 'Meridian Cloud',
    value: 19500,
    score: 74,
    signal: 'Reviewed security docs • 2 stakeholders',
    scoreReasons: [
      'Shared security & data retention whitepaper with IT lead',
      'Active evaluation across 2 sales operations managers',
      'Mid-market deal ($19,500) awaiting technical checklist review',
    ],
    atRisk: false,
    status: 'Pending Action',
  },
  {
    id: 6,
    name: 'Hannah Abbott',
    role: 'Sales Manager',
    company: 'BrightPath',
    value: 14500,
    score: 68,
    signal: 'Opened proposal 2x • No reply 4d',
    scoreReasons: [
      'Opened commercial proposal twice in the last 5 days',
      'No response after proposal delivery (4 days elapsed)',
      'Mid-tier team plan ($14,500) needing flexible seat terms',
    ],
    atRisk: true,
    daysStalled: 4,
    status: 'Pending Action',
  },
  {
    id: 7,
    name: "Liam O'Connor",
    role: 'Founder',
    company: 'Kinetix AI',
    value: 11500,
    score: 61,
    signal: 'Downloaded whitepaper • Stalled 5d',
    scoreReasons: [
      'Downloaded B2B Lead Scoring Benchmark report',
      'Visited integrations overview before going quiet for 5 days',
      'Founder-led team ($11,500) comparing automated follow-up tools',
    ],
    atRisk: true,
    daysStalled: 5,
    status: 'Pending Action',
  },
  {
    id: 8,
    name: 'Noah Sterling',
    role: 'Marketing Lead',
    company: 'Orbital',
    value: 6000,
    score: 42,
    signal: 'Subscribed to newsletter',
    scoreReasons: [
      'Subscribed to PulseClose AI weekly RevOps digest',
      'Early-stage research with no pricing or demo activity yet',
      'Estimated starter pipeline value ($6,000)',
    ],
    atRisk: false,
    status: 'Pending Action',
  },
];

export function generateFollowUpDraft(lead, channel, tone) {
  const toneKey = tone.toLowerCase();

  // Prefer real Gemini AI drafts returned by the FastAPI backend
  if (lead?.drafts) {
    if (channel === 'WhatsApp' && lead.drafts.whatsapp?.[toneKey]) {
      return {
        subject: '',
        body: lead.drafts.whatsapp[toneKey],
      };
    }
    if (channel === 'Email' && lead.drafts.email?.[toneKey]) {
      return {
        subject:
          lead.drafts.email.subject ||
          `Following up on ${lead.company}'s evaluation`,
        body: lead.drafts.email[toneKey],
      };
    }
  }

  const firstName = lead.name.split(' ')[0];
  const valueFormatted = `$${lead.value.toLocaleString()}`;
  const cleanSignal = lead.signal.split('•')[0].trim().toLowerCase();

  if (channel === 'WhatsApp') {
    if (tone === 'Friendly') {
      return {
        subject: '',
        body: `Hey ${firstName}! 👋 Saw your team at ${lead.company} was exploring PulseClose AI (${cleanSignal}). Happy to jump on a quick 10-min chat or drop any security/pricing info you need—just let me know what works best!`,
      };
    }
    if (tone === 'Urgent') {
      return {
        subject: '',
        body: `Hi ${firstName}, quick ping on ${lead.company}'s evaluation (${valueFormatted} scope). Since you flagged ${cleanSignal}, I've reserved a fast-track slot tomorrow so we can keep your timeline on track. Want me to send the calendar link?`,
      };
    }
    return {
      subject: '',
      body: `Hi ${firstName}, following up on ${lead.company}'s activity (${cleanSignal}). I've prepared the tailored rollout details and documentation for your ${lead.role} team. Are you free for a brief 15-minute call this week?`,
    };
  }

  if (tone === 'Friendly') {
    return {
      subject: `Quick hello + next steps for ${lead.company}`,
      body: `Hi ${firstName},\n\nHope your week is going well! I noticed ${lead.company} was checking things out on our end (${cleanSignal}) and wanted to make sure you had everything you needed.\n\nIf it's helpful, I'd love to walk through how teams like yours use PulseClose AI to turn high-intent signals into booked meetings—no heavy deck, just a quick 15-minute chat.\n\nWhat does your Thursday look like?\n\nWarmly,\nAlex`,
    };
  }

  if (tone === 'Urgent') {
    return {
      subject: `Time-sensitive: keeping ${lead.company}'s rollout on schedule`,
      body: `Hi ${firstName},\n\nReaching out quickly regarding ${lead.company}'s ${valueFormatted} evaluation. Because your team recently showed strong intent (${cleanSignal}), I want to make sure we address any security, SLA, or pricing blockers before end of week.\n\nI've held two priority 15-minute review slots tomorrow (11:00 AM and 2:30 PM ET). Let me know which works best so we can keep momentum moving.\n\nBest,\nAlex`,
    };
  }

  return {
    subject: `Quick follow-up on ${lead.company}'s evaluation & next steps`,
    body: `Hi ${firstName},\n\nI noticed your team at ${lead.company} recently engaged around "${lead.signal}". I've prepared our latest security documentation along with a custom rollout timeline tailored to your ${valueFormatted} scope.\n\nWould Thursday at 2:00 PM ET work for a brief 15-minute walkthrough?\n\nBest,\nAlex`,
  };
}

export function parseCompanyAndRole(companyRole) {
  const raw = companyRole.trim();
  if (raw.includes(' at ')) {
    const parts = raw.split(' at ');
    return {
      role: parts[0].trim() || 'Decision Maker',
      company: parts.slice(1).join(' at ').trim() || raw,
    };
  }
  if (raw.includes(',')) {
    const parts = raw.split(',');
    return {
      role: parts[0].trim() || 'Decision Maker',
      company: parts.slice(1).join(',').trim() || raw,
    };
  }
  return {
    role: 'Decision Maker',
    company: raw,
  };
}
