import Container from '../ui/Container.jsx';
import Button from '../ui/Button.jsx';
import { site } from '../../data/site.js';

/*
 * Full-bleed hero. Dark automotive backdrop with an electric vignette and a
 * midnight fade so headline copy stays AA-legible over the photograph. Real
 * brand voice — not "Find Your Next Car".
 */
const HERO_IMG =
  'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=2000&q=80';

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[88vh] items-center overflow-hidden">
      {/* Background photo */}
      <img
        src={HERO_IMG}
        alt="Audi e-tron GT parked under city lights at dusk"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        fetchpriority="high"
      />
      {/* Tonal overlays for contrast + accent energy */}
      <div className="absolute inset-0 -z-10 bg-ink-950/55" />
      <div className="absolute inset-0 -z-10 bg-hero-vignette" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-midnight-fade" />

      <Container className="relative pt-28">
        <div className="max-w-3xl animate-fade-up">
          <span className="eyebrow mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-electric-400" />
            {site.city} · Authorized Audi Dealer
          </span>
          <h1 className="text-display-xl text-balance">
            The four rings,<br />
            <span className="text-electric-300">elevated by Meridian.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
            From the all-electric e-tron GT to the quattro-everything Q-series, every Audi on our
            floor is delivered with transparent pricing and Audi Sport certified care. No pressure —
            just the drive.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/inventory" size="lg">
              Browse Inventory
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Button>
            <Button to="/contact" size="lg" variant="secondary">
              Schedule a Test Drive
            </Button>
          </div>

          {/* Trust strip */}
          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-ink-700/60 pt-7">
            {[
              { k: '4.9★', v: '1,284 reviews' },
              { k: '60+', v: 'Audi in stock' },
              { k: '#1', v: 'EV volume in WA' },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-2xl font-700 text-paper">{s.k}</dt>
                <dd className="mt-1 text-xs text-slate">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
