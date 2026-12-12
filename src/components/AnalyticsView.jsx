import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const TIER_COLORS = {
  Hot: '#ba1a1a',
  Warm: '#f59e0b',
  Cold: '#777587',
};

const TIER_PILL_CLASSES = {
  Hot: 'bg-error-container text-on-error-container',
  Warm: 'bg-tertiary-fixed text-on-tertiary-fixed-variant',
  Cold: 'bg-surface-container text-on-surface-variant',
};

function DistributionTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-xl bg-surface-container-lowest border border-outline-variant px-3 py-2 shadow-lg text-body-sm font-body-sm">
      <div className="font-semibold text-on-surface">{item.tier} Leads</div>
      <div className="text-on-surface-variant tabular-nums">
        {item.count} {item.count === 1 ? 'lead' : 'leads'} ({item.pct}%)
      </div>
    </div>
  );
}

function PipelineBarTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-xl bg-surface-container-lowest border border-outline-variant px-3 py-2 shadow-lg text-body-sm font-body-sm">
      <div className="font-semibold text-on-surface">{item.tier} Tier</div>
      <div className="text-on-surface-variant tabular-nums">
        ${item.value.toLocaleString()} ({item.count}{' '}
        {item.count === 1 ? 'lead' : 'leads'})
      </div>
    </div>
  );
}

