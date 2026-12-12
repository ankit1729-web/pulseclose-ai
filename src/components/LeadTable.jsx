import { ScoreBadge, StatusBadge } from './Badges';

const FILTER_TABS = [
  { id: 'all', label: 'All Leads' },
  { id: 'hot', label: 'Hot (80+)' },
  { id: 'at-risk', label: 'At-Risk (No Reply 3d+)' },
  { id: 'contacted', label: 'Contacted' },
];

export function LeadTable({
  leads,
  currentFilter,
  onFilterChange,
  onSelectLead,
  selectedLeadId,
}) {
  const sortedLeads = [...leads].sort((a, b) => b.score - a.score);

  const filteredLeads = sortedLeads.filter((lead) => {
    if (currentFilter === 'hot') return lead.score >= 80;
    if (currentFilter === 'at-risk') return lead.atRisk;
    if (currentFilter === 'contacted') return lead.status === 'Contacted';
    return true;
  });

  return (
    <section className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
      {/* Table Header & Filter Tabs */}
      <div className="px-4 sm:px-6 py-4 border-b border-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div
          aria-label="Lead Filters"
          role="tablist"
          className="flex flex-wrap items-center gap-1.5"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = currentFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(tab.id)}
                className={
                  isActive
                    ? 'px-3 py-1.5 rounded-lg text-label-lg font-label-lg bg-primary-fixed/70 text-primary font-semibold transition-colors whitespace-nowrap'
                    : 'px-3 py-1.5 rounded-lg text-label-lg font-label-lg text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors whitespace-nowrap'
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-body-sm font-body-sm text-on-surface-variant whitespace-nowrap">
          <span className="material-symbols-outlined text-[16px]">sort</span>
          <span>Sorted by AI Score (High to Low)</span>
        </div>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-low/70 border-b border-outline-variant">
              <th className="py-2.5 px-4 sm:px-6 text-label-md font-label-md text-on-surface-variant uppercase tracking-wider whitespace-nowrap">
                Lead
              </th>
              <th className="py-2.5 px-4 text-label-md font-label-md text-on-surface-variant uppercase tracking-wider whitespace-nowrap">
                Deal Value
              </th>
              <th className="py-2.5 px-4 text-label-md font-label-md text-on-surface-variant uppercase tracking-wider whitespace-nowrap">
                AI Score &amp; Tier
              </th>
              <th className="py-2.5 px-4 text-label-md font-label-md text-on-surface-variant uppercase tracking-wider whitespace-nowrap">
                Key Signal
              </th>
              <th className="py-2.5 px-4 text-label-md font-label-md text-on-surface-variant uppercase tracking-wider whitespace-nowrap">
                Status
              </th>
              <th className="py-2.5 px-4 sm:px-6 text-right text-label-md font-label-md text-on-surface-variant uppercase tracking-wider whitespace-nowrap">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/70">
            {filteredLeads.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="py-10 text-center text-body-md font-body-md text-on-surface-variant"
                >
                  No leads match the selected filter.
                </td>
              </tr>
            ) : (
              filteredLeads.map((lead) => {
                const isSelected = selectedLeadId === lead.id;
                return (
                  <tr
                    key={lead.id}
                    onClick={() => onSelectLead(lead)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-primary-fixed/25'
                        : 'hover:bg-surface-container-low/60'
                    }`}
                  >
                    <td className="py-3 px-4 sm:px-6">
                      <div className="text-title-sm font-title-sm text-on-surface">
                        {lead.name}
                      </div>
                      <div className="text-body-sm font-body-sm text-on-surface-variant">
                        {lead.role} • {lead.company}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-body-md font-body-md text-on-surface font-medium tabular-nums whitespace-nowrap">
                      ${lead.value.toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <ScoreBadge score={lead.score} />
                    </td>
                    <td className="py-3 px-4 text-body-sm font-body-sm text-on-surface-variant max-w-xs truncate">
                      {lead.signal}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={lead.status} />
                    </td>
                    <td className="py-3 px-4 sm:px-6 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectLead(lead);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low text-on-surface text-label-lg font-label-lg transition-all active:scale-[0.98] whitespace-nowrap"
                      >
                        <span>
                          {lead.status === 'Contacted'
                            ? 'View Sent'
                            : 'Review & Follow Up'}
                        </span>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
