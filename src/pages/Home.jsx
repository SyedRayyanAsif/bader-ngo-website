import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Quote, Play } from 'lucide-react';
import { CATEGORIES, FEATURED, byKey } from '../data/categories';
import { NEWS } from '../data/news';
import { useLp, usePageTitle } from '../lib/lp';
import Img from '../components/Img';
import SectionHeading from '../components/SectionHeading';
import { CampaignBanner, CategoryTile, NewsCard } from '../components/Cards';
import Gallery from '../components/Gallery';

function Hero() {
  const { t } = useTranslation();
  const lp = useLp();
  const slides = t('home.heroSlides');
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setI((v) => (v + 1) % slides.length), 6500);
    return () => clearInterval(id);
  }, [slides.length]);
  return (
    <section className="relative isolate overflow-hidden bg-pine-950">
      {slides.map((s, k) => (
        <div key={k} className={`absolute inset-0 -z-10 transition-opacity duration-1000 ${k === i ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true">
          <Img slot={k === 0 ? 'hero' : `hero-${k + 1}`} scene={s.scene} seed={k} alt="" />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-pine-950/95 via-pine-950/75 to-pine-950/40 md:bg-gradient-to-r md:from-pine-950/92 md:via-pine-950/70 md:to-pine-950/15" />
      <div className="container-x flex min-h-[560px] flex-col justify-center py-16 md:min-h-[680px]">
        <p className="eyebrow reveal mb-4 !text-crimson-300">{t('home.heroEyebrow')}</p>
        <h1 className="reveal max-w-3xl text-4xl font-bold text-white md:text-6xl" style={{ animationDelay: '.08s' }}>{t('home.heroTitle')}</h1>
        <p className="reveal mt-6 max-w-2xl text-lg text-white/85" style={{ animationDelay: '.16s' }}>{t('home.heroText')}</p>
        <div className="reveal mt-8 flex flex-wrap gap-3" style={{ animationDelay: '.24s' }}>
          <Link to={lp('/donate')} className="btn btn-red !px-7 !py-3.5 text-lg">{t('common.donateNow')}</Link>
          <Link to={lp('/activities')} className="btn btn-ghost !px-7 !py-3.5 text-lg">{t('home.heroSecondary')}</Link>
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-3">
          {slides.map((s, k) => (
            <button key={k} type="button" onClick={() => setI(k)} aria-pressed={k === i} className={`rounded-full border px-4 py-2 text-sm font-medium backdrop-blur transition-colors ${k === i ? 'border-crimson-500 bg-crimson-500 text-white' : 'border-white/40 bg-white/10 text-white hover:bg-white/20'}`}>
              {s.kicker}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { t } = useTranslation();
  const lp = useLp();
  usePageTitle('', t('home.heroText'));
  const feat = FEATURED.map((k) => byKey(k));
  const water = byKey('water');
  return (
    <>
      <Hero />

      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow={t('home.catsEyebrow')} title={t('home.catsTitle')} text={t('home.catsText')} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {feat.map((c, i) => <CategoryTile key={c.key} cat={c} seed={i} />)}
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.filter((c) => !FEATURED.includes(c.key)).map((c) => (
              <Link key={c.key} to={lp(`/donate/${c.slug}`)} className="rounded-full border border-sand-200 bg-white px-4 py-2 text-sm font-medium text-pine-900 transition-colors hover:border-pine-700 hover:bg-pine-50">{t(`cats.${c.key}.name`)}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl zoom-img shadow-2xl shadow-pine-950/20"><Img slot="home-about" scene="hands" seed={2} alt="" /></div>
            <div className="absolute -bottom-6 end-4 hidden rounded-xl bg-pine-800 p-5 text-white shadow-xl md:block">
              <p className="font-display text-4xl font-bold text-crimson-300">{t('home.impact.1.value')}</p>
              <p className="mt-1 max-w-[180px] text-sm text-white/85">{t('home.impact.1.label')}</p>
            </div>
          </div>
          <div>
            <p className="eyebrow mb-2">{t('home.aboutEyebrow')}</p>
            <h2 className="mb-5 flex gap-3 text-3xl font-bold text-pine-900 md:text-4xl"><Quote className="mt-1 h-8 w-8 shrink-0 text-crimson-500" aria-hidden="true" />{t('home.aboutTitle')}</h2>
            <p className="mb-4 text-lg text-ink-soft">{t('home.aboutP1')}</p>
            <p className="mb-7 text-ink-soft">{t('home.aboutP2')}</p>
            <Link to={lp('/about')} className="btn btn-pine">{t('home.aboutCta')}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-pine-900 py-20 text-white">
        <div className="container-x">
          <SectionHeading eyebrow={t('home.mvEyebrow')} title={t('home.mvTitle')} light />
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-xl border border-white/15 bg-white/5 p-8">
              <h3 className="mb-3 text-2xl font-bold text-crimson-300">{t('nav.vision')}</h3>
              <p className="text-white/85">{t('home.visionShort')}</p>
              <Link to={lp('/vision')} className="mt-5 inline-flex items-center gap-1.5 font-semibold text-crimson-300 hover:underline">{t('common.learnMore')}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
            </article>
            <article className="rounded-xl border border-white/15 bg-white/5 p-8">
              <h3 className="mb-3 text-2xl font-bold text-crimson-300">{t('nav.mission')}</h3>
              <p className="text-white/85">{t('home.missionShort')}</p>
              <Link to={lp('/mission')} className="mt-5 inline-flex items-center gap-1.5 font-semibold text-crimson-300 hover:underline">{t('common.learnMore')}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
            </article>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <p className="eyebrow mb-2">{t('home.waterEyebrow')}</p>
            <h2 className="mb-4 text-3xl font-bold text-pine-900 md:text-4xl">{t('home.waterTitle')}</h2>
            <p className="mb-6 text-lg text-ink-soft">{t('home.waterText')}</p>
            <ul className="mb-8 grid gap-3 sm:grid-cols-3">
              {t('cats.water.items').map((it, i) => (
                <li key={i} className="rounded-lg border border-sand-200 bg-white p-4">
                  <p className="font-bold text-pine-900">{it.t}</p>
                </li>
              ))}
            </ul>
            <Link to={lp(`/donate/${water.slug}`)} className="btn btn-red">{t('common.donate')}</Link>
          </div>
          <div className="order-1 grid grid-cols-2 gap-4 lg:order-2">
            <div className="col-span-2 aspect-[16/9] overflow-hidden rounded-2xl zoom-img"><Img slot="cat-water" scene="water" seed={0} alt="" /></div>
            <div className="aspect-[4/3] overflow-hidden rounded-xl zoom-img"><Img slot="cat-water-2" scene="water" seed={3} alt="" /></div>
            <div className="aspect-[4/3] overflow-hidden rounded-xl zoom-img"><Img slot="cat-water-3" scene="children" seed={5} alt="" /></div>
          </div>
        </div>
      </section>

      <CampaignBanner slot="home-banner-qurban" scene="qurban" seed={1} eyebrow={t('home.qurbanBanner.eyebrow')} title={t('home.qurbanBanner.title')} text={t('home.qurbanBanner.text')}
        to={<><Link to={lp('/donate/qurban')} className="btn btn-red">{t('common.donate')}</Link><Link to={lp('/donate/qurban')} className="btn btn-ghost">{t('common.learnMore')}</Link></>} />

      <section className="py-20">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            { k: 'mosque', e: 'home.mosqueEyebrow', ti: 'home.mosqueTitle', tx: 'home.mosqueText', seed: 2 },
            { k: 'quran', e: 'home.quranEyebrow', ti: 'home.quranTitle', tx: 'home.quranText', seed: 4 },
          ].map((b) => {
            const c = byKey(b.k);
            return (
              <article key={b.k} className="group relative isolate overflow-hidden rounded-2xl bg-pine-900 card-lift">
                <div className="absolute inset-0 -z-10 zoom-img"><Img slot={`cat-${c.key}`} scene={c.scene} seed={b.seed} alt="" /></div>
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-pine-950 via-pine-950/80 via-50% to-pine-950/10" />
                <div className="flex min-h-[440px] flex-col justify-end p-8 text-white">
                  <p className="eyebrow mb-2 !text-crimson-300">{t(b.e)}</p>
                  <h2 className="text-2xl font-bold md:text-3xl">{t(b.ti)}</h2>
                  <p className="mt-3 max-w-md text-white/85">{t(b.tx)}</p>
                  <Link to={lp(`/donate/${c.slug}`)} className="btn btn-red mt-6 self-start">{t('common.donate')}</Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CampaignBanner flip slot="home-banner-orphan" scene="sponsor" seed={3} eyebrow={t('home.orphanBanner.eyebrow')} title={t('home.orphanBanner.title')} text={t('home.orphanBanner.text')}
        to={<><Link to={lp('/donate/orphan-sponsorship')} className="btn btn-red">{t('cats.sponsor.name')}</Link><Link to={lp('/donate/orphan-support')} className="btn btn-ghost">{t('cats.orphan.name')}</Link></>} />

      <section className="bg-pine-950 py-20 text-white">
        <div className="container-x">
          <SectionHeading eyebrow={t('home.impactEyebrow')} title={t('home.impactTitle')} light />
          <dl className="grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {t('home.impact').map((it, i) => (
              <div key={i} className="bg-pine-900 p-7">
                <dt className="font-display text-5xl font-bold text-crimson-300">{it.value}</dt>
                <dd className="mt-3 text-white/80">{it.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-white/55">{t('home.impactNote')}</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow={t('home.newsEyebrow')} title={t('home.newsTitle')} />
            <Link to={lp('/news')} className="mb-10 inline-flex items-center gap-1.5 font-semibold text-pine-800 hover:underline">{t('common.viewAll')}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[NEWS[4], NEWS[0], NEWS[5]].map((n) => <NewsCard key={n.id} item={n} />)}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow={t('home.galleryEyebrow')} title={t('home.galleryTitle')} />
            <Link to={lp('/gallery')} className="mb-10 inline-flex items-center gap-1.5 font-semibold text-pine-800 hover:underline">{t('common.viewAll')}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
          </div>
          <Gallery count={8} />
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow={t('home.videoEyebrow')} title={t('home.videoTitle')} />
            <Link to={lp('/videos')} className="mb-10 inline-flex items-center gap-1.5 font-semibold text-pine-800 hover:underline">{t('common.viewAll')}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {t('videos.items').map((title, i) => (
              <Link key={i} to={lp('/videos')} className="group relative isolate block aspect-video overflow-hidden rounded-xl bg-pine-900 card-lift">
                <div className="absolute inset-0 -z-10 zoom-img"><Img slot={`video-${i + 1}`} scene={['water', 'globe', 'sponsor'][i]} seed={i + 6} alt="" /></div>
                <div className="absolute inset-0 -z-10 bg-pine-950/45" />
                <span className="absolute inset-0 grid place-items-center"><span className="grid h-16 w-16 place-items-center rounded-full bg-crimson-500 text-white shadow-xl transition-transform group-hover:scale-110"><Play className="h-7 w-7 translate-x-0.5" aria-hidden="true" /></span></span>
                <span className="absolute inset-x-0 bottom-0 p-4 font-semibold text-white">{title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-pine-800 py-16 text-white">
        <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl"><h2 className="text-2xl font-bold md:text-3xl">{t('home.ctaTitle')}</h2><p className="mt-2 text-white/80">{t('home.ctaText')}</p></div>
          <div className="flex flex-wrap gap-3"><Link to={lp('/contact')} className="btn btn-red">{t('home.ctaButton')}</Link><Link to={lp('/bank-accounts')} className="btn btn-ghost">{t('home.ctaBank')}</Link></div>
        </div>
      </section>
    </>
  );
}
