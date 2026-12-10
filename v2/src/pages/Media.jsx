import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { NEWS } from '../data/news';
import { usePageTitle, useLp, useLang, fmtDate } from '../lib/lp';
import { PHOTOS } from '../data/photos';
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
        <div className="container-x grid gap-x-10 gap-y-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((n, i) => <NewsCard key={n.id} item={n} featured={i === 0} />)}
        </div>
      </section>
    </>
  );
}

export function NewsDetail() {
  const { id } = useParams();
  const { t } = useTranslation();
  const lang = useLang();
  const lp = useLp();
  const item = NEWS.find((n) => n.id === id && n.hasBody);
  const title = item ? t(`newsPage.items.${item.key}`) : t('blog.missingTitle');
  usePageTitle(title, item ? t(`newsPage.bodies.${item.key}`)[0] : '');
  if (!item) return <section className="py-24"><div className="container-x"><h1 className="text-3xl font-semibold text-pine-900">{title}</h1><Link to={lp('/news')} className="btn btn-pine mt-6">{t('newsPage.back')}</Link></div></section>;
  const photo = PHOTOS[`news-${item.id}`];
  return (
    <>
      <PageHero title={title} lead={fmtDate(item.date, item.precision, t('newsPage.months'), lang)} scene={item.scene} seed={4} slot={photo && photo.w >= 1200 ? `news-${item.id}` : undefined} crumbs={[{ label: t('newsPage.title'), to: lp('/news') }, { label: title }]} />
      <article className="py-14">
        <div className="container-x max-w-3xl">
          {photo && photo.w < 1200 && <img src={`${import.meta.env.BASE_URL}${photo.src}`} width={photo.w} height={photo.h} alt={t(`newsPage.photoAlt.${item.id}`)} className="mb-8 h-auto w-full" />}
          <div className="post-body">{t(`newsPage.bodies.${item.key}`).map((para, i) => <p key={i}>{para}</p>)}</div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to={lp('/news')} className="btn btn-outline"><ArrowLeft className="h-4 w-4" aria-hidden="true" />{t('newsPage.back')}</Link>
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="btn btn-pine">{t('common.readOriginal')}<ExternalLink className="h-4 w-4" aria-hidden="true" /></a>
          </div>
        </div>
      </article>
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
