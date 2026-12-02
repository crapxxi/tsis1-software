import { useState, type FormEvent } from 'react';
import { Github, Linkedin, Send } from 'lucide-react';
import PageShell from '@/components/PageShell';
import Reveal from '@/components/Reveal';
import { useContent, useLang } from '@/lang/hooks';
import { validateContact, type ContactErrors, type ContactValues } from '@/lib/validateContact';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'network' | 'rateLimited';

const SERVER_FIELD_ERRORS: Record<string, ContactErrors> = {
  invalid_name: { name: 'nameLength' },
  invalid_email: { email: 'emailInvalid' },
  invalid_message: { message: 'messageLength' },
};

const EMPTY: ContactValues = { name: '', email: '', message: '', website: '' };

const inputClass =
  'mt-1 block w-full rounded-md border bg-white px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700';

export default function Contact() {
  const c = useContent();
  const lang = useLang();
  const [values, setValues] = useState<ContactValues>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  const v = c.contact.validation;
  const messages: Record<string, string> = {
    nameRequired: v.nameRequired,
    nameLength: v.nameLength,
    emailRequired: v.emailRequired,
    emailInvalid: v.emailInvalid,
    messageRequired: v.messageRequired,
    messageLength: v.messageLength,
  };

  const update = (field: keyof ContactValues) => (value: string) =>
    setValues((prev) => ({ ...prev, [field]: value }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, lang }),
      });
      // Require the endpoint's JSON contract: a 200 HTML page (e.g. no PHP) is not a success.
      const data: unknown = await res.json().catch(() => null);
      const body = data as { ok?: unknown; error?: unknown } | null;
      if (res.ok && body?.ok === true) {
        setStatus('success');
        setValues(EMPTY);
      } else if (typeof body?.error === 'string' && SERVER_FIELD_ERRORS[body.error]) {
        setErrors(SERVER_FIELD_ERRORS[body.error]);
        setStatus('idle');
      } else {
        setStatus(res.status === 429 ? 'rateLimited' : 'error');
      }
    } catch {
      setStatus('network');
    }
  }

  const fields: { key: 'name' | 'email' | 'message'; label: string; type?: string; autoComplete: string }[] = [
    { key: 'name', label: c.contact.form.name, autoComplete: 'name' },
    { key: 'email', label: c.contact.form.email, type: 'email', autoComplete: 'email' },
    { key: 'message', label: c.contact.form.message, autoComplete: 'off' },
  ];

  const links = [
    { label: c.contact.direct.github, href: 'https://github.com/crapxxi', Icon: Github },
    { label: c.contact.direct.linkedin, href: 'https://www.linkedin.com/in/alikhanturugeldiyev/', Icon: Linkedin },
    { label: c.contact.direct.telegram, href: 'https://t.me/tarratorich', Icon: Send },
  ];

  return (
    <PageShell title={c.meta.contactTitle} description={c.meta.contactDescription} intro={c.contact.intro}>
      <div className="grid gap-10 md:grid-cols-[3fr_2fr]">
        <Reveal>
          <form noValidate onSubmit={onSubmit} className="space-y-5">
            {fields.map(({ key, label, type, autoComplete }) => {
              const err = errors[key];
              const Tag = key === 'message' ? 'textarea' : 'input';
              return (
                <div key={key}>
                  <label htmlFor={`contact-${key}`} className="block text-sm font-medium text-slate-700">
                    {label}
                  </label>
                  <Tag
                    id={`contact-${key}`}
                    name={key}
                    type={Tag === 'input' ? type ?? 'text' : undefined}
                    rows={Tag === 'textarea' ? 6 : undefined}
                    autoComplete={autoComplete}
                    value={values[key]}
                    onChange={(e) => update(key)(e.target.value)}
                    aria-required="true"
                    aria-invalid={err ? true : undefined}
                    aria-describedby={err ? `contact-${key}-error` : undefined}
                    className={`${inputClass} ${err ? 'border-red-600' : 'border-slate-300'}`}
                  />
                  {err && (
                    <p id={`contact-${key}-error`} className="mt-1 text-sm text-red-700">
                      {messages[err]}
                    </p>
                  )}
                </div>
              );
            })}

            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">{c.contact.form.website}</label>
              <input
                id="contact-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(e) => update('website')(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center rounded-md bg-teal-800 px-5 py-2.5 font-medium text-white hover:bg-teal-700 disabled:opacity-60 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              {status === 'sending' ? c.contact.form.sending : c.contact.form.send}
            </button>

            {status === 'success' && (
              <p role="status" className="rounded-md border border-teal-200 bg-teal-50 px-4 py-3 text-teal-900">
                {c.contact.status.success}
              </p>
            )}
            {(status === 'error' || status === 'network' || status === 'rateLimited') && (
              <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-red-800">
                {status === 'network'
                  ? c.contact.status.networkError
                  : status === 'rateLimited'
                    ? c.contact.status.rateLimited
                    : c.contact.status.error}
              </p>
            )}
          </form>
        </Reveal>

        <Reveal>
          <aside>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-teal-700">{c.contact.direct.title}</h2>
            <ul className="mt-3 space-y-2">
              {links.map(({ label, href, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-slate-700 hover:text-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 rounded"
                  >
                    <Icon size={18} aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </Reveal>
      </div>

      <Reveal>
        <section id="privacy" aria-labelledby="privacy-heading" className="mt-14 rounded-lg border border-slate-200 bg-white p-6">
          <h2 id="privacy-heading" className="text-lg font-semibold text-slate-900">
            {c.footer.privacyLink}
          </h2>
          <p className="mt-2 leading-relaxed text-slate-600">{c.contact.privacy}</p>
        </section>
      </Reveal>
    </PageShell>
  );
}
