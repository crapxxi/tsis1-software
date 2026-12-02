import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import type { Content, Lang } from '@/content/types';
import { contentByLang, isLang, LANGS } from '@/content/languages';

export { LANGS };
export type { Lang, Content };
export { isLang };

export const content: Record<Lang, Content> = contentByLang;

const LangContext = createContext<Lang>('kk');

export function detectInitialLang(): Lang {
  const stored = window.localStorage.getItem('lang');
  if (stored && isLang(stored)) return stored;
  const nav = navigator.language.slice(0, 2).toLowerCase();
  if (isLang(nav)) return nav;
  return 'kk';
}

/**
 * Wraps every route: lang lives in the URL as /:lang/....
 * - Missing lang segment  → redirect to detected lang, same tail.
 * - Invalid lang segment  → redirect to detected lang, same tail (localized 404 follows).
 */
export function LangProvider({ children }: { children: ReactNode }) {
  const { langParam } = useParams<{ langParam?: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const [lang, setLang] = useState<Lang>(() => (isLang(langParam) ? langParam : detectInitialLang()));

  useEffect(() => {
    if (!isLang(langParam)) {
      const tail = location.pathname.split('/').slice(2).join('/');
      navigate(`/${lang}${tail ? `/${tail}${location.search}` : location.search}`, { replace: true });
      return;
    }
    document.documentElement.lang = langParam;
    setLang(langParam);
  }, [langParam, lang, location.pathname, location.search, navigate]);

  const value = useMemo(() => lang, [lang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): Lang {
  return useContext(LangContext);
}

export function useContent(): Content {
  return contentByLang[useLang()];
}
