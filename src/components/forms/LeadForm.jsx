import { useState } from 'react';
import { Input, Select, Textarea } from '../ui/Field.jsx';
import Button from '../ui/Button.jsx';

/*
 * REUSABLE VALIDATED LEAD FORM (UI-ONLY)
 * ----------------------------------------------------------------------------
 * One form drives the contact, vehicle-inquiry, service, and trade-in lead
 * flows. Pass a `fields` array describing which inputs to render; built-in
 * client-side validation runs on submit (and clears per-field on edit).
 *
 * >>> BACKEND TODO <<<
 * The submit handler currently simulates a network round-trip and resolves to
 * a success state. To wire a real endpoint, replace the body of `submit()` with
 * a fetch() to Formspree / a webhook / your CRM intake API, e.g.:
 *
 *   const res = await fetch('https://formspree.io/f/XXXX', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
 *     body: JSON.stringify({ ...values, context }),
 *   });
 *   if (!res.ok) throw new Error('Submission failed');
 */

// Field presets so callers can request a sensible default set by name.
const FIELD_PRESETS = {
  firstName: { name: 'firstName', label: 'First name', type: 'text', autoComplete: 'given-name', required: true, half: true },
  lastName: { name: 'lastName', label: 'Last name', type: 'text', autoComplete: 'family-name', required: true, half: true },
  email: { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true, half: true },
  phone: { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', required: true, half: true },
  message: { name: 'message', label: 'Message', kind: 'textarea', required: false },
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^[\d\s()+\-.]{10,}$/; // lenient: 10+ phone-ish characters

function validateField(field, value) {
  const v = (value ?? '').trim();
  if (field.required && !v) return `${field.label} is required.`;
  if (!v) return ''; // optional + empty = ok
  if (field.type === 'email' && !emailRe.test(v)) return 'Enter a valid email address.';
  if (field.type === 'tel' && !phoneRe.test(v)) return 'Enter a valid phone number.';
  return '';
}

export default function LeadForm({
  fields = ['firstName', 'lastName', 'email', 'phone', 'message'],
  context, // optional metadata (e.g. vehicle slug) sent with the lead
  submitLabel = 'Send request',
  successTitle = 'Request received',
  successMessage = 'Thanks — a Meridian Audi specialist will reach out shortly.',
}) {
  // Resolve string presets and inline custom field objects into a uniform list.
  const resolved = fields.map((f) => (typeof f === 'string' ? FIELD_PRESETS[f] : f)).filter(Boolean);

  const initial = Object.fromEntries(resolved.map((f) => [f.name, f.defaultValue ?? '']));
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const setField = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear a field's error as soon as the user edits it.
    setErrors((prev) => (prev[name] ? { ...prev, [name]: '' } : prev));
  };

  const runValidation = () => {
    const next = {};
    resolved.forEach((f) => {
      const msg = validateField(f, values[f.name]);
      if (msg) next[f.name] = msg;
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!runValidation()) {
      // Move focus to the first invalid field for accessibility.
      const firstError = resolved.find((f) => validateField(f, values[f.name]));
      if (firstError) document.getElementById(firstError.name)?.focus();
      return;
    }
    setStatus('submitting');
    try {
      // --- Simulated submission (replace with real endpoint; see header TODO) ---
      await new Promise((r) => setTimeout(r, 900));
      // eslint-disable-next-line no-console
      console.log('Lead payload (would POST to CRM/Formspree):', { ...values, context });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="surface-card flex flex-col items-center gap-3 p-8 text-center" role="status">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-success/15 text-success">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="text-display-sm">{successTitle}</h3>
        <p className="max-w-sm text-sm text-mist">{successMessage}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {resolved.map((f) => {
          const span = f.half ? 'sm:col-span-1' : 'sm:col-span-2';
          const common = {
            id: f.name,
            label: f.label,
            required: f.required,
            error: errors[f.name],
            value: values[f.name],
            className: span,
          };
          if (f.kind === 'textarea') {
            return (
              <Textarea
                key={f.name}
                {...common}
                rows={f.rows || 4}
                placeholder={f.placeholder}
                onChange={(e) => setField(f.name, e.target.value)}
              />
            );
          }
          if (f.kind === 'select') {
            return (
              <Select
                key={f.name}
                {...common}
                onChange={(e) => setField(f.name, e.target.value)}
              >
                <option value="">Select…</option>
                {f.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </Select>
            );
          }
          return (
            <Input
              key={f.name}
              {...common}
              type={f.type || 'text'}
              autoComplete={f.autoComplete}
              placeholder={f.placeholder}
              onChange={(e) => setField(f.name, e.target.value)}
            />
          );
        })}
      </div>

      {status === 'error' && (
        <p role="alert" className="text-sm font-medium text-danger">
          Something went wrong. Please try again or call us directly.
        </p>
      )}

      <Button type="submit" size="lg" disabled={status === 'submitting'} className="w-full sm:w-auto">
        {status === 'submitting' ? 'Sending…' : submitLabel}
      </Button>
      <p className="text-xs text-slate-dim">
        By submitting, you agree to be contacted by {`Meridian Audi`}. This demo form is not connected
        to a live endpoint.
      </p>
    </form>
  );
}
