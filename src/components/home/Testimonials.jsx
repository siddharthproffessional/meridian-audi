import Container from '../ui/Container.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import { site } from '../../data/site.js';

/* Static placeholder testimonials + aggregate Google-style rating. */
const reviews = [
  {
    quote:
      'Bought my Q4 e-tron here and the experience was genuinely pressure-free. They walked me through charging at home and even set up my Audi app before I left.',
    name: 'Priya N.',
    detail: '2026 Q4 e-tron · Verified buyer',
  },
  {
    quote:
      'The transparent pricing is real. The out-the-door number matched the quote to the dollar. My third Audi from Meridian and the reason I keep coming back.',
    name: 'Marcus T.',
    detail: '2026 S5 Sportback · Verified buyer',
  },
  {
    quote:
      'Service department is top tier. Loaner was ready, RS6 came back detailed, and the tech actually explained what they did. Worth the drive from Bellevue.',
    name: 'Dana R.',
    detail: 'Service customer · 4 years',
  },
];

function Stars({ score = 5, className = '' }) {
  return (
    <div className={`flex gap-0.5 ${className}`} aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 20 20" className={i <= Math.round(score) ? 'text-warning' : 'text-ink-600'} fill="currentColor">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 15l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-section">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader eyebrow="Reviews" title="Trusted by Seattle’s Audi owners" />
          {/* Aggregate rating card (placeholder static data) */}
          <div className="flex items-center gap-4 rounded-card border border-ink-700/60 bg-ink-850 px-5 py-4">
            <span className="font-display text-4xl font-700 text-paper">{site.rating.score}</span>
            <div>
              <Stars score={site.rating.score} />
              <p className="mt-1 text-xs text-slate">
                {site.rating.count.toLocaleString()} Google reviews
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="surface-card flex flex-col p-7 transition-colors hover:border-electric-500/40"
            >
              <Stars score={5} className="mb-4" />
              <blockquote className="flex-1 text-base leading-relaxed text-mist">“{r.quote}”</blockquote>
              <figcaption className="mt-6 border-t border-ink-700/60 pt-4">
                <p className="font-display text-sm font-600 text-paper">{r.name}</p>
                <p className="mt-0.5 text-xs text-slate">{r.detail}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 text-xs text-slate-dim">
          Ratings and reviews shown are illustrative placeholder data.
        </p>
      </Container>
    </section>
  );
}
