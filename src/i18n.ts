import * as en from './data/en';
import * as it from './data/it';

export const langs = ['en', 'it'] as const;
export type Lang = (typeof langs)[number];

const dictionaries = { en, it };

export function getContent(lang: Lang) {
  return dictionaries[lang].content;
}

export function getUi(lang: Lang) {
  return dictionaries[lang].ui;
}

export function localizedPath(lang: Lang, path = '/'): string {
  return lang === 'en' ? path : `/${lang}${path}`;
}

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'it' : 'en';
}
