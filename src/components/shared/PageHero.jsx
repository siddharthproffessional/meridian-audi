import Container from '../ui/Container.jsx';

/* Reusable interior-page hero band with eyebrow + title + intro. */
export default function PageHero({ eyebrow, title, intro, children }) {
  return (
    <section className="relative overflow-hidden border-b border-ink-700/60 bg-ink-900 pb-12 pt-28 lg:pb-16 lg:pt-32">
      {/* subtle accent glow */}
      <div className="pointer-events-none absolute -right-32 -top-20 h-72 w-72 rounded-full bg-electric-500/10 blur-3xl" aria-hidden="true" />
      <Container className="relative">
        {eyebrow && <span className="eyebrow mb-3">{eyebrow}</span>}
        <h1 className="text-display-lg text-balance">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-mist">{intro}</p>}
        {children}
      </Container>
    </section>
  );
}
