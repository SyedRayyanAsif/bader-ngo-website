import { useTranslation } from 'react-i18next';
import { byKey } from '../data/categories';
import { usePageTitle } from '../lib/lp';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import { ProjectCard } from '../components/Cards';

// Same order as the Projects menu.
export const PROJECT_KEYS = ['emergency', 'food', 'water', 'health', 'orphan', 'mosque', 'quran', 'ramadan', 'qurban', 'zakat', 'sadaqah'];
const OTHER_KEYS = ['general', 'education', 'humanitarian'];

export default function Activities() {
  const { t } = useTranslation();
  usePageTitle(t('activities.title'), t('activities.lead'));
  const main = PROJECT_KEYS.map(byKey);
  const other = OTHER_KEYS.map(byKey);
  return (
    <>
      <PageHero title={t('activities.title')} lead={t('activities.lead')} scene="globe" seed={4} slot="activities-hero" crumbs={[{ label: t('activities.title') }]} />
      <section className="py-16">
        <div className="container-x">
          <SectionHeading title={t('activities.listed')} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{main.map((c, i) => <ProjectCard key={c.key} cat={c} seed={i} />)}</div>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="container-x">
          <SectionHeading title={t('activities.preview')} text={t('activities.previewText')} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{other.map((c, i) => <ProjectCard key={c.key} cat={c} seed={i + 3} />)}</div>
        </div>
      </section>
    </>
  );
}
