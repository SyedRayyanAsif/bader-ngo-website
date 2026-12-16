import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MessageCircle, Mail } from 'lucide-react';
import { useLp, usePageTitle } from '../lib/lp';
import { EMAILS } from '../data/contact';
import PageHero from '../components/PageHero';

export default function StudentsSub({ kind }) {
  const { t } = useTranslation();
  const lp = useLp();
  const k = `students.sub.${kind}`;
  usePageTitle(t(`${k}.title`), t(`${k}.lead`));
  const wa = `https://wa.me/905399441387?text=${encodeURIComponent(t('students.sub.msg'))}`;
  return (
    <>
      <PageHero plain center title={t(`${k}.title`)} lead={t(`${k}.lead`)} crumbs={[{ label: t('nav.students'), to: lp('/students') }, { label: t(`${k}.title`) }]} />
      <section className="py-16">
        <div className="container-x mx-auto max-w-3xl text-center">
          {t(`${k}.text`).map((p, i) => <p key={i} className="mb-4 text-lg text-ink-soft">{p}</p>)}
          <p className="text-sm text-ink-soft">{t('students.sub.note')}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-red"><MessageCircle className="h-4 w-4" aria-hidden="true" />{t('students.sub.whatsapp')}</a>
            <a href={`mailto:${EMAILS[0]}`} className="btn btn-outline"><Mail className="h-4 w-4" aria-hidden="true" />{t('students.sub.email')}</a>
            <Link to={lp('/volunteer')} className="btn btn-outline">{t('students.sub.volunteer')}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
