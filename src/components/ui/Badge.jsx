/*
 * Badge / Chip primitives.
 * <Badge> — static status pill (e.g. "New", "Certified", fuel type).
 * <Chip>  — interactive, dismissible filter chip (active-filter UI on Inventory).
 */
const tones = {
  default: 'bg-ink-700/70 text-mist border-ink-600',
  accent: 'bg-electric-500/15 text-electric-300 border-electric-500/40',
  success: 'bg-success/15 text-success border-success/30',
  neutral: 'bg-ink-800 text-slate border-ink-700',
};

export function Badge({ tone = 'default', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-1 text-xs font-semibold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function Chip({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-pill border border-electric-500/40 bg-electric-500/15 py-1 pl-3 pr-1.5 text-xs font-medium text-electric-300">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove filter ${label}`}
        className="flex h-5 w-5 items-center justify-center rounded-full text-electric-300 transition-colors hover:bg-electric-500/30 hover:text-paper"
      >
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
    </span>
  );
}
