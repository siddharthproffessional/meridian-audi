import Seo from '../hooks/useSeo.jsx';
import Container from '../components/ui/Container.jsx';
import PageHero from '../components/shared/PageHero.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import Button from '../components/ui/Button.jsx';

const timeline = [
  { year: '1998', title: 'Founded on Westlake', body: 'Meridian opens its doors as a single-rooftop Audi store with eight employees and a belief that the relationship matters more than the transaction.' },
  { year: '2011', title: 'Audi Sport certified', body: 'Our service center earns Audi Sport certification, equipping our techs to service the full RS and S performance range in-house.' },
  { year: '2019', title: 'EV-first showroom', body: 'We install six DC fast chargers and become one of Washington’s highest-volume e-tron retailers.' },
  { year: '2025', title: 'Magna Society honors', body: 'Recognized with Audi’s Magna Society award for excellence in sales, service, and customer experience.' },
];

const team = [
  { name: 'Elena Marquez', role: 'General Manager', initials: 'EM' },
  { name: 'David Chen', role: 'New Vehicle Director', initials: 'DC' },
  { name: 'Aisha Patel', role: 'Finance Director', initials: 'AP' },
  { name: 'Marcus Hill', role: 'Service Manager', initials: 'MH' },
  { name: 'Sofia Romano', role: 'e-tron Specialist', initials: 'SR' },
  { name: 'James Okafor', role: 'Pre-Owned Manager', initials: 'JO' },
];

const awards = [
  'Audi Magna Society — 2025',
  'Audi Sport Certified Dealer',
  'DealerRater Consumer Satisfaction',
  'Seattle Met "Best of the City" — Service',
];

export default function About() {
  return (
    <>
      <Seo
        title="About Meridian Audi"
        description="Since 1998, Meridian Audi has served Seattle as a single-rooftop Audi store built around service, transparency, and the drive. Meet our team and history."
      />
      <PageHero
        eyebrow="About Us"
        title="Seattle’s Audi store since 1998"
        intro="One rooftop. One brand. A quarter-century of putting the relationship ahead of the transaction — and the drive ahead of everything."
      />

      {/* History timeline */}
      <section className="py-section">
        <Container>
          <SectionHeader eyebrow="Our Story" title="A history measured in relationships, not just sales" />
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((t) => (
              <li key={t.year} className="relative">
                <div className="font-display text-3xl font-700 text-electric-300">{t.year}</div>
                <div className="my-4 h-px bg-ink-700" />
                <h3 className="font-display text-lg font-600 text-paper">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{t.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Team */}
      <section className="border-y border-ink-700/60 bg-ink-900 py-section">
        <Container>
          <SectionHeader eyebrow="The Team" title="The people behind the four rings" intro="Placeholder team members — swap in real staff photos and bios for launch." />
          <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {team.map((p) => (
              <div key={p.name} className="surface-card flex flex-col items-center p-5 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-electric-sheen font-display text-lg font-700 text-ink-950">
                  {p.initials}
                </span>
                <h3 className="mt-4 font-display text-sm font-600 text-paper">{p.name}</h3>
                <p className="mt-0.5 text-xs text-slate">{p.role}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Awards */}
      <section className="py-section">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <SectionHeader eyebrow="Recognition" title="Awards & certifications" intro="We’re proud of the recognition — but prouder of the reviews that earn it." />
            <ul className="grid gap-3 sm:grid-cols-2">
              {awards.map((a) => (
                <li key={a} className="surface-card flex items-center gap-3 p-4 text-sm text-paper">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0 text-electric-400" aria-hidden="true">
                    <path d="M12 2l2.4 4.9L20 7.7l-4 3.9.9 5.5L12 14.5 7.1 17l.9-5.5-4-3.9 5.6-.8L12 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                  </svg>
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-14 flex flex-col items-start gap-4 rounded-card border border-electric-700/30 bg-electric-500/10 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-display-sm">Ready to experience the difference?</h3>
              <p className="mt-2 text-mist">Browse our inventory or stop by the showroom in South Lake Union.</p>
            </div>
            <Button to="/inventory" size="lg">Browse Inventory</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
