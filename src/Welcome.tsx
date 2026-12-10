import type { ChangeEvent } from 'react';

type WelcomeProps = {
  title: string;
  tagline: string;
  hint?: string;
  busyText?: string;
  multiple?: boolean;
  disabled?: boolean;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

export default function Welcome({ title, tagline, hint, busyText, multiple, disabled, onChange }: WelcomeProps) {
  return (
    <section className="welcome">
      <p className="welcome-tagline">{tagline}</p>
      <label className="file-dropzone welcome-dropzone">
        <input type="file" accept="application/pdf,.pdf" multiple={multiple} disabled={disabled} onChange={onChange} />
        <span className="file-dropzone-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M12 15.5V4.5M7.5 9 12 4.5 16.5 9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4.5 14.5v3.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </span>
        <div>
          <strong>{busyText || title}</strong>
          {hint && !busyText ? <span>{hint}</span> : null}
        </div>
      </label>
    </section>
  );
}
