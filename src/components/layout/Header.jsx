import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import Button from '../ui/Button.jsx';
import Container from '../ui/Container.jsx';
import { navLinks, site } from '../../data/site.js';

/*
 * Sticky header with scroll-aware background, active-route styling, and a
 * full-screen mobile menu. Keyboard accessible: menu toggles with the button,
 * closes on route change and on Escape.
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Add a solid backdrop once the user scrolls past the hero edge.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => setMenuOpen(false), [pathname]);

  // Lock body scroll + Escape-to-close while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const linkClass = ({ isActive }) =>
    `relative text-sm font-medium transition-colors py-2 ${
      isActive ? 'text-paper' : 'text-mist hover:text-paper'
    } after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-electric-400 after:transition-all ${
      isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-ink-700/60 bg-ink-950/85 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-ink-950/70 to-transparent'
      }`}
    >
      <Container className="flex h-16 items-center justify-between lg:h-20">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={site.phoneHref}
            className="text-sm font-semibold text-mist transition-colors hover:text-electric-300"
          >
            {site.phone}
          </a>
          <Button to="/inventory" size="sm">
            Browse Inventory
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-paper transition-colors hover:bg-ink-800 lg:hidden"
        >
          <div className="relative h-4 w-6">
            <span
              className={`absolute left-0 h-0.5 w-6 rounded bg-current transition-all duration-300 ${
                menuOpen ? 'top-1.5 rotate-45' : 'top-0'
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 h-0.5 w-6 rounded bg-current transition-all duration-300 ${
                menuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-6 rounded bg-current transition-all duration-300 ${
                menuOpen ? 'top-1.5 -rotate-45' : 'top-3'
              }`}
            />
          </div>
        </button>
      </Container>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-ink-700/60 bg-ink-950/98 backdrop-blur-md transition-[max-height,opacity] duration-300 ease-out-expo lg:hidden ${
          menuOpen ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <Container className="flex flex-col gap-1 py-4">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                  isActive ? 'bg-ink-800 text-paper' : 'text-mist hover:bg-ink-850 hover:text-paper'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <div className="mt-3 flex flex-col gap-3 border-t border-ink-700/60 pt-4">
            <a href={site.phoneHref} className="px-3 text-sm font-semibold text-electric-300">
              Call {site.phone}
            </a>
            <Button to="/inventory" size="lg" className="w-full">
              Browse Inventory
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}
