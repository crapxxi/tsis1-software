import PageShell from '@/components/PageShell';
import Reveal from '@/components/Reveal';
import { useContent } from '@/lang/LangContext';

export default function Plans() {
  const c = useContent();

  return (
    <PageShell
      title={c.meta.plansTitle}
      description={c.meta.plansDescription}
      intro={c.plans.intro}
    >
      <Reveal>
        <blockquote className="max-w-2xl border-l-4 border-teal-700 pl-6 text-lg leading-relaxed text-slate-700">
          {c.plans.body}
        </blockquote>
      </Reveal>
    </PageShell>
  );
}
