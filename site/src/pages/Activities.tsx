import PageShell from '@/components/PageShell';
import Reveal from '@/components/Reveal';
import { useContent } from '@/lang/LangContext';

export default function Activities() {
  const c = useContent();

  return (
    <PageShell
      title={c.meta.activitiesTitle}
      description={c.meta.activitiesDescription}
      intro={c.activities.intro}
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {c.activities.groups.map((group) => (
          <Reveal key={group.title} className="h-full">
            <section className="h-full rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-teal-700">
                {group.title}
              </h2>
              <ul className="mt-3 space-y-2 text-slate-700">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2 text-sm leading-relaxed">
                    <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>
    </PageShell>
  );
}
