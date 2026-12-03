import { useTranslation } from 'react-i18next';
import { CATEGORIES } from '../data/categories';
import { usePageTitle } from '../lib/lp';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import { ProjectCard } from '../components/Cards';

export default function Activities() {
  const { t } = useTranslation();
  usePageTitle(t('activities.title'), t('activities.lead'));
  const listed = CATEGORIES.filter((c) => c.listed);
  const extra = CATEGORIES.filter((c) => !c.listed);
  return (
    <>
      <PageHero title={t('activities.title')} lead={t('activities.lead')} scene="globe" seed={4} slot="activities-hero" crumbs={[{ label: t('activities.title') }]} />
      <section className="py-16">
        <div className="container-x">
          <SectionHeading title={t('activities.listed')} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{listed.map((c, i) => <ProjectCard key={c.key} cat={c} seed={i} />)}</div>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="container-x">
          <SectionHeading title={t('activities.preview')} text={t('activities.previewText')} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{extra.map((c, i) => <ProjectCard key={c.key} cat={c} seed={i + 3} preview />)}</div>
        </div>
      </section>
    </>
  );
}
