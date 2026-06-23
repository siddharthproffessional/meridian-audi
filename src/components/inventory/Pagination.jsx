/* Simple, accessible numbered pagination. */
export default function Pagination({ page, pageCount, onChange }) {
  if (pageCount <= 1) return null;

  const pages = Array.from({ length: pageCount }, (_, i) => i + 1);

  const btn =
    'flex h-10 min-w-[2.5rem] items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors';

  return (
    <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Inventory pages">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className={`${btn} border-ink-600 text-mist hover:border-electric-400 hover:text-electric-300 disabled:opacity-40 disabled:hover:border-ink-600 disabled:hover:text-mist`}
        aria-label="Previous page"
      >
        ‹
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onChange(p)}
          aria-current={p === page ? 'page' : undefined}
          className={`${btn} ${
            p === page
              ? 'border-electric-500 bg-electric-500/15 text-electric-300'
              : 'border-ink-600 text-mist hover:border-electric-400 hover:text-electric-300'
          }`}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === pageCount}
        className={`${btn} border-ink-600 text-mist hover:border-electric-400 hover:text-electric-300 disabled:opacity-40 disabled:hover:border-ink-600 disabled:hover:text-mist`}
        aria-label="Next page"
      >
        ›
      </button>
    </nav>
  );
}
