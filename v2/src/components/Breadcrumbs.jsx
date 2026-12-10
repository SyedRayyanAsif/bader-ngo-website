import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight } from 'lucide-react';
import { useLp } from '../lib/lp';

export default function Breadcrumbs({ items = [], light = false }) {
  const { t } = useTranslation();
  const lp = useLp();
  const base = light ? 'text-white/80 hover:text-white' : 'text-ink-soft hover:text-pine-800';
  return (
    <nav aria-label={t('common.breadcrumb')} className="mb-4 text-sm">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li><Link to={lp('')} className={base}>{t('common.home')}</Link></li>
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 opacity-60 rtl:rotate-180" aria-hidden="true" />
            {it.to ? <Link to={it.to} className={base}>{it.label}</Link> : <span aria-current="page" className={light ? 'font-medium text-white' : 'font-medium text-ink'}>{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
