import Container from '../ui/Container.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import Button from '../ui/Button.jsx';
import { site } from '../../data/site.js';

/*
 * Location + hours + embedded Google Map. Reused on Home and Contact.
 * Pass `compact` on Contact to drop the section header.
 */
export default function LocationMap({ compact = false }) {
  return (
    <section className={compact ? '' : 'py-section'}>
      <Container>
        {!compact && (
          <SectionHeader
            eyebrow="Visit Us"
            title="Find us in South Lake Union"
            intro={`${site.address.street}, ${site.address.line2}. Easy access off Westlake with on-site guest parking and EV charging.`}
          />
        )}

        <div className={`grid gap-8 lg:grid-cols-[1.5fr_1fr] ${compact ? '' : 'mt-10'}`}>
          {/* Map embed */}
          <div className="overflow-hidden rounded-card border border-ink-700/60">
            <iframe
              title={`Map to ${site.name}`}
              src={site.mapsEmbedSrc}
              className="h-[360px] w-full grayscale-[0.2] lg:h-full"
              style={{ border: 0, minHeight: 360 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          {/* Details card */}
          <div className="surface-card flex flex-col gap-7 p-7">
            <div>
              <h3 className="font-display text-lg font-600 text-paper">Address</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                {site.address.street}
                <br />
                {site.address.line2}
              </p>
              <Button href={site.mapsLink} variant="secondary" size="sm" className="mt-4" target="_blank" rel="noopener noreferrer">
                Get directions
              </Button>
            </div>

            <div className="hairline pt-6">
              <h3 className="font-display text-lg font-600 text-paper">Sales hours</h3>
              <ul className="mt-3 space-y-1.5 text-sm">
                {site.hours.sales.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4">
                    <span className="text-slate">{h.day}</span>
                    <span className="text-paper">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hairline pt-6">
              <h3 className="font-display text-lg font-600 text-paper">Get in touch</h3>
              <a href={site.phoneHref} className="mt-3 block font-display text-2xl font-700 text-electric-300 hover:text-electric-200">
                {site.phone}
              </a>
              <a href={`mailto:${site.salesEmail}`} className="mt-1 block text-sm text-mist hover:text-electric-300">
                {site.salesEmail}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
