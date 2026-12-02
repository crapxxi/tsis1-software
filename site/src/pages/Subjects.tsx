import PageShell from '@/components/PageShell';
import Reveal from '@/components/Reveal';
import { useContent } from '@/lang/LangContext';

export default function Subjects() {
  const c = useContent();

  return (
    <PageShell
      title={c.meta.subjectsTitle}
      description={c.meta.subjectsDescription}
      intro={c.subjects.intro}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {c.subjects.items.map((subject, i) => (
          <Reveal key={subject.name} className="h-full">
            <article className="h-full rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
              <h2 className="font-semibold text-slate-900 leading-snug">{subject.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{subject.detail}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </PageShell>
  );
}
