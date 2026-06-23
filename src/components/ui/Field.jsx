/*
 * Form field primitives with consistent dark styling, label association,
 * and inline error display. Each accepts an `error` string and `id`.
 * Used by the reusable <LeadForm> and standalone forms (service, financing).
 */
const fieldBase =
  'w-full rounded-xl border bg-ink-900 px-4 text-paper placeholder:text-slate-dim transition-colors duration-150 focus:border-electric-400 focus:outline-none focus-visible:outline-none';

function labelEl(id, label, required) {
  return (
    <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-mist">
      {label} {required && <span className="text-electric-300">*</span>}
    </label>
  );
}

function ErrorText({ id, error }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-danger">
      {error}
    </p>
  );
}

export function Input({ id, label, error, required, className = '', ...rest }) {
  return (
    <div className={className}>
      {label && labelEl(id, label, required)}
      <input
        id={id}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${fieldBase} h-12 ${error ? 'border-danger' : 'border-ink-600'}`}
        {...rest}
      />
      <ErrorText id={id} error={error} />
    </div>
  );
}

export function Select({ id, label, error, required, children, className = '', ...rest }) {
  return (
    <div className={className}>
      {label && labelEl(id, label, required)}
      <div className="relative">
        <select
          id={id}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${fieldBase} h-12 appearance-none pr-10 ${error ? 'border-danger' : 'border-ink-600'}`}
          {...rest}
        >
          {children}
        </select>
        {/* Custom caret */}
        <svg
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate"
          width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"
        >
          <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <ErrorText id={id} error={error} />
    </div>
  );
}

export function Textarea({ id, label, error, required, rows = 4, className = '', ...rest }) {
  return (
    <div className={className}>
      {label && labelEl(id, label, required)}
      <textarea
        id={id}
        rows={rows}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${fieldBase} resize-y py-3 ${error ? 'border-danger' : 'border-ink-600'}`}
        {...rest}
      />
      <ErrorText id={id} error={error} />
    </div>
  );
}
