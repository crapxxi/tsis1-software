import type { Content, Lang } from '@/content/types';
import kk from '@/content/kk';
import ru from '@/content/ru';
import en from '@/content/en';

export const LANGS: Lang[] = ['kk', 'ru', 'en'];

export const contentByLang: Record<Lang, Content> = { kk, ru, en };

export function isLang(value: string | undefined | null): value is Lang {
  return value === 'kk' || value === 'ru' || value === 'en';
}

/** Saved choice → browser language → Kazakh (FR-03). */
export function detectInitialLang(): Lang {
  try {
    const stored = window.localStorage.getItem('lang');
    if (isLang(stored)) return stored;
  } catch {
    // Storage can be blocked (private mode); fall through to browser language.
  }
  const nav = navigator.language.slice(0, 2).toLowerCase();
  return isLang(nav) ? nav : 'kk';
}
