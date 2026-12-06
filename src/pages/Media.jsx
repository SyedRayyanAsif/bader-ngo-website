import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Play, X } from 'lucide-react';
import { NEWS } from '../data/news';
import { usePageTitle } from '../lib/lp';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import { NewsCard } from '../components/Cards';
import Gallery from '../components/Gallery';
import Img from '../components/Img';
import FaqList from '../components/FaqList';

const byDate = (a, b) => b.date.localeCompare(a.date);

export function News({ type }) {
  const { t } = useTranslation();
  const isNews = type === 'news';
  const title = t(isNews ? 'newsPage.title' : 'newsPage.annTitle');
  const lead = t(isNews ? 'newsPage.lead' : 'newsPage.annLead');
  usePageTitle(title, lead);
  const items = NEWS.filter((n) => n.type === (isNews ? 'news' : 'announcement')).sort(byDate);
  return (
    <>
      <PageHero title={title} lead={lead} scene={isNews ? 'globe' : 'sponsor'} seed={6} slot={`${type}-hero`} crumbs={[{ label: title }]} />
      <section className="py-16">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((n, i) => <NewsCard key={n.id} item={n} featured={i === 0} />)}
        </div>
      </section>
    </>
  );
}

export function GalleryPage() {
  const { t } = useTranslation();
  usePageTitle(t('gallery.title'), t('gallery.lead'));
  return (
    <>
      <PageHero title={t('gallery.title')} lead={t('gallery.lead')} scene="hands" seed={7} slot="gallery-hero" crumbs={[{ label: t('gallery.title') }]} />
      <section className="py-16"><div className="container-x"><Gallery count={12} /><p className="mt-6 text-sm text-ink-soft">{t('gallery.note')}</p></div></section>
    </>
  );
}

export function Videos() {
  const { t } = useTranslation();
  usePageTitle(t('videos.title'), t('videos.lead'));
  const [open, setOpen] = useState(null);
  const closeRef = useRef(null);
  useEffect(() => {
    if (open === null) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    document.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  const titles = t('videos.items');
  const scenes = ['water', 'globe', 'sponsor'];
  return (
    <>
      <PageHero title={t('videos.title')} lead={t('videos.lead')} scene="globe" seed={8} slot="videos-hero" crumbs={[{ label: t('videos.title') }]} />
      <section className="py-16">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-3">
            {titles.map((v, i) => (
              <button key={i} type="button" onClick={() => setOpen(i)} className="group overflow-hidden rounded-xl border border-sand-200 bg-white text-start card-lift">
                <div className="relative aspect-video overflow-hidden zoom-img">
                  <Img slot={`video-${i + 1}`} scene={scenes[i]} seed={i + 6} alt="" />
                  <span className="absolute inset-0 bg-pine-950/40" />
                  <span className="absolute inset-0 grid place-items-center"><span className="grid h-16 w-16 place-items-center rounded-sm bg-crimson-500 text-white transition-transform group-hover:scale-110"><Play className="h-7 w-7 translate-x-0.5" aria-hidden="true" /></span></span>
                </div>
                <div className="p-5"><p className="text-xs font-semibold uppercase tracking-wider text-crimson-700">{t('videos.demo')}</p><h2 className="mt-1 text-lg font-semibold text-pine-900">{v}</h2></div>
              </button>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink-soft">{t('videos.note')}</p>
        </div>
      </section>
      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={titles[open]} className="fixed inset-0 z-[60] flex items-center justify-center bg-pine-950/95 p-4" onClick={() => setOpen(null)}>
          <button ref={closeRef} type="button" className="absolute end-4 top-4 grid h-11 w-11 place-items-center rounded-sm bg-white/10 text-white hover:bg-white/20" onClick={() => setOpen(null)} aria-label={t('common.close')}><X className="h-6 w-6" /></button>
          <div className="w-full max-w-3xl text-center text-white" onClick={(e) => e.stopPropagation()}>
            <div className="relative mb-4 aspect-video overflow-hidden rounded-lg"><Img scene={scenes[open]} seed={open + 6} alt="" /><span className="absolute inset-0 bg-pine-950/50" /></div>
            <h2 className="text-xl font-semibold">{titles[open]}</h2>
            <p className="mt-2 text-white/75">{t('videos.modalText')}</p>
          </div>
        </div>
      )}
    </>
  );
}

export function Faq() {
  const { t } = useTranslation();
  usePageTitle(t('faqPage.title'), t('faqPage.lead'));
  return (
    <>
      <PageHero title={t('faqPage.title')} lead={t('faqPage.lead')} scene="heart" seed={2} slot="faq-hero" crumbs={[{ label: t('faqPage.title') }]} />
      <section className="py-16"><div className="container-x max-w-3xl"><FaqList items={t('faqPage.items')} /></div></section>
    </>
  );
}
