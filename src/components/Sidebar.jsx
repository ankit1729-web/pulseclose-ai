export function Sidebar({ activeView, onSelectView, onResetDemo }) {
  const navItems = [
    { id: 'leads', label: 'Leads', icon: 'group' },
    { id: 'campaigns', label: 'Campaigns', icon: 'campaign' },
    { id: 'analytics', label: 'Analytics', icon: 'bar_chart' },
  ];

  return (
    <aside className="hidden lg:flex flex-col justify-between fixed left-0 top-0 h-screen w-60 bg-surface-container-lowest border-r border-outline-variant z-30">
      <div className="flex flex-col justify-between h-full px-3 py-4">
        <div>
          {/* Brand Header */}
          <div className="flex items-center gap-3 px-3 py-2 mb-6">
            <div className="w-8 h-8 rounded-xl bg-primary-container flex items-center justify-center text-on-primary shadow-sm shrink-0">
              <span
                className="material-symbols-outlined text-[18px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                bolt
              </span>
            </div>
            <div className="text-title-lg font-title-lg text-on-surface leading-tight">
              PulseClose AI
            </div>
          </div>

          {/* Navigation Links: Leads, Campaigns, Analytics */}
          <nav aria-label="Sidebar Navigation" className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectView(item.id)}
                  className={
                    isActive
                      ? 'w-full flex items-center gap-3 px-3 py-2 rounded-xl bg-primary-fixed/60 text-primary font-semibold text-label-lg transition-all duration-150 active:scale-[0.98]'
                      : 'w-full flex items-center gap-3 px-3 py-2 rounded-xl text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface text-label-lg font-label-lg transition-all duration-150 active:scale-[0.98]'
                  }
                >
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom Info & Subtle Reset Demo Data */}
        <div className="pt-4 border-t border-outline-variant/60 space-y-2.5">
          <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/60">
            <div className="text-label-md font-label-md text-on-surface font-semibold">
              AI Scoring Engine
            </div>
            <p className="text-body-sm font-body-sm text-on-surface-variant mt-0.5">
              Real-time intent &amp; signal tracking active.
            </p>
          </div>

          <button
            type="button"
            onClick={onResetDemo}
            className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-label-md font-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low border border-transparent hover:border-outline-variant/70 transition-all duration-150 active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-[16px]">
              restart_alt
            </span>
            <span>Reset Demo Data</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
