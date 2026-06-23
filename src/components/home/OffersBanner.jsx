import Container from '../ui/Container.jsx';

/*
 * Current offers / incentives ribbon. Scrolling marquee on desktop, static
 * stack on mobile. Placeholder incentive copy — a real store would pull these
 * from an offers CMS.
 */
const offers = [
  '0.9% APR financing on select 2026 A4 & A5 models',
  '$7,500 Audi e-tron lease bonus through month-end',
  'Complimentary first 2 years of scheduled maintenance',
  'Up to $2,000 loyalty credit for returning Audi owners',
  'Federal EV charging credit assistance available',
];

export default function OffersBanner() {
  return (
    <section aria-label="Current offers" className="border-y border-electric-700/30 bg-electric-500/10">
      <Container className="flex items-center gap-4 py-3">
        <span className="shrink-0 rounded-pill bg-electric px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink-950">
          Offers
        </span>
        {/* Marquee track (duplicated for seamless loop) */}
        <div className="no-scrollbar relative flex-1 overflow-hidden">
          <div className="flex w-max gap-10 whitespace-nowrap motion-safe:animate-marquee">
            {[...offers, ...offers].map((o, i) => (
              <span key={i} className="flex items-center gap-3 text-sm text-mist">
                <span className="h-1 w-1 rounded-full bg-electric-400" aria-hidden="true" />
                {o}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
