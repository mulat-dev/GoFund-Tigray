import { useState, type FormEvent } from 'react';
import { RotateCcw } from 'lucide-react';

interface InterestFormProps {
  idPrefix: string;
  heading: string;
  messagePlaceholder: string;
}

export function InterestForm({
  idPrefix,
  heading,
  messagePlaceholder,
}: InterestFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const displayName = name.trim() || 'friend';
    setSubmittedName(displayName);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmittedName(null);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md"
    >
      <div className="flex flex-col gap-gutter-xs">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          {heading}
        </h2>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Demo form only. It does not send or store your information yet.
        </p>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label
          htmlFor={`${idPrefix}-name`}
          className="font-body text-label-lg text-light-on-surface"
        >
          Your name
        </label>
        <input
          id={`${idPrefix}-name`}
          required
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface transition-colors duration-state-change"
        />
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label
          htmlFor={`${idPrefix}-email`}
          className="font-body text-label-lg text-light-on-surface"
        >
          Email address
        </label>
        <input
          id={`${idPrefix}-email`}
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@domain.org"
          className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface transition-colors duration-state-change"
        />
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label
          htmlFor={`${idPrefix}-message`}
          className="font-body text-label-lg text-light-on-surface"
        >
          How would you like to help?
        </label>
        <textarea
          id={`${idPrefix}-message`}
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={messagePlaceholder}
          className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface transition-colors duration-state-change"
        />
      </div>

      <div className="flex flex-wrap items-center gap-gutter-md">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-gutter-sm bg-wine hover:bg-wine-dark text-light-on-primary rounded-sm px-gutter-lg py-3.5 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine cursor-pointer"
        >
          <span className="font-body text-label-lg whitespace-nowrap">
            Preview submission
          </span>
        </button>

        {submittedName && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-gutter-xs text-light-on-surface-variant hover:text-wine font-body text-label-lg transition-colors duration-state-change cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Clear preview</span>
          </button>
        )}
      </div>

      {submittedName && (
        <p
          role="status"
          aria-live="polite"
          className="bg-light-tertiary-container text-light-on-tertiary-container rounded-sm px-gutter-md py-3 font-body text-body-sm"
        >
          Thank you, {submittedName}. This is a preview only; the form has not
          sent or saved your information.
        </p>
      )}
    </form>
  );
}
