import type { Lang } from '@/content/types';

export const LANGS: Lang[] = ['kk', 'ru', 'en'];

export function isLang(value: string | undefined | null): value is Lang {
  return value === 'kk' || value === 'ru' || value === 'en';
}

export function langToPath(lang: Lang): string {
  return lang;
}

export function pathToLang(path: string): Lang | undefined {
  if (path === 'kk' || path === 'ru' || path === 'en') return path;
  return undefined;
}
