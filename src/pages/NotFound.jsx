import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLp, usePageTitle } from '../lib/lp';

export default function NotFound() {
  const { t } = useTranslation();
  const lp = useLp();
  usePageTitle(t('notFound.title'));
  return (
    <section className="container-x py-28 text-center">
      <p className="font-display text-7xl font-semibold text-crimson-500">404</p>
      <h1 className="mt-4 text-3xl font-semibold text-pine-900">{t('notFound.title')}</h1>
      <p className="mx-auto mt-3 max-w-md text-ink-soft">{t('notFound.text')}</p>
      <Link to={lp('')} className="btn btn-pine mt-8">{t('notFound.cta')}</Link>
    </section>
  );
}
