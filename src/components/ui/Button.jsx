import { Link } from 'react-router-dom';

/*
 * Polymorphic Button: renders <Link> (to), <a> (href), or <button>.
 * Variants tuned to the midnight + electric system.
 *   - primary: solid electric, near-black ink text (AA contrast on accent)
 *   - secondary: outlined, electric on hover
 *   - ghost: text-only with hover surface
 */
const base =
  'inline-flex items-center justify-center gap-2 rounded-pill font-semibold transition-all duration-200 ease-out-expo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-400 disabled:opacity-50 disabled:pointer-events-none';

const variants = {
  primary:
    'bg-electric text-ink-950 hover:bg-electric-400 hover:shadow-glow active:bg-electric-600',
  secondary:
    'border border-ink-600 text-paper hover:border-electric-400 hover:text-electric-300 bg-ink-850/40',
  ghost: 'text-mist hover:text-paper hover:bg-ink-800',
  light: 'bg-paper text-ink-950 hover:bg-white',
};

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-sm',
  lg: 'h-13 px-8 text-base py-3.5',
};

export default function Button({
  as,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  const Tag = as || 'button';
  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}
