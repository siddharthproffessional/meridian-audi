import Seo from '../hooks/useSeo.jsx';
import Container from '../components/ui/Container.jsx';
import PageHero from '../components/shared/PageHero.jsx';
import Button from '../components/ui/Button.jsx';
import { site } from '../data/site.js';

const openings = [
  { title: 'Audi Brand Specialist', dept: 'Sales', type: 'Full-time', location: 'Seattle, WA', body: 'Guide guests through the Audi lineup with product expertise and a no-pressure approach. Experience preferred, attitude required.' },
  { title: 'Audi Sport Certified Technician', dept: 'Service', type: 'Full-time', location: 'Seattle, WA', body: 'Diagnose and service the full Audi range, including RS and e-tron. Factory certification and relocation assistance available.' },
  { title: 'EV Delivery Concierge', dept: 'Sales', type: 'Full-time', location: 'Seattle, WA', body: 'Own the e-tron delivery experience — home charging setup, Audi app onboarding, and the first 90 days of ownership.' },
  { title: 'Finance & Insurance Manager', dept: 'Finance', type: 'Full-time', location: 'Seattle, WA', body: 'Structure transparent, compliant deals through Audi Financial Services and protect every customer’s trust.' },
];

const perks = ['Top-of-market pay plans', 'Medical, dental & 401(k) match', 'Audi vehicle purchase program', 'Ongoing factory training & certification'];

export default function Careers() {
  return (
    <>
      <Seo
        title="Careers"
        description="Join the Meridian Audi team in Seattle. Explore open roles in sales, service, and finance, plus our benefits and culture."
      />
      <PageHero
        eyebrow="Careers"
        title="Build your career with the four rings"
        intro="We hire for character and train for skill. If you care about the craft of a great customer experience, we’d love to meet you."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          {perks.map((p) => (
            <span key={p} className="rounded-pill border border-ink-600 bg-ink-850 px-4 py-2 text-sm text-mist">
              {p}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="py-section">
        <Container>
          <h2 className="text-display-sm">Open positions</h2>
          <div className="mt-8 space-y-4">
            {openings.map((job) => (
              <div
                key={job.title}
                className="surface-card flex flex-col gap-4 p-6 transition-colors hover:border-electric-500/40 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg font-600 text-paper">{job.title}</h3>
                    <span className="rounded-pill bg-electric-500/15 px-2.5 py-0.5 text-xs font-semibold text-electric-300">
                      {job.dept}
                    </span>
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mist">{job.body}</p>
                  <p className="mt-3 text-xs text-slate">
                    {job.type} · {job.location}
                  </p>
                </div>
                <Button href={`mailto:${site.salesEmail}?subject=Application: ${encodeURIComponent(job.title)}`} variant="secondary" size="md" className="shrink-0">
                  Apply
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-card border border-ink-700/60 bg-ink-900 p-8 text-center">
            <h3 className="font-display text-display-sm">Don’t see your role?</h3>
            <p className="mx-auto mt-2 max-w-md text-mist">
              We’re always looking for great people. Send your resume and tell us how you’d make
              Meridian better.
            </p>
            <Button href={`mailto:${site.salesEmail}?subject=General Application`} size="lg" className="mt-6">
              Send your resume
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
