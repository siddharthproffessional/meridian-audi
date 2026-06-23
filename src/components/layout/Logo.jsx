import { Link } from 'react-router-dom';

/*
 * Text wordmark logo (no brand logo asset provided, so a clean typographic mark
 * consistent with the display font). The four-ring motif is suggested with a
 * small SVG glyph using the electric accent.
 */
export default function Logo({ className = '' }) {
  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="Meridian Audi — home"
    >
      {/* Four overlapping rings glyph */}
      <svg width="42" height="16" viewBox="0 0 64 24" fill="none" aria-hidden="true" className="shrink-0">
        {[0, 13, 26, 39].map((x) => (
          <circle
            key={x}
            cx={x + 9}
            cy="12"
            r="8"
            stroke="currentColor"
            strokeWidth="2.2"
            className="text-electric-400 transition-colors group-hover:text-electric-300"
          />
        ))}
      </svg>
      <span className="font-display text-lg font-700 leading-none tracking-tight text-paper">
        Meridian <span className="text-electric-300">Audi</span>
      </span>
    </Link>
  );
}
