import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Check, UserRound, Heart, Users, Compass } from 'lucide-react';
import { useLp, usePageTitle } from '../lib/lp';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import VideoPlayer from '../components/VideoPlayer';
import { videoIndex } from '../data/videos';
import Img from '../components/Img';

export function About() {
  const { t } = useTranslation();
  const lp = useLp();
  usePageTitle(t('about.title'), t('about.lead'));
  return (
    <>
      <PageHero plain center title={t('about.title')} lead={t('about.lead')} scene="hands" seed={1} slot="about-hero" crumbs={[{ label: t('nav.about') }]} />
      <section className="py-16">
        <div className="container-x mx-auto max-w-3xl text-center">
          <SectionHeading center title={t('about.whoTitle')} />
          {t('about.whoTexts').map((p, i) => <p key={i} className="mt-4 text-lg text-ink-soft">{p}</p>)}
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="container-x">
          <SectionHeading title={t('about.historyTitle')} />
          <ol className="relative space-y-8 border-s-2 border-crimson-500/60 ps-8">
            {t('about.history').map((h, i) => (
              <li key={i} className="relative">
                <span className="absolute -start-[41px] top-1 h-4 w-4 rounded-full border-4 border-white bg-crimson-500" aria-hidden="true" />
                <p className="font-display text-xl font-semibold text-pine-800">{h.year}</p>
                <p className="mt-1 max-w-2xl text-ink-soft">{h.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="py-16">
        <div className="container-x"><h2 className="mb-6 text-2xl font-semibold text-pine-900">{t('videos.watchTitle')}</h2><div className="max-w-3xl"><VideoPlayer index={videoIndex('bader')} headingLevel="h3" /></div></div>
      </section>
      <section className="bg-white py-16">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl zoom-img"><Img slot="about-2" scene="food" seed={3} alt="" /></div>
          <div>
            <SectionHeading title={t('about.doTitle')} text={t('about.doText')} />
            <ul className="grid gap-3 sm:grid-cols-2">
              {t('about.doItems').map((it, i) => (<li key={i} className="flex items-center gap-3"><span className="grid h-6 w-6 place-items-center rounded-full bg-pine-100 text-pine-700"><Check className="h-4 w-4" aria-hidden="true" /></span>{it}</li>))}
            </ul>
          </div>
        </div>
      </section>
      <section className="border-y border-sand-200 py-16">
        <div className="container-x mx-auto max-w-3xl text-center">
          <SectionHeading center title={t('home.student.title')} text={t('home.student.text')} />
          <p className="text-sm text-ink-soft">{t('home.student.note')}</p>
          <Link to={lp('/students')} className="btn btn-red mt-6">{t('home.student.cta')}</Link>
        </div>
      </section>
      <section className="bg-pine-900 py-14 text-center text-white">
        <div className="container-x"><h2 className="mb-6 text-2xl font-semibold md:text-3xl">{t('about.ctaTitle')}</h2><Link to={lp('/donate')} className="btn btn-red">{t('common.donateNow')}</Link></div>
      </section>
    </>
  );
}

export function Vision() {
  const { t } = useTranslation();
  usePageTitle(t('vision.title'), t('vision.lead'));
  const icons = [Heart, Users, Compass];
  return (
    <>
      <PageHero title={t('vision.title')} lead={t('vision.lead')} scene="globe" seed={2} slot="vision-hero" crumbs={[{ label: t('nav.about') }, { label: t('vision.title') }]} />
      <section className="py-16">
        <div className="container-x">
          <p className="mx-auto max-w-3xl text-center font-display text-2xl leading-relaxed text-pine-900 md:text-3xl">{t('vision.body')}</p>
          <p className="mx-auto mt-3 max-w-3xl text-center text-sm text-ink-soft">{t('vision.note')}</p>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {t('vision.pillars').map((p, i) => { const I = icons[i]; return (
              <article key={i} className="rounded-xl border border-sand-200 bg-white p-7 card-lift">
                <span className="mb-4 grid h-12 w-12 place-items-center rounded-lg bg-pine-100 text-pine-800"><I className="h-6 w-6" aria-hidden="true" /></span>
                <h2 className="mb-2 text-xl font-semibold text-pine-900">{p.t}</h2><p className="text-ink-soft">{p.d}</p>
              </article>); })}
          </div>
        </div>
      </section>
    </>
  );
}

export function Mission() {
  const { t } = useTranslation();
  usePageTitle(t('mission.title'), t('mission.lead'));
  return (
    <>
      <PageHero title={t('mission.title')} lead={t('mission.lead')} scene="hands" seed={3} slot="mission-hero" crumbs={[{ label: t('nav.about') }, { label: t('mission.title') }]} />
      <section className="py-16">
        <div className="container-x max-w-4xl">
          <ol className="space-y-6">
            {t('mission.items').map((it, i) => (
              <li key={i} className="flex gap-5 rounded-xl border border-sand-200 bg-white p-6 md:p-8">
                <span className="font-display text-5xl font-semibold leading-none text-pine-800">{new Intl.NumberFormat(document.documentElement.lang === 'en' ? 'en-US' : 'tr-TR').format(i + 1)}</span>
                <p className="text-lg text-pine-900 md:text-xl">{it}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

export function Board() {
  const { t } = useTranslation();
  usePageTitle(t('board.title'), t('board.lead'));
  const members = [
    { name: 'İsa ŞİMŞEK', role: 'president', photo: 'images/board/isa-simsek.jpg', pos: 'center 30%' },
    { name: 'Kemal KAMACI', role: 'vice', photo: 'images/board/kemal-kamaci.jpg', pos: 'center 22%' },
    { name: 'Mohammad Osman GONİ', role: 'secretary', photo: 'images/board/mohammad-osman-goni.jpg', pos: 'center 25%' },
  ];
  return (
    <>
      <PageHero plain title={t('board.title')} lead={t('board.lead')} scene="sponsor" seed={1} slot="board-hero" crumbs={[{ label: t('nav.about') }, { label: t('board.title') }]} />
      <section className="py-16">
        <div className="container-x">
          <ul className="grid gap-6 md:grid-cols-3">
            {members.map((m) => (
              <li key={m.name} className="overflow-hidden rounded-xl border border-sand-200 bg-white text-center card-lift">
                <div className="aspect-[4/3] overflow-hidden bg-sand-100"><img src={`${import.meta.env.BASE_URL}${m.photo}`} alt={m.name} loading="lazy" decoding="async" style={{ objectPosition: m.pos }} className="h-full w-full object-cover" /></div>
                <div className="p-6"><h2 className="text-xl font-semibold text-pine-900" lang="tr">{m.name}</h2><p className="mt-1 font-medium text-crimson-700">{t(`board.roles.${m.role}`)}</p></div>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-ink-soft">{t('board.note')}</p>
        </div>
      </section>
    </>
  );
}
