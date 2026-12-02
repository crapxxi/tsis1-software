import { useContext } from 'react';
import type { Content, Lang } from '@/content/types';
import { contentByLang } from '@/content/languages';
import { LangContext } from '@/lang/context';

export function useLang(): Lang {
  return useContext(LangContext);
}

export function useContent(): Content {
  return contentByLang[useLang()];
}
