import Container from '../ui/Container.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';

/* "Why buy from Meridian Audi" — differentiators with inline SVG icons. */
const highlights = [
  {
    title: 'Audi Sport certified techs',
    body: 'Factory-trained specialists and OEM diagnostics for everything from a TFSI tune-up to RS service.',
    icon: (
      <path d="M12 2l2.4 4.9L20 7.7l-4 3.9.9 5.5L12 14.5 7.1 17l.9-5.5-4-3.9 5.6-.8L12 2z" />
    ),
  },
  {
    title: 'Transparent pricing',
    body: 'Every window sticker and out-the-door figure is itemized up front. No surprise add-ons at signing.',
    icon: <path d="M3 6h18M3 12h18M3 18h12" strokeLinecap="round" />,
  },
  {
    title: 'Complimentary loaners',
    body: 'In for service over two hours? Drive a comparable Audi on us while we look after yours.',
    icon: <path d="M5 13l2-5h10l2 5M5 13h14v4H5v-4zm2 4v2m10-2v2" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    title: 'EV charging on site',
    body: 'Six 150kW DC fast chargers in our showroom — top up while you browse the e-tron lineup.',
    icon: <path d="M11 3L5 13h5l-1 8 7-11h-5l0-7z" strokeLinejoin="round" />,
  },
];

export default function BrandHighlights() {
  return (
    <section className="border-y border-ink-700/60 bg-ink-900 py-section">
      <Container>
        <SectionHeader
          eyebrow="Why Meridian"
          title="A dealership built around the drive, not the deal"
          intro="We earn the relationship after the sale — with service, transparency, and care that keeps Seattle’s Audi owners coming back."
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-card border border-ink-700/60 bg-ink-700/60 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.title} className="group bg-ink-850 p-7 transition-colors hover:bg-ink-800">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-electric-500/15 text-electric-300 transition-transform duration-300 group-hover:scale-110">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  {h.icon}
                </svg>
              </span>
              <h3 className="mt-5 font-display text-lg font-600 text-paper">{h.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{h.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
