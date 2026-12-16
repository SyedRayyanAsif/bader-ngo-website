import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Users, GraduationCap, Compass, Globe } from 'lucide-react';
import Img from '../components/Img';
import { useLp, usePageTitle } from '../lib/lp';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';

const ICONS = [GraduationCap, Compass, Globe, Users];

export default function Students() {
  const { t } = useTranslation();
  const lp = useLp();
  usePageTitle(t('students.title'), t('students.lead'));
  return (
    <>
      <PageHero plain center title={t('students.title')} lead={t('students.lead')} crumbs={[{ label: t('nav.students') }]} />
      <section className="py-16">
        <div className="container-x mx-auto max-w-3xl text-center">
          <SectionHeading center title={t('students.introTitle')} />
          {t('students.introText').map((p, i) => <p key={i} className="mt-4 text-lg text-ink-soft">{p}</p>)}
        </div>
        <div className="container-x mt-12 grid gap-4 md:grid-cols-2">
          <div className="aspect-[3/2] overflow-hidden"><Img slot="students-1" alt={t('students.photo1')} /></div>
          <div className="aspect-[3/2] overflow-hidden"><Img slot="students-2" alt={t('students.photo2')} /></div>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="container-x">
          <SectionHeading title={t('students.projectsTitle')} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {t('students.projects').map((p, i) => { const I = ICONS[i]; return (
              <article key={i} className="border border-sand-200 bg-sand-50 p-7">
                <span className="mb-4 grid h-12 w-12 place-items-center bg-pine-800 text-crimson-300"><I className="h-6 w-6" aria-hidden="true" /></span>
                <h3 className="mb-2 text-xl font-semibold text-pine-900">{p.t}</h3>
                <p className="text-ink-soft">{p.d}</p>
              </article>
            ); })}
          </div>
          <p className="mt-6 text-sm text-ink-soft">{t('students.note')}</p>
        </div>
      </section>
      <section className="bg-pine-900 py-14 text-center text-white">
        <div className="container-x">
          <h2 className="mb-3 text-2xl font-semibold md:text-3xl">{t('students.joinTitle')}</h2>
          <p className="mx-auto mb-6 max-w-xl text-white/80">{t('students.joinText')}</p>
          <div className="flex flex-wrap justify-center gap-3"><Link to={lp('/volunteer')} className="btn btn-red">{t('students.joinCta')}</Link><Link to={lp('/contact')} className="btn btn-ghost">{t('students.contactCta')}</Link></div>
        </div>
      </section>
    </>
  );
}
