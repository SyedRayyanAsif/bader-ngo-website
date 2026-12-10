import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Clock } from 'lucide-react';
import ContactInfo from './ContactInfo';
import { CATEGORIES } from '../data/categories';
import { useLp } from '../lib/lp';
import { LogoMark } from './Logo';

export default function Footer() {
  const { t } = useTranslation();
  const lp = useLp();
  const li = 'text-white/75 transition-colors hover:text-crimson-300';
  return (
    <footer className="bg-pine-950 text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to={lp('')} className="mb-4 flex items-center gap-3">
            <LogoMark className="h-16 w-16" />
            <span className="font-display text-2xl font-semibold tracking-wide">BADER</span>
          </Link>
          <p className="text-sm text-white/75">{t('footer.about')}</p>
          <p className="mt-3 text-sm font-medium text-crimson-300">{t('org.tagline')}</p>
        </div>

        <div>
          <h2 className="mb-4 text-lg font-semibold">{t('footer.pages')}</h2>
          <ul className="space-y-2 text-sm">
            <li><Link className={li} to={lp('/about')}>{t('nav.about')}</Link></li>
            <li><Link className={li} to={lp('/vision')}>{t('nav.vision')}</Link></li>
            <li><Link className={li} to={lp('/mission')}>{t('nav.mission')}</Link></li>
            <li><Link className={li} to={lp('/board')}>{t('nav.board')}</Link></li>
            <li><Link className={li} to={lp('/activities')}>{t('nav.activities')}</Link></li>
            <li><Link className={li} to={lp('/volunteer')}>{t('nav.volunteer')}</Link></li>
            <li><Link className={li} to={lp('/news')}>{t('nav.news')}</Link></li>
            <li><Link className={li} to={lp('/announcements')}>{t('nav.announcements')}</Link></li>
            <li><Link className={li} to={lp('/gallery')}>{t('nav.gallery')}</Link></li>
            <li><Link className={li} to={lp('/videos')}>{t('nav.videos')}</Link></li>
            <li><Link className={li} to={lp('/faq')}>{t('nav.faq')}</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-lg font-semibold">{t('footer.donations')}</h2>
          <ul className="grid grid-cols-1 gap-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.key}><Link className={li} to={lp(`/donate/${c.slug}`)}>{t(`cats.${c.key}.name`)}</Link></li>
            ))}
            <li><Link className={`${li} font-semibold !text-crimson-300`} to={lp('/bank-accounts')}>{t('nav.bank')}</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-lg font-semibold">{t('footer.contact')}</h2>
          <div className="text-white/75"><ContactInfo linkClass="hover:text-crimson-300" directions />
            <p className="mt-3 flex gap-3 text-sm"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-crimson-300" aria-hidden="true" />{t('contact.hoursValue')}</p></div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 BADER. {t('footer.rights')}</p>
          <p>{t('footer.previewNote')}</p>
        </div>
      </div>
    </footer>
  );
}