export function AnalyticsView({ leads }) {
  const contactedLeads = leads.filter((l) => l.status === 'Contacted');
  const revenueProtected = contactedLeads.reduce((sum, l) => sum + l.value, 0);

  const avgScore = leads.length
    ? Math.round(leads.reduce((sum, l) => sum + l.score, 0) / leads.length)
    : 0;

  const atRiskLeads = leads.filter(
    (l) => l.atRisk && l.status !== 'Contacted'
  );
  const atRiskPipeline = atRiskLeads.reduce((sum, l) => sum + l.value, 0);

  const hotLeads = leads.filter((l) => l.score >= 80);
  const warmLeads = leads.filter((l) => l.score >= 50 && l.score < 80);
  const coldLeads = leads.filter((l) => l.score < 50);

  const totalCount = leads.length || 1;
  const tierData = [
    {
      tier: 'Hot',
      count: hotLeads.length,
      pct: Math.round((hotLeads.length / totalCount) * 100),
      value: hotLeads.reduce((s, l) => s + l.value, 0),
      color: TIER_COLORS.Hot,
    },
    {
      tier: 'Warm',
      count: warmLeads.length,
      pct: Math.round((warmLeads.length / totalCount) * 100),
      value: warmLeads.reduce((s, l) => s + l.value, 0),
      color: TIER_COLORS.Warm,
    },
    {
      tier: 'Cold',
      count: coldLeads.length,
      pct: Math.round((coldLeads.length / totalCount) * 100),
      value: coldLeads.reduce((s, l) => s + l.value, 0),
      color: TIER_COLORS.Cold,
    },
  ];

  const pieData = tierData.filter((d) => d.count > 0);
  const totalPipeline = leads.reduce((sum, l) => sum + l.value, 0);

  return (
    <div className="space-y-6">
      {/* Top Row: 3 KPI Cards */}
      <section
        aria-label="Analytics Key Metrics"
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {/* 1. Revenue Protected */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 sm:p-5 transition-colors hover:border-outline">
          <div className="flex items-center justify-between">
            <span className="text-label-md font-label-md text-on-surface-variant">
              Revenue Protected
            </span>
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-secondary-container text-on-secondary-container">
              <span
                className="material-symbols-outlined text-[18px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                verified_user
              </span>
            </span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-headline-md font-headline-md text-on-secondary-container tabular-nums">
              ${revenueProtected.toLocaleString()}
            </span>
            <span className="text-label-md font-label-md text-secondary font-semibold whitespace-nowrap">
              {contactedLeads.length} contacted
            </span>
          </div>
          <p className="mt-1 text-body-sm font-body-sm text-on-surface-variant">
            Pipeline engaged with AI follow-ups
          </p>
        </div>

        {/* 2. Avg AI Lead Score */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 sm:p-5 transition-colors hover:border-outline">
          <div className="flex items-center justify-between">
            <span className="text-label-md font-label-md text-on-surface-variant">
              Avg AI Lead Score
            </span>
            <span className="material-symbols-outlined text-[20px] text-primary">
              auto_awesome
            </span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-headline-md font-headline-md text-on-surface tabular-nums">
              {avgScore}/100
            </span>
            <span className="text-label-md font-label-md text-primary font-semibold whitespace-nowrap">
              {leads.length} scored leads
            </span>
          </div>
          <p className="mt-1 text-body-sm font-body-sm text-on-surface-variant">
            Hybrid profile, intent &amp; urgency signal
          </p>
        </div>

        {/* 3. At-Risk Pipeline ($) */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 sm:p-5 transition-colors hover:border-outline">
          <div className="flex items-center justify-between">
            <span className="text-label-md font-label-md text-on-surface-variant">
              At-Risk Pipeline ($)
            </span>
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed-variant">
              <span className="material-symbols-outlined text-[18px]">
                schedule
              </span>
            </span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-headline-md font-headline-md text-on-tertiary-fixed-variant tabular-nums">
              ${atRiskPipeline.toLocaleString()}
            </span>
            <span className="text-label-md font-label-md text-on-tertiary-fixed-variant font-semibold whitespace-nowrap">
              {atRiskLeads.length}{' '}
              {atRiskLeads.length === 1 ? 'deal stalled' : 'deals stalled'}
            </span>
          </div>
          <p className="mt-1 text-body-sm font-body-sm text-on-surface-variant">
            Uncontacted leads stalled 3+ days
          </p>
        </div>
      </section>

      {/* Charts Row */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Lead Distribution Donut Chart */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-title-md font-title-md text-on-surface">
                Lead Distribution by Tier
              </h2>
              <p className="text-body-sm font-body-sm text-on-surface-variant mt-0.5">
                Hot (80+), Warm (50–79), and Cold (&lt;50) share
              </p>
            </div>
            <span className="text-label-md font-label-md text-on-surface-variant tabular-nums whitespace-nowrap">
              {leads.length} total leads
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 items-center gap-4">
            <div className="sm:col-span-3 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="count"
                    nameKey="tier"
                    cx="50%"
                    cy="50%"
                    innerRadius={58}
                    outerRadius={92}
                    paddingAngle={3}
                    stroke="#ffffff"
                    strokeWidth={2}
                  >
                    {pieData.map((entry) => (
                      <Cell key={entry.tier} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<DistributionTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="sm:col-span-2 space-y-2.5">
              {tierData.map((item) => (
                <div
                  key={item.tier}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-surface-container-low border border-outline-variant/60"
                >
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-label-md font-label-md font-semibold whitespace-nowrap ${
                      TIER_PILL_CLASSES[item.tier]
                    }`}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span>{item.tier}</span>
                  </span>
                  <span className="text-body-sm font-body-sm text-on-surface font-medium tabular-nums whitespace-nowrap">
                    {item.count} ({item.pct}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chart 2: Pipeline Value ($) by Tier Bar Chart */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-title-md font-title-md text-on-surface">
                Pipeline Value ($) by Tier
              </h2>
              <p className="text-body-sm font-body-sm text-on-surface-variant mt-0.5">
                Revenue concentration across AI score buckets
              </p>
            </div>
            <span className="text-label-md font-label-md text-on-surface font-semibold tabular-nums whitespace-nowrap">
              ${totalPipeline.toLocaleString()} total
            </span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={tierData}
                margin={{ top: 10, right: 12, left: 4, bottom: 4 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e2e8f0"
                  vertical={false}
                />
                <XAxis
                  dataKey="tier"
                  tick={{ fill: '#464555', fontSize: 12, fontWeight: 500 }}
                  axisLine={{ stroke: '#c7c4d8' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#464555', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) =>
                    value >= 1000
                      ? `$${Math.round(value / 1000)}k`
                      : `$${value}`
                  }
                />
                <Tooltip
                  content={<PipelineBarTooltip />}
                  cursor={{ fill: '#eff4ff' }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={64}>
                  {tierData.map((entry) => (
                    <Cell key={entry.tier} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
}
