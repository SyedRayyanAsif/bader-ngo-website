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
import VideoPlayer from '../components/VideoPlayer';
import { VIDEOS } from '../data/videos';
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
  return (
    <>
      <PageHero title={t('videos.title')} lead={t('videos.lead')} scene="globe" seed={8} slot="videos-hero" crumbs={[{ label: t('videos.title') }]} />
      <section className="py-16">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {VIDEOS.map((v, i) => <VideoPlayer key={v.key} index={i} />)}
        </div>
      </section>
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
