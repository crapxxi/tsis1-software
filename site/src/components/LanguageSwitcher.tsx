import { useLocation, useNavigate } from 'react-router-dom';
import { useLang } from '@/lang/LangContext';
import { isLang } from '@/content/languages';

const ORDER = ['kk', 'ru', 'en'] as const;
const LABEL: Record<string, string> = { kk: 'KK', ru: 'RU', en: 'EN' };

export default function LanguageSwitcher({ ariaLabel }: { ariaLabel: string }) {
  const lang = useLang();
  const location = useLocation();
  const navigate = useNavigate();

  const switchTo = (next: string) => {
    if (!isLang(next) || next === lang) return;
    window.localStorage.setItem('lang', next);
    const segments = location.pathname.split('/');
    segments[1] = next;
    navigate(segments.join('/') + location.search + location.hash, { replace: false });
  };

  return (
    <div className="flex items-center gap-0.5 font-medium text-sm" role="group" aria-label={ariaLabel}>
      {ORDER.map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && (
            <span aria-hidden="true" className="px-0.5 text-slate-300">
              |
            </span>
          )}
          <button
            type="button"
            onClick={() => switchTo(code)}
            aria-current={lang === code ? 'true' : undefined}
            className={`px-1 rounded transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
              lang === code
                ? 'text-teal-800 underline underline-offset-4'
                : 'text-slate-500 hover:text-teal-700'
            }`}
          >
            {LABEL[code]}
          </button>
        </span>
      ))}
    </div>
  );
}
