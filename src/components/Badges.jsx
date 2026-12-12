export function ScoreBadge({ score, showOutOfHundred = false }) {
  const formattedScore = showOutOfHundred ? `${score}/100` : `${score}`;

  if (score >= 80) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-error-container text-on-error-container text-label-md font-label-md font-semibold tabular-nums whitespace-nowrap">
        <span className="w-1.5 h-1.5 rounded-full bg-error shrink-0" />
        <span>{formattedScore} • Hot</span>
      </span>
    );
  }

  if (score >= 50) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant text-label-md font-label-md font-semibold tabular-nums whitespace-nowrap">
        <span className="w-1.5 h-1.5 rounded-full bg-tertiary shrink-0" />
        <span>{formattedScore} • Warm</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-label-md font-label-md font-semibold tabular-nums whitespace-nowrap">
      <span className="w-1.5 h-1.5 rounded-full bg-outline shrink-0" />
      <span>{formattedScore} • Cold</span>
    </span>
  );
}

export function StatusBadge({ status }) {
  if (status === 'Contacted') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container/60 text-on-secondary-container text-label-md font-label-md font-semibold whitespace-nowrap">
        <span className="material-symbols-outlined text-[14px]">check</span>
        <span>Contacted</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-low border border-outline-variant text-on-surface-variant text-label-md font-label-md whitespace-nowrap">
      <span>Pending Action</span>
    </span>
  );
}
