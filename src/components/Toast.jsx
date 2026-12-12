export function Toast({ toast, onDismiss }) {
  if (!toast?.message) return null;

  const isError = toast.type === 'error';

  return (
    <div
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      className={
        isError
          ? 'fixed bottom-5 right-5 z-50 max-w-md flex items-center gap-2.5 px-4 py-3 rounded-xl bg-error-container text-on-error-container border border-error/30 text-body-sm font-body-sm shadow-lg'
          : 'fixed bottom-5 right-5 z-50 max-w-md flex items-center gap-2.5 px-4 py-3 rounded-xl bg-inverse-surface text-inverse-on-surface text-body-sm font-body-sm shadow-lg'
      }
    >
      <span
        className={`material-symbols-outlined text-[18px] shrink-0 ${
          isError ? 'text-error' : 'text-secondary-fixed'
        }`}
      >
        {isError ? 'error' : 'check_circle'}
      </span>
      <span className="flex-1">{toast.message}</span>
      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={onDismiss}
          className="p-0.5 rounded opacity-70 hover:opacity-100 transition-opacity"
        >
          <span className="material-symbols-outlined text-[16px]">close</span>
        </button>
      )}
    </div>
  );
}
