import { Link } from 'react-router-dom';
import PageShell from '@/components/PageShell';
import Reveal from '@/components/Reveal';
import { useContent, useLang } from '@/lang/LangContext';

export default function NotFound() {
  const lang = useLang();
  const c = useContent();

  return (
    <PageShell title={c.meta.notFoundTitle} description={c.meta.notFoundTitle}>
      <Reveal>
        <div className="py-8">
          <p aria-hidden="true" className="text-6xl font-bold text-slate-200">404</p>
          <h2 className="mt-4 text-xl font-semibold text-slate-900">{c.notFound.heading}</h2>
          <p className="mt-2 text-slate-600">{c.notFound.body}</p>
          <Link
            to={`/${lang}`}
            className="mt-6 inline-flex items-center rounded-md bg-teal-800 px-5 py-2.5 font-medium text-white hover:bg-teal-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            {c.notFound.action}
          </Link>
        </div>
      </Reveal>
    </PageShell>
  );
}
