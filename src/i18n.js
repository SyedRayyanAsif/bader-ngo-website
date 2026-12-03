import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import bn from './locales/bn.js';
import tr from './locales/tr.js';

export const LANGS = ['bn', 'tr'];
export const DEFAULT_LANG = 'bn';
const KEY = 'bader-lang';

export function getStoredLang() {
  try {
    const v = localStorage.getItem(KEY);
    if (LANGS.includes(v)) return v;
  } catch { /* storage unavailable */ }
  return DEFAULT_LANG;
}
export function storeLang(l) {
  try { localStorage.setItem(KEY, l); } catch { /* ignore */ }
}

i18n.use(initReactI18next).init({
  resources: { bn: { translation: bn }, tr: { translation: tr } },
  lng: getStoredLang(),
  fallbackLng: 'tr',
  interpolation: { escapeValue: false },
  returnObjects: true,
});

export default i18n;
