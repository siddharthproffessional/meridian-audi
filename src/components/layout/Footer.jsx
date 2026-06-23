import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import Container from '../ui/Container.jsx';
import { site, navLinks } from '../../data/site.js';

const inventoryLinks = [
  { label: 'New Audi', to: '/inventory?condition=New' },
  { label: 'Audi Certified', to: '/inventory?condition=Certified' },
  { label: 'Electric & e-tron', to: '/inventory?fuelType=Electric' },
  { label: 'SUVs', to: '/inventory?bodyType=SUV' },
];

const companyLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Careers', to: '/careers' },
  { label: 'Financing', to: '/financing' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink-700/60 bg-ink-900" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand + contact */}
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate">
              {site.tagline} New Audi, Audi Certified pre-owned, and Audi Sport certified service in
              the heart of {site.city}.
            </p>
            <div className="mt-6 space-y-1 text-sm text-mist">
              <p>{site.address.street}</p>
              <p>{site.address.line2}</p>
              <a href={site.phoneHref} className="mt-2 inline-block font-semibold text-paper hover:text-electric-300">
                {site.phone}
              </a>
            </div>
          </div>

          {/* Inventory */}
          <nav aria-label="Inventory">
            <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-slate">Inventory</h3>
            <ul className="mt-4 space-y-2.5">
              {inventoryLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-mist transition-colors hover:text-electric-300">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-slate">Dealership</h3>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-mist transition-colors hover:text-electric-300">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Hours */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-slate">Sales Hours</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {site.hours.sales.map((h) => (
                <li key={h.day} className="flex justify-between gap-4 text-mist">
                  <span>{h.day}</span>
                  <span className="text-paper">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-6 border-t border-ink-700/60 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-slate-dim">
            © {new Date().getFullYear()} {site.name}. All rights reserved. Vehicle imagery and pricing
            are illustrative placeholders.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {site.social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="text-xs font-medium text-slate transition-colors hover:text-electric-300"
              >
                {s.label}
              </a>
            ))}
            <span className="text-ink-600" aria-hidden="true">|</span>
            <a href="#" className="text-xs text-slate-dim hover:text-mist">Privacy</a>
            <a href="#" className="text-xs text-slate-dim hover:text-mist">Terms</a>
            <a href="#" className="text-xs text-slate-dim hover:text-mist">Accessibility</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
