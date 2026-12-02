import { useEffect, type ReactNode } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { detectInitialLang, isLang } from '@/content/languages';
import { LangContext } from '@/lang/context';

/**
 * Wraps every route: the language lives in the URL as /:lang/... (DD-01).
 * An unknown language segment is replaced by the detected language, keeping the rest of the path.
 */
export default function LangProvider({ children }: { children: ReactNode }) {
  const { langParam } = useParams<{ langParam?: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const lang = isLang(langParam) ? langParam : detectInitialLang();

  useEffect(() => {
    if (!isLang(langParam)) {
      const rest = location.pathname.split('/').slice(isLang(langParam) ? 2 : 1).join('/');
      navigate(`/${lang}${rest ? `/${rest}` : ''}${location.search}${location.hash}`, { replace: true });
      return;
    }
    document.documentElement.lang = langParam;
    try {
      window.localStorage.setItem('lang', langParam);
    } catch {
      // Ignore blocked storage; the URL still carries the language.
    }
  }, [langParam, lang, location.pathname, location.search, location.hash, navigate]);

  if (!isLang(langParam)) return null;
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}
