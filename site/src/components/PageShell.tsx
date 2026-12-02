import { useEffect } from 'react';
import Reveal from '@/components/Reveal';
import { useContent } from '@/lang/hooks';

interface Props {
  title: string;
  description: string;
  intro?: string;
  /** Hide the visual heading when the page renders its own h1 (Home). */
  hideHeading?: boolean;
  children: React.ReactNode;
}

export default function PageShell({ title, description, intro, hideHeading, children }: Props) {
  const siteTitle = useContent().meta.siteTitle;

  useEffect(() => {
    document.title = `${title} · ${siteTitle}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', description);
  }, [title, description, siteTitle]);

  return (
    <main id="main" tabIndex={-1} className="focus:outline-none mx-auto w-full max-w-[960px] flex-1 px-4 sm:px-6 py-10 sm:py-14">
      {!hideHeading && (
        <Reveal>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">{title}</h1>
          {intro && <p className="mt-4 text-lg text-slate-600 leading-relaxed">{intro}</p>}
        </Reveal>
      )}
      <div className={hideHeading ? undefined : 'mt-10'}>{children}</div>
    </main>
  );
}
