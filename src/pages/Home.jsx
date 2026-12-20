import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Heart, Quote, Play, Users, Globe, GraduationCap } from 'lucide-react';
import { CATEGORIES, FEATURED, byKey } from '../data/categories';
import { NEWS } from '../data/news';
import { useLp, useLang, usePageTitle } from '../lib/lp';
import Img, { photoUrl } from '../components/Img';
import { IMG } from '../data/photos';
import SectionHeading from '../components/SectionHeading';
import { CampaignBanner, CategoryTile, NewsCard } from '../components/Cards';
import Gallery from '../components/Gallery';
import HeroSlideshow from '../components/HeroSlideshow';
import { VIDEOS } from '../data/videos';
import ContactInfo from '../components/ContactInfo';
import { MAP_EMBED } from '../data/contact';

export default function Home() {
  const { t } = useTranslation();
  const lp = useLp();
  const lang = useLang();
  usePageTitle('', t('home.heroText'));
  const feat = FEATURED.map((k) => byKey(k));
  const water = byKey('water');
  return (
    <>
      <HeroSlideshow />

      <section className="bg-crimson-500 text-white">
        <div className="container-x flex flex-col items-start justify-between gap-4 py-6 md:flex-row md:items-center">
          <p className="text-lg font-medium md:text-xl">{t('home.stripText')}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Link to={lp('/donate')} className="btn btn-white !px-7 !py-3 font-semibold"><Heart className="h-5 w-5" aria-hidden="true" />{t('common.donateNow')}</Link>
            <Link to={lp('/bank-accounts')} className="font-semibold underline underline-offset-4 hover:text-white/85">{t('nav.bank')}</Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4"><SectionHeading eyebrow={t('home.catsEyebrow')} title={t('home.catsTitle')} text={t('home.catsText')} /></div>
          <div className="lg:col-span-8">
          <div className="grid gap-x-10 border-b border-sand-200 sm:grid-cols-2">
            {feat.map((c) => <CategoryTile key={c.key} cat={c} />)}
          </div>
          <div className="mt-12 flex flex-wrap gap-2">
            {CATEGORIES.filter((c) => !FEATURED.includes(c.key)).map((c) => (
              <Link key={c.key} to={lp(`/donate/${c.slug}`)} className="rounded-sm border border-sand-200 bg-white px-4 py-2 text-sm font-medium text-pine-900 transition-colors hover:border-pine-700 hover:bg-pine-50">{t(`cats.${c.key}.name`)}</Link>
            ))}
          </div>
          </div>
        </div>
      </section>

      <section className="border-y border-sand-200 bg-white py-16">
        <div className="container-x">
          <Link to={lp('/donate/water-well')} className="mx-auto block max-w-4xl" aria-label={t('home.waterPosterLink')}>
            <img src={photoUrl(IMG.posterWater)} width={IMG.posterWater.w} height={IMG.posterWater.h} alt={t('posters.water')} loading="lazy" decoding="async" className="h-auto w-full border border-sand-200" />
          </Link>
        </div>
      </section>

      <section className="bg-pine-800 py-24 text-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden zoom-img"><Img slot="home-about" scene="hands" seed={2} alt="" /></div>
            <div className="absolute -bottom-6 end-4 hidden bg-pine-950 p-5 text-white md:block">
              <p className="font-display text-4xl font-semibold text-crimson-300">{t('home.impact.1.value')}</p>
              <p className="mt-1 max-w-[180px] text-sm text-white/85">{t('home.impact.1.label')}</p>
            </div>
          </div>
          <div>
            <p className="eyebrow mb-3 !text-crimson-300">{t('home.aboutEyebrow')}</p>
            <h2 className="mb-5 flex gap-3 text-3xl font-semibold text-white md:text-4xl"><Quote className="mt-1 h-8 w-8 shrink-0 text-crimson-300" aria-hidden="true" />{t('home.aboutTitle')}</h2>
            <p className="mb-4 text-lg text-white/85">{t('home.aboutP1')}</p>
            <p className="mb-7 text-white/75">{t('home.aboutP2')}</p>
            <Link to={lp('/about')} className="btn btn-red">{t('home.aboutCta')}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="border-y border-sand-200 bg-white py-24">
        <div className="container-x">
          <SectionHeading eyebrow={t('home.mvEyebrow')} title={t('home.mvTitle')} />
          <div className="grid gap-10 md:grid-cols-2 md:gap-0">
            <article className="md:border-e md:border-sand-200 md:pe-12">
              <h3 className="mb-3 text-2xl font-semibold text-pine-800">{t('nav.vision')}</h3>
              <p className="text-lg text-ink-soft">{t('home.visionShort')}</p>
              <Link to={lp('/vision')} className="mt-5 inline-flex items-center gap-1.5 border-b-2 border-crimson-500 pb-0.5 font-semibold text-pine-900">{t('common.learnMore')}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
            </article>
            <article className="md:ps-12">
              <h3 className="mb-3 text-2xl font-semibold text-pine-800">{t('nav.mission')}</h3>
              <p className="text-lg text-ink-soft">{t('home.missionShort')}</p>
              <Link to={lp('/mission')} className="mt-5 inline-flex items-center gap-1.5 border-b-2 border-crimson-500 pb-0.5 font-semibold text-pine-900">{t('common.learnMore')}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
            </article>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-3">{t('home.student.eyebrow')}</p>
            <h2 className="text-3xl font-semibold text-pine-900 md:text-4xl">{t('home.student.title')}</h2>
            <p className="mt-5 text-lg text-ink-soft">{t('home.student.text')}</p>
            <Link to={lp('/students')} className="btn btn-red mt-7">{t('home.student.cta')}</Link>
          </div>
          <div className="lg:col-span-7">
            <ul className="grid gap-4 sm:grid-cols-3">
              {t('home.student.items').map((it, i) => { const I = [GraduationCap, Globe, Users][i]; return (
                <li key={i} className="border border-sand-200 bg-white p-6">
                  <span className="mb-4 grid h-11 w-11 place-items-center bg-pine-800 text-crimson-300"><I className="h-5 w-5" aria-hidden="true" /></span>
                  <p className="font-semibold text-pine-900">{it.t}</p>
                  <p className="mt-1 text-sm text-ink-soft">{it.d}</p>
                </li>
              ); })}
            </ul>
            <p className="mt-4 text-sm text-ink-soft">{t('home.student.note')}</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <p className="eyebrow mb-2">{t('home.waterEyebrow')}</p>
            <h2 className="mb-4 text-3xl font-semibold text-pine-900 md:text-4xl">{t('home.waterTitle')}</h2>
            <p className="mb-6 text-lg text-ink-soft">{t('home.waterText')}</p>
            <ul className="mb-8 grid gap-3 sm:grid-cols-3">
              {t('cats.water.items').map((it, i) => (
                <li key={i} className="border border-sand-200 bg-white p-4">
                  <p className="font-semibold text-pine-900">{it.t}</p>
                </li>
              ))}
            </ul>
            <Link to={lp(`/donate/${water.slug}`)} className="btn btn-red">{t('common.donate')}</Link>
          </div>
          <div className="order-1 aspect-[4/3] overflow-hidden zoom-img lg:order-2"><Img slot="cat-water" scene="water" seed={0} alt="" /></div>
        </div>
      </section>

      <section className="border-y border-sand-200 bg-white py-20">
        <div className="container-x grid gap-12 md:grid-cols-3 md:gap-0">
          {[
            { k: 'qurban', e: 'home.qurbanBanner.eyebrow', ti: 'home.qurbanBanner.title', tx: 'home.qurbanBanner.text' },
            { k: 'mosque', e: 'home.mosqueEyebrow', ti: 'home.mosqueTitle', tx: 'home.mosqueText' },
            { k: 'quran', e: 'home.quranEyebrow', ti: 'home.quranTitle', tx: 'home.quranText' },
          ].map((b, n) => {
            const c = byKey(b.k);
            return (
              <article key={b.k} className={`flex flex-col ${n > 0 ? 'md:border-s md:border-sand-200 md:ps-10' : ''} ${n < 2 ? 'md:pe-10' : ''}`}>
                <p className="eyebrow mb-3">{t(b.e)}</p>
                <h2 className="text-2xl font-semibold text-pine-900 md:text-3xl">{t(b.ti)}</h2>
                <p className="mt-4 flex-1 text-ink-soft">{t(b.tx)}</p>
                <Link to={lp(`/donate/${c.slug}`)} className="btn btn-red mt-6 self-start">{t('common.donate')}</Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="eyebrow mb-3">{t('home.iftar.eyebrow')}</p>
              <h2 className="text-3xl font-semibold text-pine-900 md:text-4xl">{t('home.iftar.title')}</h2>
              <p className="mt-5 text-lg text-ink-soft">{t('home.iftar.text')}</p>
              <Link to={lp('/donate/ramadan')} className="btn btn-red mt-7">{t('home.iftar.cta')}</Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
              {['cat-ramadan', 'cat-ramadan-2', 'cat-ramadan-3'].map((sl, i) => (
                <div key={sl} className="aspect-[4/3] overflow-hidden zoom-img"><Img slot={sl} alt={t('home.iftar.alts')[i]} /></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CampaignBanner flip slot="home-banner-orphan" scene="sponsor" seed={3} eyebrow={t('home.orphanBanner.eyebrow')} title={t('home.orphanBanner.title')} text={t('home.orphanBanner.text')}
        to={<><Link to={lp('/donate/orphan-sponsorship')} className="btn btn-red">{t('cats.sponsor.name')}</Link><Link to={lp('/donate/orphan-support')} className="btn btn-ghost">{t('cats.orphan.name')}</Link></>} />

      <section className="border-y border-sand-200 py-20">
        <div className="container-x">
          <SectionHeading eyebrow={t('home.impactEyebrow')} title={t('home.impactTitle')} />
          <dl className="grid border-t border-sand-200 sm:grid-cols-2 lg:grid-cols-4">
            {t('home.impact').map((it, i) => (
              <div key={i} className="border-b border-sand-200 py-8 pe-6 lg:border-b-0 lg:border-e lg:px-8 lg:first:ps-0 lg:last:border-e-0">
                <dt className="font-display text-5xl font-semibold text-pine-800">{it.value}</dt>
                <dd className="mt-3 text-ink-soft">{it.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-ink-soft">{t('home.impactNote')}</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow={t('home.newsEyebrow')} title={t('home.newsTitle')} />
            <Link to={lp('/news')} className="mb-10 inline-flex items-center gap-1.5 border-b-2 border-crimson-500 pb-0.5 font-semibold text-pine-900">{t('common.viewAll')}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
          </div>
          <div className="grid gap-x-10 md:grid-cols-3">
            {[NEWS[4], NEWS[0], NEWS[5]].map((n) => <NewsCard key={n.id} item={n} />)}
          </div>
        </div>
      </section>

      <section className="border-t border-sand-200 py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow={t('home.galleryEyebrow')} title={t('home.galleryTitle')} />
            <Link to={lp('/gallery')} className="mb-10 inline-flex items-center gap-1.5 border-b-2 border-crimson-500 pb-0.5 font-semibold text-pine-900">{t('common.viewAll')}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
          </div>
          <Gallery count={3} />
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow={t('home.videoEyebrow')} title={t('home.videoTitle')} />
            <Link to={lp('/videos')} className="mb-10 inline-flex items-center gap-1.5 border-b-2 border-crimson-500 pb-0.5 font-semibold text-pine-900">{t('common.viewAll')}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {VIDEOS.slice(0, 3).map((v, i) => (
              <Link key={v.key} to={lp('/videos')} className="group block" aria-label={t('videos.items')[i].title}>
                <span className="relative block aspect-video overflow-hidden bg-pine-900">
                  <img src={`${import.meta.env.BASE_URL}${v.poster}`} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90" />
                  <span className="absolute inset-0 grid place-items-center"><span className="grid h-14 w-14 place-items-center bg-crimson-500 text-white"><Play className="h-6 w-6 translate-x-0.5" aria-hidden="true" /></span></span>
                </span>
                <span className="mt-3 block text-lg font-semibold text-pine-900 group-hover:underline decoration-crimson-500 underline-offset-4">{t('videos.items')[i].title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-pine-800 py-16 text-white">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">{t('home.ctaTitle')}</h2><p className="mt-2 max-w-xl text-white/80">{t('home.ctaText')}</p>
            <div className="mt-6 flex flex-wrap gap-3"><Link to={lp('/contact')} className="btn btn-red">{t('home.ctaButton')}</Link><Link to={lp('/bank-accounts')} className="btn btn-ghost">{t('home.ctaBank')}</Link></div>
          </div>
          <div className="space-y-4">
            <div className="bg-white/10 p-6 ring-1 ring-white/20 text-white/85"><ContactInfo linkClass="hover:text-crimson-300" directions /></div>
            <iframe title={t('contact.mapTitle')} loading="lazy" className="h-64 w-full border-0 bg-sand-100" allowFullScreen referrerPolicy="no-referrer-when-downgrade" src={MAP_EMBED(lang)} />
          </div>
        </div>
      </section>
    </>
  );
}
