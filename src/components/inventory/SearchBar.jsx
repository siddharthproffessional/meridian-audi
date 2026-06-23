/* Free-text search input with a leading magnifier and clear button. */
export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
          <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.7" />
          <path d="M14 14l3.5 3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      </span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search make, model, or trim…"
        aria-label="Search inventory"
        className="h-12 w-full rounded-xl border border-ink-600 bg-ink-900 pl-11 pr-4 text-paper placeholder:text-slate-dim transition-colors focus:border-electric-400 focus:outline-none"
      />
    </div>
  );
}
