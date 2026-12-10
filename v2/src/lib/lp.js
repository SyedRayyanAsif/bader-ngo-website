import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

/** Returns a function that prefixes a path with the active language, e.g. lp('/about') -> '/en/about'. */
export function useLp() {
  const { i18n } = useTranslation();
  const lang = i18n.resolvedLanguage || 'en';
  return (p = '') => `/${lang}${p}`;
}

export function useLang() {
  const { i18n } = useTranslation();
  return i18n.resolvedLanguage || 'en';
}

/** Sets document title and meta description for the current page. */
export function usePageTitle(title, description) {
  const { t } = useTranslation();
  useEffect(() => {
    document.title = title ? `${title} | ${t('meta.siteName')}` : t('meta.siteName');
    if (description) {
      let m = document.querySelector('meta[name="description"]');
      if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m); }
      m.setAttribute('content', description);
    }
  }, [title, description, t]);
}

export function fmtNum(n, lang) {
  return new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'tr-TR').format(n);
}
export function money(n, lang) {
  return `₺${fmtNum(n, lang)}`;
}
export function fmtDate(iso, precision, months, lang) {
  const [y, m, d] = iso.split('-').map(Number);
  const year = new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'tr-TR', { useGrouping: false }).format(y);
  if (precision === 'month') return `${months[m - 1]} ${year}`;
  const day = new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'tr-TR', { useGrouping: false }).format(d);
  return `${day} ${months[m - 1]} ${year}`;
}
