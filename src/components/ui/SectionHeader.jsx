/** Consistent section heading block: eyebrow + title + optional intro. */
export default function SectionHeader({ eyebrow, title, intro, align = 'left', className = '' }) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';
  return (
    <div className={`flex flex-col ${alignment} ${align === 'center' ? 'max-w-2xl' : ''} ${className}`}>
      {eyebrow && <span className="eyebrow mb-3">{eyebrow}</span>}
      <h2 className="text-display-md text-balance">{title}</h2>
      {intro && <p className="mt-4 max-w-prose text-base leading-relaxed text-mist">{intro}</p>}
    </div>
  );
}
