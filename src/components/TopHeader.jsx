import { useRef } from 'react';

export function TopHeader({
  activeView,
  onSelectView,
  onOpenSimulate,
  onCsvFileSelected,
  isCsvLoading,
  onNotifyClick,
}) {
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      onCsvFileSelected(file);
      event.target.value = '';
    }
  };

  return (
    <header className="sticky top-0 z-20 bg-surface-container-lowest/95 backdrop-blur border-b border-outline-variant">
      <div className="flex justify-between items-center w-full px-4 sm:px-6 h-16 max-w-7xl mx-auto gap-3">
        {/* Left: Mobile Brand + Desktop View Title + Live Workspace Pill */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex lg:hidden items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-primary-container flex items-center justify-center text-on-primary shrink-0">
              <span
                className="material-symbols-outlined text-[18px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                bolt
              </span>
            </div>
            <span className="text-title-md font-title-md text-on-surface whitespace-nowrap">
              PulseClose AI
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-2.5">
            <h1 className="text-title-lg font-title-lg text-on-surface whitespace-nowrap">
              {activeView === 'analytics'
                ? 'Pipeline Analytics'
                : activeView === 'campaigns'
                  ? 'Objection-to-Campaigns'
                  : 'Lead Intelligence'}
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container/40 text-on-secondary-container text-label-md font-label-md whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
              <span>Live Workspace</span>
            </span>
          </div>

          {/* Mobile View Switcher */}
          <div className="flex lg:hidden items-center gap-1 bg-surface-container-low border border-outline-variant/80 p-0.5 rounded-lg">
            <button
              type="button"
              onClick={() => onSelectView('leads')}
              className={`px-2 py-1 rounded text-label-md font-label-md whitespace-nowrap ${
                activeView === 'leads'
                  ? 'bg-surface-container-lowest text-primary font-semibold shadow-sm'
                  : 'text-on-surface-variant'
              }`}
            >
              Leads
            </button>
            <button
              type="button"
              onClick={() => onSelectView('campaigns')}
              className={`px-2 py-1 rounded text-label-md font-label-md whitespace-nowrap ${
                activeView === 'campaigns'
                  ? 'bg-surface-container-lowest text-primary font-semibold shadow-sm'
                  : 'text-on-surface-variant'
              }`}
            >
              Campaigns
            </button>
            <button
              type="button"
              onClick={() => onSelectView('analytics')}
              className={`px-2 py-1 rounded text-label-md font-label-md whitespace-nowrap ${
                activeView === 'analytics'
                  ? 'bg-surface-container-lowest text-primary font-semibold shadow-sm'
                  : 'text-on-surface-variant'
              }`}
            >
              Analytics
            </button>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,text/csv"
            className="hidden"
            onChange={handleFileChange}
          />
          <button
            type="button"
            disabled={isCsvLoading}
            onClick={() => fileInputRef.current?.click()}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant text-on-surface text-label-lg font-label-lg transition-all duration-150 whitespace-nowrap ${
              isCsvLoading
                ? 'opacity-70 cursor-wait'
                : 'hover:bg-surface-container-low active:scale-[0.98]'
            }`}
          >
            {isCsvLoading ? (
              <svg
                className="animate-spin h-4 w-4 text-primary shrink-0"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
            ) : (
              <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                upload_file
              </span>
            )}
            <span>{isCsvLoading ? 'Scoring CSV...' : 'Upload CSV'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSimulate}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary-container hover:bg-primary text-on-primary text-label-lg font-label-lg transition-all duration-150 active:scale-[0.98] shadow-sm whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>Simulate New Lead</span>
          </button>

          <button
            type="button"
            aria-label="Notifications"
            onClick={onNotifyClick}
            className="relative p-2 rounded-xl text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-all duration-150"
          >
            <span className="material-symbols-outlined text-[20px]">
              notifications
            </span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error" />
          </button>

          <div
            aria-label="User profile"
            title="Alex Rivera • RevOps Lead"
            className="w-8 h-8 rounded-full bg-primary-fixed border border-outline-variant flex items-center justify-center text-primary text-label-md font-label-md font-semibold shrink-0 select-none"
          >
            AR
          </div>
        </div>
      </div>
    </header>
  );
}
