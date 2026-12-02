import PageShell from '@/components/PageShell';
import Reveal from '@/components/Reveal';
import { useContent } from '@/lang/LangContext';

export default function Education() {
  const c = useContent();

  return (
    <PageShell
      title={c.meta.educationTitle}
      description={c.meta.educationDescription}
      intro={c.education.intro}
    >
      <div className="relative ml-3 border-l-2 border-slate-200 pl-8" role="list">
        <span
          aria-hidden="true"
          className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-teal-700 bg-white"
        />
        <Reveal>
          <article role="listitem" className="pb-12">
            <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
              {c.education.labels.now}
            </p>
            <h2 className="mt-2 text-xl font-semibold text-slate-900">
              {c.education.current.school}
            </h2>
            <p className="mt-1 text-slate-600">{c.education.current.faculty}</p>
            <p className="mt-2 font-medium text-slate-800">{c.education.current.degree}</p>
            <p className="mt-1 text-slate-600">{c.education.current.detail}</p>
          </article>
        </Reveal>
        <Reveal>
          <article role="listitem">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              {c.education.labels.earlier}
            </p>
            <h2 className="mt-2 text-xl font-semibold text-slate-900">
              {c.education.previous.school}
            </h2>
            <p className="mt-1 text-slate-600">{c.education.previous.detail}</p>
          </article>
        </Reveal>
      </div>
    </PageShell>
  );
}
