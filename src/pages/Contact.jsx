import Seo from '../hooks/useSeo.jsx';
import Container from '../components/ui/Container.jsx';
import PageHero from '../components/shared/PageHero.jsx';
import LeadForm from '../components/forms/LeadForm.jsx';
import LocationMap from '../components/shared/LocationMap.jsx';
import { site } from '../data/site.js';

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact & Location"
        description={`Contact Meridian Audi in Seattle. Visit us at ${site.address.street}, call ${site.phone}, or send a message. Open 7 days a week.`}
      />
      <PageHero
        eyebrow="Contact"
        title="Let’s talk"
        intro="Questions about a vehicle, a trade, or a test drive? Reach out — we respond fast and we never pressure."
      />

      <section className="py-section">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
            {/* Contact form */}
            <div>
              <h2 className="text-display-sm">Send us a message</h2>
              <p className="mt-2 max-w-prose text-mist">
                Fill out the form and a Meridian Audi specialist will get back to you, usually within
                the hour during business hours.
              </p>
              <div className="mt-8 max-w-2xl">
                <LeadForm
                  context={{ type: 'general-contact' }}
                  fields={[
                    'firstName',
                    'lastName',
                    'email',
                    'phone',
                    {
                      name: 'topic',
                      label: 'How can we help?',
                      kind: 'select',
                      required: true,
                      options: ['Buying a vehicle', 'Scheduling a test drive', 'Trade-in / financing', 'Service question', 'Something else'],
                    },
                    { name: 'message', label: 'Message', kind: 'textarea', required: true, placeholder: 'Tell us a bit more…' },
                  ]}
                  submitLabel="Send message"
                />
              </div>
            </div>

            {/* Quick contact rail */}
            <aside className="space-y-5">
              <div className="surface-card p-6">
                <h3 className="font-display text-lg font-600">Call or email</h3>
                <a href={site.phoneHref} className="mt-3 block font-display text-2xl font-700 text-electric-300">
                  {site.phone}
                </a>
                <a href={`mailto:${site.salesEmail}`} className="mt-1 block text-sm text-mist hover:text-electric-300">
                  {site.salesEmail}
                </a>
              </div>
              <div className="surface-card p-6">
                <h3 className="font-display text-lg font-600">Showroom hours</h3>
                <ul className="mt-4 space-y-2 text-sm">
                  {site.hours.sales.map((h) => (
                    <li key={h.day} className="flex justify-between gap-4">
                      <span className="text-slate">{h.day}</span>
                      <span className="text-paper">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Map */}
      <section className="border-t border-ink-700/60 bg-ink-900 py-section">
        <Container>
          <h2 className="mb-8 text-display-sm">Visit the showroom</h2>
        </Container>
        <LocationMap compact />
      </section>
    </>
  );
}
