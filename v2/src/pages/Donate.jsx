import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import { CATEGORIES, bySlug } from '../data/categories';
import { useLp, usePageTitle } from '../lib/lp';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import { PHOTOS } from '../data/photos';
import VideoPlayer from '../components/VideoPlayer';
import { VIDEOS } from '../data/videos';
import { Fragment } from 'react';
import Img from '../components/Img';
import DonationWizard from '../components/DonationWizard';
import FaqList from '../components/FaqList';
import PendingNotice from '../components/PendingNotice';
import Gallery from '../components/Gallery';
import { CategoryTile } from '../components/Cards';
import CatIcon from '../components/CatIcon';
import NotFound from './NotFound';

export function DonateIndex() {
  const { t } = useTranslation();
  usePageTitle(t('donate.title'), t('donate.lead'));
  return (
    <>
      <PageHero title={t('donate.title')} lead={t('donate.lead')} scene="hands" seed={5} slot="donate-hero" crumbs={[{ label: t('donate.title') }]} />
      <section className="py-14">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_360px]">
          <DonationWizard />
          <aside className="hidden lg:block">
            <h2 className="mb-4 text-lg font-semibold text-pine-900">{t('nav.allCategories')}</h2>
            <ul className="space-y-2">
              {CATEGORIES.slice(0, 8).map((c) => (<li key={c.key}><LinkRow c={c} /></li>))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}

function LinkRow({ c }) {
  const { t } = useTranslation();
  const lp = useLp();
  return (
    <Link to={lp(`/donate/${c.slug}`)} className="flex items-center gap-3 rounded-lg border border-sand-200 bg-white p-3 hover:border-pine-600">
      <span className="grid h-10 w-10 place-items-center rounded-md bg-pine-100 text-pine-800"><CatIcon name={c.icon} /></span>
      <span className="font-medium text-pine-900">{t(`cats.${c.key}.name`)}</span>
    </Link>
  );
}

// Each category gets its own section order (see data/categories.js `blocks`) and its own imagery.
export default function CategoryPage() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const lp = useLp();
  const cat = bySlug(slug);
  usePageTitle(cat ? t(`cats.${cat.key}.name`) : '', cat ? t(`cats.${cat.key}.intro`)[0] : '');
  if (!cat) return <NotFound />;
  const k = `cats.${cat.key}`;
  const idx = CATEGORIES.indexOf(cat);
  const others = CATEGORIES.filter((c) => c !== cat).slice(idx % 6, (idx % 6) + 3);
  const extraScene = { water: 'children', mosque: 'children', orphan: 'school', food: 'qurban', humanitarian: 'tents' }[cat.key] || cat.scene;

  const videoIdx = VIDEOS.findIndex((v) => v.cat === cat.key || (cat.key === 'sponsor' && v.key === 'orphanage'));
  const real = [2, 3, 4].map((n) => `cat-${cat.key}-${n}`).filter((sl) => PHOTOS[sl]);
  const blocks = {
    intro: () => (
      <section key="intro" className="py-16">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            {!cat.listed && <PendingNotice />}
            {t(`${k}.intro`).map((p, i) => <p key={i} className={i === 0 ? 'text-xl text-pine-900' : 'text-lg text-ink-soft'}>{p}</p>)}
          </div>
          {real.length > 0 ? (
            <div className="grid grid-cols-2 gap-4">
              {real.map((sl, j) => <div key={sl} className={`overflow-hidden rounded-2xl zoom-img ${real.length === 1 || (real.length === 3 && j === 0) || (real.length === 2 && false) ? 'col-span-2 aspect-[16/10]' : 'aspect-[4/5]'}`}><Img slot={sl} alt="" /></div>)}
            </div>
          ) : (
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 aspect-[16/9] overflow-hidden rounded-2xl zoom-img"><Img slot={`cat-${cat.key}-2`} scene={cat.scene} seed={idx + 1} alt="" /></div>
            <div className="aspect-[4/3] overflow-hidden rounded-xl zoom-img"><Img slot={`cat-${cat.key}-3`} scene={extraScene} seed={idx + 2} alt="" /></div>
            <div className="aspect-[4/3] overflow-hidden rounded-xl zoom-img"><Img slot={`cat-${cat.key}-4`} scene={cat.scene} seed={idx + 5} alt="" /></div>
          </div>
          )}
        </div>
      </section>
    ),
    items: () => (
      <section key="items" className="bg-white py-16">
        <div className="container-x">
          <SectionHeading title={t(`${k}.itemsTitle`)} />
          <div className="grid gap-5 md:grid-cols-3">
            {t(`${k}.items`).map((it, i) => (
              <article key={i} className="rounded-xl border border-sand-200 bg-sand-50 p-6 card-lift">
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-lg bg-pine-800 text-crimson-300"><CatIcon name={cat.icon} className="h-5 w-5" /></span>
                <h3 className="mb-2 text-lg font-semibold text-pine-900">{it.t}</h3><p className="text-ink-soft">{it.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    ),
    steps: () => (
      <section key="steps" className="py-16">
        <div className="container-x">
          <SectionHeading title={t(`${k}.stepsTitle`)} />
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {t(`${k}.steps`).map((s, i) => (
              <li key={i} className="relative rounded-xl border border-sand-200 bg-white p-6">
                <span className="font-display text-4xl font-semibold text-azure-700">{new Intl.NumberFormat(document.documentElement.lang === 'en' ? 'en-US' : 'tr-TR').format(i + 1)}</span>
                <h3 className="mt-2 font-semibold text-pine-900">{s.t}</h3><p className="mt-1 text-sm text-ink-soft">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    ),
    gallery: () => (
      <section key="gallery" className="py-16">
        <div className="container-x">
          <SectionHeading title={t('home.galleryTitle')} />
          <Gallery count={4} masonry={false} />
        </div>
      </section>
    ),
    wizard: () => (
      <section key="wizard" id="donate" className="scroll-mt-24 bg-pine-50 py-16">
        <div className="container-x max-w-4xl">
          <SectionHeading eyebrow={t('common.donate')} title={t(`${k}.name`)} center />
          <DonationWizard initialKey={cat.key} lockCategory />
        </div>
      </section>
    ),
    faq: () => (
      <section key="faq" className="py-16">
        <div className="container-x max-w-3xl">
          <SectionHeading title={t('faqPage.title')} />
          <FaqList items={t(`${k}.faq`)} />
        </div>
      </section>
    ),
  };

  return (
    <>
      <PageHero tall title={t(`${k}.name`)} lead={t(`${k}.tagline`)} scene={cat.scene} seed={idx} slot={`cat-${cat.key}`}
        crumbs={[{ label: t('nav.donate'), to: lp('/donate') }, { label: t(`${k}.name`) }]}>
        <a href="#donate" className="btn btn-red">{t('common.donateNow')}</a>
      </PageHero>
      {cat.blocks.map((b, i) => (
        <Fragment key={b}>
          {blocks[b]()}
          {i === 0 && videoIdx >= 0 && (
            <section className="bg-white py-14"><div className="container-x"><h2 className="mb-6 text-2xl font-semibold text-pine-900">{t('videos.watchTitle')}</h2><div className="max-w-3xl"><VideoPlayer index={videoIdx} headingLevel="h3" /></div></div></section>
          )}
        </Fragment>
      ))}
      <section className="bg-white py-16">
        <div className="container-x">
          <SectionHeading title={t('nav.allCategories')} />
          <div className="grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">{others.map((c, i) => <CategoryTile key={c.key} cat={c} seed={i} />)}</div>
        </div>
      </section>
    </>
  );
}
