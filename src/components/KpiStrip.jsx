export function KpiStrip({ leads, followUpsSentCount }) {
  const totalPipeline = leads.reduce((sum, lead) => sum + lead.value, 0);
  const hotCount = leads.filter((lead) => lead.score >= 80).length;
  const atRiskCount = leads.filter(
    (lead) => lead.atRisk && lead.status !== 'Contacted'
  ).length;

  return (
    <section
      aria-label="Key Performance Indicators"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      {/* Card 1: Total Pipeline Value */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 sm:p-5 transition-colors hover:border-outline">
        <div className="flex items-center justify-between">
          <span className="text-label-md font-label-md text-on-surface-variant">
            Total Pipeline Value
          </span>
          <span className="material-symbols-outlined text-[20px] text-primary">
            payments
          </span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-headline-md font-headline-md text-on-surface tabular-nums">
            ${totalPipeline.toLocaleString()}
          </span>
          <span className="text-label-md font-label-md text-secondary font-semibold whitespace-nowrap">
            +14.2%
          </span>
        </div>
        <p className="mt-1 text-body-sm font-body-sm text-on-surface-variant">
          Active qualified opportunities
        </p>
      </div>

      {/* Card 2: Hot Leads Ready */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 sm:p-5 transition-colors hover:border-outline">
        <div className="flex items-center justify-between">
          <span className="text-label-md font-label-md text-on-surface-variant">
            Hot Leads Ready
          </span>
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-error-container text-on-error-container">
            <span
              className="material-symbols-outlined text-[18px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              local_fire_department
            </span>
          </span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-headline-md font-headline-md text-on-surface tabular-nums">
            {hotCount} {hotCount === 1 ? 'lead' : 'leads'}
          </span>
          <span className="text-label-md font-label-md text-on-error-container font-semibold whitespace-nowrap">
            Score 80+
          </span>
        </div>
        <p className="mt-1 text-body-sm font-body-sm text-on-surface-variant">
          High-intent buying signals
        </p>
      </div>

      {/* Card 3: At-Risk / Going Cold */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 sm:p-5 transition-colors hover:border-outline">
        <div className="flex items-center justify-between">
          <span className="text-label-md font-label-md text-on-surface-variant">
            At-Risk / Going Cold
          </span>
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed-variant">
            <span className="material-symbols-outlined text-[18px]">schedule</span>
          </span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-headline-md font-headline-md text-on-tertiary-fixed-variant tabular-nums">
            {atRiskCount} {atRiskCount === 1 ? 'deal' : 'deals'}
          </span>
          <span className="text-label-md font-label-md text-on-tertiary-fixed-variant font-semibold whitespace-nowrap">
            No reply 3d+
          </span>
        </div>
        <p className="mt-1 text-body-sm font-body-sm text-on-surface-variant">
          Requires immediate re-engagement
        </p>
      </div>

      {/* Card 4: Follow-Ups Sent */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 sm:p-5 transition-colors hover:border-outline">
        <div className="flex items-center justify-between">
          <span className="text-label-md font-label-md text-on-surface-variant">
            Follow-Ups Sent
          </span>
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-secondary-container text-on-secondary-container">
            <span
              className="material-symbols-outlined text-[18px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              check_circle
            </span>
          </span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-headline-md font-headline-md text-on-secondary-container tabular-nums">
            {followUpsSentCount} sent
          </span>
          <span className="text-label-md font-label-md text-secondary font-semibold whitespace-nowrap">
            68% open rate
          </span>
        </div>
        <p className="mt-1 text-body-sm font-body-sm text-on-surface-variant">
          AI-personalized outreach today
        </p>
      </div>
    </section>
  );
}
