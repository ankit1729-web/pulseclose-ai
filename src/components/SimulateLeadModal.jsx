import { useEffect, useState } from 'react';
import { parseCompanyAndRole } from '../data/leads';

export function SimulateLeadModal({
  isOpen,
  onClose,
  onAddLead,
  isSubmitting,
}) {
  const [name, setName] = useState('');
  const [companyRole, setCompanyRole] = useState('');
  const [budget, setBudget] = useState('');
  const [pricingVisits, setPricingVisits] = useState('3');
  const [daysStalled, setDaysStalled] = useState('0');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !companyRole.trim() || !message.trim() || isSubmitting) {
      return;
    }

    const { role, company } = parseCompanyAndRole(companyRole);
    const succeeded = await onAddLead({
      name: name.trim(),
      role,
      company,
      dealValue: Math.max(1000, Number(budget) || 10000),
      pricingVisits: Math.max(0, parseInt(pricingVisits, 10) || 0),
      daysStalled: Math.max(0, parseInt(daysStalled, 10) || 0),
      inquiry: message.trim(),
    });

    if (succeeded) {
      setName('');
      setCompanyRole('');
      setBudget('');
      setPricingVisits('3');
      setDaysStalled('0');
      setMessage('');
    }
  };

  return (
    <div
      aria-modal="true"
      role="dialog"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="fixed inset-0 bg-on-surface/30 backdrop-blur-xs"
        onClick={() => {
          if (!isSubmitting) onClose();
        }}
      />

      <div className="relative w-full max-w-md bg-surface-container-lowest border border-outline-variant rounded-xl shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-primary">
              bolt
            </span>
            <h2 className="text-title-md font-title-md text-on-surface">
              Simulate New Lead
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            disabled={isSubmitting}
            onClick={onClose}
            className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label
              htmlFor="sim-name"
              className="block text-label-md font-label-md text-on-surface-variant mb-1.5"
            >
              Lead Name
            </label>
            <input
              id="sim-name"
              type="text"
              required
              disabled={isSubmitting}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Jordan Vance"
              className="w-full h-9 px-3 rounded-xl border border-outline-variant bg-surface-container-lowest text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="sim-company"
              className="block text-label-md font-label-md text-on-surface-variant mb-1.5"
            >
              Company &amp; Role
            </label>
            <input
              id="sim-company"
              type="text"
              required
              disabled={isSubmitting}
              value={companyRole}
              onChange={(e) => setCompanyRole(e.target.value)}
              placeholder="e.g., VP Sales at Northstar Cloud"
              className="w-full h-9 px-3 rounded-xl border border-outline-variant bg-surface-container-lowest text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-1">
              <label
                htmlFor="sim-budget"
                className="block text-label-md font-label-md text-on-surface-variant mb-1.5"
              >
                Budget ($)
              </label>
              <input
                id="sim-budget"
                type="number"
                min={1000}
                step={500}
                required
                disabled={isSubmitting}
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="24000"
                className="w-full h-9 px-3 rounded-xl border border-outline-variant bg-surface-container-lowest text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 tabular-nums disabled:opacity-60"
              />
            </div>
            <div className="col-span-1">
              <label
                htmlFor="sim-visits"
                className="block text-label-md font-label-md text-on-surface-variant mb-1.5"
              >
                Pricing Visits
              </label>
              <input
                id="sim-visits"
                type="number"
                min={0}
                disabled={isSubmitting}
                value={pricingVisits}
                onChange={(e) => setPricingVisits(e.target.value)}
                className="w-full h-9 px-3 rounded-xl border border-outline-variant bg-surface-container-lowest text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 tabular-nums disabled:opacity-60"
              />
            </div>
            <div className="col-span-1">
              <label
                htmlFor="sim-stalled"
                className="block text-label-md font-label-md text-on-surface-variant mb-1.5"
              >
                Days Stalled
              </label>
              <input
                id="sim-stalled"
                type="number"
                min={0}
                disabled={isSubmitting}
                value={daysStalled}
                onChange={(e) => setDaysStalled(e.target.value)}
                className="w-full h-9 px-3 rounded-xl border border-outline-variant bg-surface-container-lowest text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 tabular-nums disabled:opacity-60"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="sim-message"
              className="block text-label-md font-label-md text-on-surface-variant mb-1.5"
            >
              Inquiry Message
            </label>
            <textarea
              id="sim-message"
              rows={3}
              required
              disabled={isSubmitting}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g., Looking for enterprise pricing and SOC2 compliance docs this week."
              className="w-full p-3 rounded-xl border border-outline-variant bg-surface-container-lowest text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low text-label-lg font-label-lg transition-colors whitespace-nowrap disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-container text-on-primary text-label-lg font-label-lg shadow-sm transition-all whitespace-nowrap ${
                isSubmitting
                  ? 'opacity-80 cursor-wait'
                  : 'hover:bg-primary active:scale-[0.98]'
              }`}
            >
              {isSubmitting && (
                <svg
                  className="animate-spin h-4 w-4 text-on-primary shrink-0"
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
              )}
              <span>
                {isSubmitting ? 'Scoring with AI...' : 'Score & Add Lead'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
