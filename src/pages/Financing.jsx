import Seo from '../hooks/useSeo.jsx';
import Container from '../components/ui/Container.jsx';
import PageHero from '../components/shared/PageHero.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import LeadForm from '../components/forms/LeadForm.jsx';

const steps = [
  { n: '01', title: 'Apply in minutes', body: 'A short, secure pre-qualification with no impact to your credit score.' },
  { n: '02', title: 'Audi Financial Services', body: 'Competitive lease and finance programs direct from the captive lender.' },
  { n: '03', title: 'Transparent terms', body: 'Every figure itemized up front — no surprises at the signing table.' },
  { n: '04', title: 'Drive home', body: 'Sign digitally or in-store and take delivery the same day.' },
];

export default function Financing() {
  return (
    <>
      <Seo
        title="Financing & Trade-In"
        description="Explore Audi financing and lease options at Meridian Audi, plus get a fast trade-in value estimate. Transparent terms through Audi Financial Services."
      />
      <PageHero
        eyebrow="Financing"
        title="Financing that respects your time"
        intro="Lease or finance with Audi Financial Services, value your trade in minutes, and walk in already knowing your numbers."
      />

      {/* How it works */}
      <section className="py-section">
        <Container>
          <SectionHeader eyebrow="How It Works" title="Four steps to the driver’s seat" />
          <div className="mt-12 grid gap-px overflow-hidden rounded-card border border-ink-700/60 bg-ink-700/60 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="bg-ink-850 p-7">
                <span className="font-display text-2xl font-700 text-electric-300">{s.n}</span>
                <h3 className="mt-3 font-display text-lg font-600 text-paper">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{s.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Trade-in lead form */}
      <section className="border-t border-ink-700/60 bg-ink-900 py-section">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <span className="eyebrow mb-3">Trade-In</span>
              <h2 className="text-display-md">Estimate your trade-in value</h2>
              <p className="mt-4 max-w-prose text-mist">
                Tell us about your current vehicle and we’ll prepare a competitive trade-in estimate —
                applied directly toward your next Audi.
              </p>
              <ul className="mt-7 space-y-3">
                {['Apply your trade toward any new or certified Audi', 'Pay off your existing loan, even if upside-down', 'Get a real number from a real appraiser — not just an algorithm'].map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-mist">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0 text-electric-400" aria-hidden="true">
                      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card p-6 sm:p-8">
              <h3 className="font-display text-lg font-600">Your trade-in details</h3>
              <div className="mt-5">
                <LeadForm
                  context={{ type: 'trade-in-estimate' }}
                  fields={[
                    { name: 'vehMake', label: 'Make', type: 'text', required: true, half: true, placeholder: 'e.g. BMW' },
                    { name: 'vehModel', label: 'Model', type: 'text', required: true, half: true, placeholder: 'e.g. X3' },
                    { name: 'vehYear', label: 'Year', type: 'text', required: true, half: true, placeholder: 'e.g. 2021' },
                    { name: 'vehMileage', label: 'Mileage', type: 'text', required: true, half: true, placeholder: 'e.g. 38,000' },
                    {
                      name: 'condition',
                      label: 'Overall condition',
                      kind: 'select',
                      required: true,
                      options: ['Excellent', 'Good', 'Fair', 'Poor'],
                    },
                    'firstName',
                    'lastName',
                    'email',
                    'phone',
                  ]}
                  submitLabel="Get my estimate"
                  successTitle="Estimate request received"
                  successMessage="Thanks — an appraiser will email your trade-in estimate shortly."
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
