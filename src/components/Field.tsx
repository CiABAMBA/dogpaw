'use client';

import { useId, type InputHTMLAttributes, type SelectHTMLAttributes } from 'react';

type Common = { label: string; hint?: string; error?: string; className?: string };

/** A labelled text input, with an optional hint or error underneath. */
export function Field({ label, hint, error, className, id, ...rest }: Common & InputHTMLAttributes<HTMLInputElement>) {
  const auto = useId();
  const fieldId = id ?? auto;
  const msg = error ?? hint;
  return (
    <div className={['pm-field', error && 'pm-field-error', className].filter(Boolean).join(' ')}>
      <label htmlFor={fieldId} className="pm-field-label">{label}</label>
      <input
        id={fieldId}
        className="pm-field-input"
        aria-describedby={msg ? `${fieldId}-hint` : undefined}
        aria-invalid={error ? true : undefined}
        {...rest}
      />
      {msg && <span id={`${fieldId}-hint`} className="pm-field-hint">{msg}</span>}
    </div>
  );
}

/** The same field as a select. */
export function SelectField({ label, hint, error, className, id, options, ...rest }: Common & SelectHTMLAttributes<HTMLSelectElement> & { options: string[] }) {
  const auto = useId();
  const fieldId = id ?? auto;
  const msg = error ?? hint;
  return (
    <div className={['pm-field', error && 'pm-field-error', className].filter(Boolean).join(' ')}>
      <label htmlFor={fieldId} className="pm-field-label">{label}</label>
      <select id={fieldId} className="pm-field-input" aria-describedby={msg ? `${fieldId}-hint` : undefined} {...rest}>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      {msg && <span id={`${fieldId}-hint`} className="pm-field-hint">{msg}</span>}
    </div>
  );
}
