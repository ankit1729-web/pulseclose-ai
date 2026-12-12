import { ScoreBadge, StatusBadge } from './Badges';

export function AnalyticsView({ leads, followUpsSentCount, onSelectLead }) {
  const totalPipeline = leads.reduce((sum, l) => sum + l.value, 0);
  const hotLeads = leads.filter((l) => l.score >= 80);
  const warmLeads = leads.filter((l) => l.score >= 50 && l.score < 80);
  const coldLeads = leads.filter((l) => l.score < 50);

  const contactedLeads = leads.filter((l) => l.status === 'Contacted');
  const pendingAtRisk = leads.filter(
    (l) => l.atRisk && l.status !== 'Contacted'
  );
  const atRiskPipeline = pendingAtRisk.reduce((sum, l) => sum + l.value, 0);

  const tiers = [
    {
      label: 'Hot (Score 80+)',
      count: hotLeads.length,
      value: hotLeads.reduce((s, l) => s + l.value, 0),
      barClass: 'bg-error',
      pillClass: 'bg-error-container text-on-error-container',
    },
    {
      label: 'Warm (Score 50–79)',
      count: warmLeads.length,
      value: warmLeads.reduce((s, l) => s + l.value, 0),
      barClass: 'bg-tertiary',
      pillClass: 'bg-tertiary-fixed text-on-tertiary-fixed-variant',
    },
    {
      label: 'Cold (Score <50)',
      count: coldLeads.length,
      value: coldLeads.reduce((s, l) => s + l.value, 0),
      barClass: 'bg-outline',
      pillClass: 'bg-surface-container text-on-surface-variant',
    },
  ];

  const topActionable = [...leads]
    .filter((l) => l.status !== 'Contacted')
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Top Analytics Summary Strip */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <div className="text-label-md font-label-md text-on-surface-variant">
            Average AI Lead Score
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-headline-md font-headline-md text-on-surface tabular-nums">
              {leads.length
                ? Math.round(
                    leads.reduce((s, l) => s + l.score, 0) / leads.length
                  )
                : 0}
              /100
            </span>
            <span className="text-label-md font-label-md text-secondary font-semibold whitespace-nowrap">
              High intent mix
            </span>
          </div>
          <p className="mt-1 text-body-sm font-body-sm text-on-surface-variant">
            Across {leads.length} active scored accounts
          </p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <div className="text-label-md font-label-md text-on-surface-variant">
            At-Risk Pipeline Exposure
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-headline-md font-headline-md text-on-tertiary-fixed-variant tabular-nums">
              ${atRiskPipeline.toLocaleString()}
            </span>
            <span className="text-label-md font-label-md text-on-tertiary-fixed-variant font-semibold whitespace-nowrap">
              {pendingAtRisk.length} stalled
            </span>
          </div>
          <p className="mt-1 text-body-sm font-body-sm text-on-surface-variant">
            Deals needing immediate follow-up
          </p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <div className="text-label-md font-label-md text-on-surface-variant">
            Outreach Coverage
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-headline-md font-headline-md text-on-secondary-container tabular-nums">
              {leads.length
                ? Math.round((contactedLeads.length / leads.length) * 100)
                : 0}
              %
            </span>
            <span className="text-label-md font-label-md text-secondary font-semibold whitespace-nowrap">
              {followUpsSentCount} sent today
            </span>
          </div>
          <p className="mt-1 text-body-sm font-body-sm text-on-surface-variant">
            {contactedLeads.length} of {leads.length} leads contacted
          </p>
        </div>
      </section>

      {/* Pipeline by Score Tier + Priority Queue */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-title-md font-title-md text-on-surface">
              Pipeline by AI Score Tier
            </h2>
            <span className="text-body-sm font-body-sm text-on-surface-variant tabular-nums">
              ${totalPipeline.toLocaleString()} total
            </span>
          </div>

          <div className="space-y-4">
            {tiers.map((tier) => {
              const pct = totalPipeline
                ? Math.round((tier.value / totalPipeline) * 100)
                : 0;
              return (
                <div
                  key={tier.label}
                  className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/70"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-label-md font-label-md font-semibold whitespace-nowrap ${tier.pillClass}`}
                    >
                      {tier.label}
                    </span>
                    <span className="text-body-sm font-body-sm text-on-surface font-medium tabular-nums whitespace-nowrap">
                      {tier.count} {tier.count === 1 ? 'lead' : 'leads'} • $
                      {tier.value.toLocaleString()} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-lowest border border-outline-variant/60 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${tier.barClass} transition-all duration-300`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-outline-variant flex items-center justify-between">
            <h2 className="text-title-md font-title-md text-on-surface">
              Next Best Actions
            </h2>
            <span className="text-label-md font-label-md text-on-surface-variant">
              Click a lead to review draft
            </span>
          </div>

          <div className="divide-y divide-outline-variant/70">
            {topActionable.length === 0 ? (
              <div className="p-6 text-center text-body-md font-body-md text-on-surface-variant">
                All queued leads have been contacted.
              </div>
            ) : (
              topActionable.map((lead) => (
                <button
                  key={lead.id}
                  type="button"
                  onClick={() => onSelectLead(lead)}
                  className="w-full text-left px-5 py-3.5 hover:bg-surface-container-low/60 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-title-sm font-title-sm text-on-surface truncate">
                      {lead.name} • {lead.company}
                    </div>
                    <div className="text-body-sm font-body-sm text-on-surface-variant truncate">
                      {lead.signal}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <ScoreBadge score={lead.score} />
                    <StatusBadge status={lead.status} />
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
