import { useEffect } from 'react';
import Reveal from '@/components/Reveal';

interface Props {
  title: string;
  description: string;
  intro?: string;
  children: React.ReactNode;
}

export default function PageShell({ title, description, intro, children }: Props) {
  useEffect(() => {
    document.title = `${title} · Alikhan Turugeldiyev`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', description);
  }, [title, description]);

  return (
    <main id="main" className="mx-auto w-full max-w-[960px] flex-1 px-4 sm:px-6 py-10 sm:py-14">
      <Reveal>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">{title}</h1>
        {intro && <p className="mt-4 text-lg text-slate-600 leading-relaxed">{intro}</p>}
      </Reveal>
      <div className="mt-10">{children}</div>
    </main>
  );
}
