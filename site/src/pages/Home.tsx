import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import PageShell from '@/components/PageShell';
import Reveal from '@/components/Reveal';
import { useContent, useLang } from '@/lang/LangContext';

export default function Home() {
  const lang = useLang();
  const c = useContent();

  const facts = [c.home.facts.study, c.home.facts.stack, c.home.facts.interests];

  return (
    <PageShell title="" description={c.meta.homeDescription}>
      <span className="sr-only">{c.meta.homeTitle}</span>
      <Reveal>
        <section className="py-6 sm:py-10">
          <p className="text-sm font-medium uppercase tracking-wide text-teal-700">{c.home.tagline}</p>
          <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            Alikhan Turugeldiyev
          </h1>
          <p className="mt-3 flex items-center gap-1.5 text-slate-500" aria-label={c.home.location}>
            <MapPin size={16} aria-hidden="true" />
            {c.home.location}
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">{c.home.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={`/${lang}/projects`}
              className="inline-flex items-center rounded-md bg-teal-800 px-5 py-2.5 font-medium text-white hover:bg-teal-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              {c.home.primaryCta}
            </Link>
            <Link
              to={`/${lang}/contact`}
              className="inline-flex items-center rounded-md border border-slate-300 px-5 py-2.5 font-medium text-slate-700 hover:border-teal-700 hover:text-teal-800 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              {c.home.secondaryCta}
            </Link>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section aria-label={c.home.facts.study.title} className="mt-6 grid gap-4 sm:grid-cols-3">
          {facts.map((fact) => (
            <div
              key={fact.title}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                {fact.title}
              </h2>
              <ul className="mt-3 space-y-1 text-slate-700">
                {fact.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </Reveal>
    </PageShell>
  );
}
