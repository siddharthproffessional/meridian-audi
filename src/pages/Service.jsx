import Seo from '../hooks/useSeo.jsx';
import Container from '../components/ui/Container.jsx';
import PageHero from '../components/shared/PageHero.jsx';
import LeadForm from '../components/forms/LeadForm.jsx';
import { site } from '../data/site.js';

const services = [
  { title: 'Scheduled maintenance', body: 'Factory-interval service with genuine Audi parts and fluids.' },
  { title: 'Brakes & tires', body: 'OEM brake service and a full tire center with all-season and performance options.' },
  { title: 'Battery & EV service', body: 'High-voltage diagnostics and software updates for e-tron models.' },
  { title: 'Collision & bodywork', body: 'Audi-certified collision repair to factory specification.' },
  { title: 'Diagnostics', body: 'Dealer-level diagnostics that read every module your Audi has.' },
  { title: 'Parts & accessories', body: 'Genuine Audi parts and Audi Sport accessories, ordered to your VIN.' },
];

export default function Service() {
  return (
    <>
      <Seo
        title="Service & Parts"
        description="Schedule Audi service at Meridian Audi in Seattle. Audi Sport certified technicians, genuine parts, loaner vehicles, and an express service lane."
      />
      <PageHero
        eyebrow="Service & Parts"
        title="Audi Sport certified care"
        intro="From routine maintenance to performance RS service, our certified technicians keep your Audi running exactly as Ingolstadt intended."
      />

      {/* Services grid */}
      <section className="py-section">
        <Container>
          <div className="grid gap-px overflow-hidden rounded-card border border-ink-700/60 bg-ink-700/60 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="bg-ink-850 p-7 transition-colors hover:bg-ink-800">
                <h3 className="font-display text-lg font-600 text-paper">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{s.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Form + hours */}
      <section className="border-t border-ink-700/60 bg-ink-900 py-section">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
            {/* Service request form */}
            <div>
              <span className="eyebrow mb-3">Schedule Service</span>
              <h2 className="text-display-md">Request a service appointment</h2>
              <p className="mt-3 max-w-prose text-mist">
                Tell us about your Audi and what it needs — our service team will confirm a time that
                works for you.
              </p>
              <div className="mt-8 max-w-2xl">
                <LeadForm
                  context={{ type: 'service-request' }}
                  fields={[
                    'firstName',
                    'lastName',
                    'email',
                    'phone',
                    { name: 'model', label: 'Vehicle model', type: 'text', required: true, half: true, placeholder: 'e.g. Q5, e-tron GT' },
                    { name: 'year', label: 'Model year', type: 'text', required: true, half: true, placeholder: 'e.g. 2024' },
                    {
                      name: 'serviceType',
                      label: 'Service needed',
                      kind: 'select',
                      required: true,
                      options: ['Scheduled maintenance', 'Brakes & tires', 'Battery / EV', 'Diagnostics', 'Collision / bodywork', 'Other'],
                    },
                    { name: 'message', label: 'Details', kind: 'textarea', placeholder: 'Describe any symptoms or requests…' },
                  ]}
                  submitLabel="Request appointment"
                  successTitle="Service request received"
                  successMessage="Thanks — our service team will call to confirm your appointment time."
                />
              </div>
            </div>

            {/* Hours / contact rail */}
            <aside className="space-y-6">
              <div className="surface-card p-6">
                <h3 className="font-display text-lg font-600">Service hours</h3>
                <ul className="mt-4 space-y-2 text-sm">
                  {site.hours.service.map((h) => (
                    <li key={h.day} className="flex justify-between gap-4">
                      <span className="text-slate">{h.day}</span>
                      <span className="text-paper">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="surface-card p-6">
                <h3 className="font-display text-lg font-600">Service department</h3>
                <a href={site.phoneHref} className="mt-3 block font-display text-2xl font-700 text-electric-300">
                  {site.phone}
                </a>
                <a href={`mailto:${site.serviceEmail}`} className="mt-1 block text-sm text-mist hover:text-electric-300">
                  {site.serviceEmail}
                </a>
                <p className="mt-4 text-sm text-mist">
                  {site.address.street}
                  <br />
                  {site.address.line2}
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
