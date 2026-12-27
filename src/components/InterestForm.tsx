import { useState, type FormEvent } from 'react';
import { RotateCcw } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/translations';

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
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].form;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const displayName =
      name.trim() || (lang === 'ti' ? 'ዓርኪ' : lang === 'am' ? 'ወዳጅ' : 'friend');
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
          {t.demoNote}
        </p>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label
          htmlFor={`${idPrefix}-name`}
          className="font-body text-label-lg text-light-on-surface"
        >
          {t.nameLabel}
        </label>
        <input
          id={`${idPrefix}-name`}
          required
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t.namePlaceholder}
          className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface transition-colors duration-state-change"
        />
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label
          htmlFor={`${idPrefix}-email`}
          className="font-body text-label-lg text-light-on-surface"
        >
          {t.emailLabel}
        </label>
        <input
          id={`${idPrefix}-email`}
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.emailPlaceholder}
          className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface transition-colors duration-state-change"
        />
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label
          htmlFor={`${idPrefix}-message`}
          className="font-body text-label-lg text-light-on-surface"
        >
          {t.messageLabel}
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
            {t.submit}
          </span>
        </button>

        {submittedName && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-gutter-xs text-light-on-surface-variant hover:text-wine font-body text-label-lg transition-colors duration-state-change cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{t.clear}</span>
          </button>
        )}
      </div>

      {submittedName && (
        <p
          role="status"
          aria-live="polite"
          className="bg-light-tertiary-container text-light-on-tertiary-container rounded-sm px-gutter-md py-3 font-body text-body-sm"
        >
          {t.status(submittedName)}
        </p>
      )}
    </form>
  );
}
