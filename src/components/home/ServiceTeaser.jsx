import Container from '../ui/Container.jsx';
import Button from '../ui/Button.jsx';

const SERVICE_IMG =
  'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80';

/* Service department teaser — split layout, image + value props + CTA. */
const points = [
  'Audi genuine parts & fluids',
  'Complimentary multi-point inspection',
  'Loaner vehicles for major service',
  'Express lane for oil & tire service',
];

export default function ServiceTeaser() {
  return (
    <section className="border-t border-ink-700/60 bg-ink-900 py-section">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image */}
          <div className="relative overflow-hidden rounded-card border border-ink-700/60">
            <div className="aspect-[4/3] bg-ink-850">
              <img
                src={SERVICE_IMG}
                alt="Audi technician performing service in the Meridian Audi shop"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-tr from-ink-950/50 to-transparent" />
          </div>

          {/* Copy */}
          <div>
            <span className="eyebrow mb-3">Service & Parts</span>
            <h2 className="text-display-md text-balance">
              Care that keeps your Audi feeling factory-new
            </h2>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-mist">
              Our Audi Sport certified technicians use OEM diagnostics and genuine parts on every
              visit — from routine maintenance to high-performance RS service.
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm text-mist">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0 text-electric-400" aria-hidden="true">
                    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button to="/service" size="lg">Schedule Service</Button>
              <Button to="/service" size="lg" variant="secondary">Order Parts</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
