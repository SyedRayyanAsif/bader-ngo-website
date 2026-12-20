import { useParams, Link, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CATEGORIES, bySlug } from '../data/categories';
import { useLp, usePageTitle } from '../lib/lp';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import { PHOTOS, IMG } from '../data/photos';
import { photoUrl } from '../components/Img';
import { ORPHAN_BANK } from '../data/contact';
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
import { VolunteerForm } from './Volunteer';
import SponsorForm from '../components/SponsorForm';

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
  const [copied, setCopied] = useState(false);
  const copyIban = async () => {
    try { await navigator.clipboard.writeText(ORPHAN_BANK.iban.replace(/\s/g, '')); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked */ }
  };
  usePageTitle(cat ? t(`cats.${cat.key}.name`) : '', cat ? t(`cats.${cat.key}.intro`)[0] : '');
  if (slug === 'sadaqah') return <Navigate to={lp('/donate/zakat')} replace />;
  if (!cat) return <NotFound />;
  const k = `cats.${cat.key}`;
  const heroTitle = t(`${k}.name`);
  const heroLead = cat.key === 'sponsor' ? '' : t(`${k}.tagline`);
  const idx = CATEGORIES.indexOf(cat);
  const others = CATEGORIES.filter((c) => c !== cat).slice(idx % 6, (idx % 6) + 3);
  const extraScene = { water: 'children', mosque: 'children', orphan: 'school', food: 'qurban', humanitarian: 'tents' }[cat.key] || cat.scene;

  const videoIdxs = VIDEOS.map((v, i) => (v.cat === cat.key || (cat.key === 'sponsor' && v.key === 'orphanage') ? i : -1)).filter((i) => i >= 0);
  const real = [2, 3, 4].map((n) => `cat-${cat.key}-${n}`).filter((sl) => PHOTOS[sl]);
  const photoSet = (key, ids) => (
    <section key={key} className="py-16">
      <div className="container-x">
        <SectionHeading title={t(`${key}.title`)} text={t(`${key}.lead`)} />
        <ul className={`grid grid-cols-2 gap-3 md:gap-4 ${ids.length % 4 === 0 ? 'md:grid-cols-4' : 'md:grid-cols-3'}`}>
          {ids.map((id, i) => {
            const ph = IMG[id];
            return (
              <li key={id} className={i === 0 && ids.length % 2 === 1 ? 'col-span-2 md:col-span-1' : ''}>
                <a href={photoUrl(ph)} target="_blank" rel="noreferrer" className="block overflow-hidden bg-sand-100">
                  <img src={photoUrl(ph)} width={ph.w} height={ph.h} alt={t(`${key}.alts`)[i]} loading="lazy" decoding="async" style={{ objectPosition: ph.pos }} className="aspect-[4/3] h-full w-full object-cover" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );

  const blocks = {
    intro: () => (
      <section key="intro" className="py-16">
        <div className="container-x grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className={`space-y-5 ${real.length > 0 ? 'lg:col-span-5' : 'lg:col-span-8'}`}>
            {!cat.listed && <PendingNotice />}
            {t(`${k}.intro`).map((p, i) => <p key={i} className={i === 0 ? 'text-xl text-pine-900' : 'text-lg text-ink-soft'}>{p}</p>)}
          </div>
          {real.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 lg:col-span-7">
              {real.map((sl, j) => <div key={sl} className={`overflow-hidden rounded-2xl zoom-img ${real.length === 1 || (real.length === 3 && j === 0) || (real.length === 2 && false) ? 'col-span-2 aspect-[16/10]' : 'aspect-[4/5]'}`}><Img slot={sl} alt="" /></div>)}
            </div>
          ) : null}
        </div>
      </section>
    ),
    volunteer: () => (
      <section key="volunteer" className="py-16">
        <div className="container-x mx-auto max-w-4xl">
          <SectionHeading title={t('volunteer.orphanTitle')} text={t('volunteer.orphanText')} />
          <VolunteerForm />
        </div>
      </section>
    ),
    poster: () => {
      const ph = IMG[{ water: 'posterWater', food: 'posterFood', qurban: 'posterQurban' }[cat.key]];
      if (!ph) return null;
      return (
        <section key="poster" className="border-y border-sand-200 bg-white py-12">
          <div className="container-x">
            <a href={photoUrl(ph)} target="_blank" rel="noreferrer" className={`mx-auto block ${ph.w > ph.h ? 'max-w-3xl' : 'max-w-md'}`}>
              <img src={photoUrl(ph)} width={ph.w} height={ph.h} alt={t(`posters.${cat.key}`)} loading="lazy" decoding="async" className="h-auto w-full border border-sand-200" />
            </a>
          </div>
        </section>
      );
    },
    sponsorForm: () => (
      <section key="sponsorForm" id="sponsor-form" className="scroll-mt-24 bg-white py-16">
        <div className="container-x mx-auto max-w-3xl">
          <SectionHeading title={t('nav.sponsorMenu')} center />
          <SponsorForm />
        </div>
      </section>
    ),
    program: () => {
      const p = 'cats.sponsor.program';
      const wa = `https://wa.me/905399441387?text=${encodeURIComponent(t('common.whatsappSponsor'))}`;
      return (
        <section key="program" className="bg-white py-16">
          <div className="container-x">
            <SectionHeading eyebrow={t(`${p}.eyebrow`)} title={t(`${p}.title`)} text={t(`${p}.lead`)} />
            <div className="mb-10 grid grid-cols-2 gap-4">
              {[IMG.programHall, IMG.programParcels].map((ph, k) => (
                <img key={k} src={photoUrl(ph)} width={ph.w} height={ph.h} alt={t(`${p}.photoAlts`)[k]} loading="lazy" decoding="async"
                  style={{ objectPosition: ph.pos }} className="aspect-[16/10] w-full object-cover md:max-h-56" />
              ))}
            </div>
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {t(`${p}.stats`).map((s, i) => (
                  <div key={i} className="border border-sand-200 bg-sand-50 p-6">
                    <p className="font-display text-5xl font-semibold text-pine-800">{s.value}</p>
                    <p className="mt-2 text-ink-soft">{s.label}</p>
                  </div>
                ))}
                <div className="border border-sand-200 bg-sand-50 p-6 sm:col-span-2">
                  <p className="mb-3 font-semibold text-pine-900">{t(`${p}.aimsTitle`)}</p>
                  <ul className="grid gap-2 sm:grid-cols-3">
                    {t(`${p}.aims`).map((a, i) => <li key={i} className="text-ink-soft">{a}</li>)}
                  </ul>
                </div>
              </div>
              <div className="bg-pine-800 p-8 text-white lg:col-span-5">
                <p className="eyebrow !text-crimson-300">{t(`${p}.priceLabel`)}</p>
                <p className="mt-3 font-display text-6xl font-semibold">{t(`${p}.amount`)}</p>
                <p className="mt-1 text-lg text-white/85">{t(`${p}.per`)} · {t(`${p}.day`)}</p>
                <p className="mt-4 text-white/80">{t(`${p}.year`)}</p>
              </div>
            </div>
            <h3 className="mb-6 mt-14 text-2xl font-semibold text-pine-900">{t(`${p}.howTitle`)}</h3>
            <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {t(`${p}.how`).map((h, i) => (
                <li key={i} className="border border-sand-200 bg-sand-50 p-6">
                  <h4 className="font-semibold text-pine-900">{h.t}</h4><p className="mt-1 text-sm text-ink-soft">{h.d}</p>
                </li>
              ))}
            </ul>
            <h3 className="mb-6 mt-14 text-2xl font-semibold text-pine-900">{t(`${p}.joinTitle`)}</h3>
            <ol className="grid gap-5 md:grid-cols-3">
              {t(`${p}.join`).map((s, i) => (
                <li key={i} className="border border-sand-200 bg-white p-6">
                  <span className="font-display text-4xl font-semibold text-pine-800">{i + 1}</span>
                  <p className="mt-2 text-pine-900">{s}</p>
                </li>
              ))}
            </ol>
            <div className="mt-6 bg-pine-800 p-6 text-white md:p-8">
              <dl className="grid gap-4 sm:grid-cols-2">
                <div><dt className="text-sm text-white/75">{t('bank.bankName')}</dt><dd className="font-semibold">{ORPHAN_BANK.bank}</dd></div>
                <div><dt className="text-sm text-white/75">{t('bank.holder')}</dt><dd lang="tr" className="font-semibold">{ORPHAN_BANK.holder}</dd></div>
              </dl>
              <div className="mt-4 flex flex-wrap items-center gap-3 bg-white p-3 text-ink">
                <span className="text-sm text-ink-soft">{t('bank.iban')}</span>
                <code dir="ltr" className="font-mono text-base font-semibold text-pine-900 md:text-xl">{ORPHAN_BANK.iban}</code>
                <button type="button" onClick={copyIban} className="btn btn-outline !py-2 text-sm">{copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}{copied ? t('common.copied') : t('common.copy')}</button>
              </div>
              <p className="mt-3 text-sm text-white/85">{t(`${p}.note`)}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-red">{t(`${p}.cta`)}</a>
              <Link to={lp('/bank-accounts')} className="btn btn-outline">{t(`${p}.bank`)}</Link>
            </div>
          </div>
        </section>
      );
    },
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
                <span className="font-display text-4xl font-semibold text-pine-800">{new Intl.NumberFormat(document.documentElement.lang === 'en' ? 'en-US' : 'tr-TR').format(i + 1)}</span>
                <h3 className="mt-2 font-semibold text-pine-900">{s.t}</h3><p className="mt-1 text-sm text-ink-soft">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    ),
    waterTypes: () => {
      const sets = [['waterP1', 'waterP2', 'waterP3', 'waterP4'], ['waterCesme'], ['waterS1', 'waterS2', 'waterS3', 'waterS4', 'waterS5', 'waterS6']];
      const alts = [t('waterPumpPhotos.alts'), [t('waterTypes.cesmeAlt')], t('waterPhotos.alts')];
      const cols = ['grid-cols-2', 'grid-cols-1 max-w-[16rem]', 'grid-cols-2 sm:grid-cols-3'];
      return (
        <section key="waterTypes" className="bg-white py-16">
          <div className="container-x">
            <SectionHeading eyebrow={t('waterTypes.sub')} title={t('waterTypes.title')} text={t('waterTypes.lead')} />
            <div className="space-y-14">
              {t('waterTypes.types').map((ty, n) => (
                <article key={n} className="grid gap-8 border-t border-sand-200 pt-10 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-4">
                    <p className="font-display text-4xl font-semibold text-pine-800">{n + 1}</p>
                    <h3 className="mt-2 text-2xl font-semibold text-pine-900">{ty.t}</h3>
                    <p className="mt-3 text-ink-soft">{ty.d}</p>
                    <div className="mt-6 inline-block bg-pine-800 px-6 py-4 text-white">
                      <p className="font-display text-4xl font-semibold">{ty.price}</p>
                      <p className="text-sm text-white/85">{t('waterTypes.rate')}</p>
                    </div>
                  </div>
                  <ul className={`grid gap-3 lg:col-span-8 ${cols[n]}`}>
                    {sets[n].map((id, i) => {
                      const ph = IMG[id];
                      return (
                        <li key={id}>
                          <a href={photoUrl(ph)} target="_blank" rel="noreferrer" className="block overflow-hidden bg-sand-100">
                            <img src={photoUrl(ph)} width={ph.w} height={ph.h} alt={alts[n][i]} loading="lazy" decoding="async" className={`h-full w-full object-cover ${n === 1 ? '' : 'aspect-[4/3]'}`} />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              ))}
            </div>
            <p className="mx-auto mt-14 max-w-3xl border-t border-sand-200 pt-8 text-center font-display text-xl italic text-pine-800">“{t('waterTypes.quote')}”</p>
          </div>
        </section>
      );
    },
    orphanPhotos: () => photoSet('orphanPhotos', ['orphB1', 'orphB2', 'orphB3', 'orphB4', 'orphB5']),
    quranPhotos: () => photoSet('quranPhotos', ['quranQ1', 'quranQ2', 'quranQ3', 'quranQ4', 'quranQ5', 'quranQ6']),
    emergencyPhotos: () => photoSet('emergencyPhotos', ['emerE1', 'emerE2', 'emerE3', 'emerE4']),
    foodPhotos: () => photoSet('foodPhotos', ['foodF1', 'foodF2', 'foodF3', 'foodF4', 'foodF5', 'foodF6', 'foodF7', 'foodF8']),
    gallery: () => (
      <section key="gallery" className="py-16">
        <div className="container-x">
          <SectionHeading title={t('home.galleryTitle')} />
          <Gallery count={3} masonry={false} />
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
      <PageHero tall title={heroTitle} lead={heroLead} scene={cat.scene} seed={idx} slot={`cat-${cat.key}`}
        crumbs={[{ label: t('nav.donate'), to: lp('/donate') }, { label: heroTitle }]}>
        {cat.key === 'sponsor' && (
          <div className="space-y-4 text-ink-soft">
            <p className="text-lg">{t('cats.sponsor.program.story.intro')}</p>
            {t('cats.sponsor.program.story.parts').map((x, i) => (
              <div key={i}><h2 className="text-base font-semibold text-pine-900">{x.h}</h2><p className="mt-1">{x.p}</p></div>
            ))}
            <p className="text-lg font-semibold text-crimson-700">{t('cats.sponsor.program.story.closing')}</p>
          </div>
        )}
        {cat.key !== 'sponsor' && <a href="#donate" className="btn btn-red">{t('common.donateNow')}</a>}
      </PageHero>
      {cat.blocks.map((b, i) => (
        <Fragment key={b}>
          {blocks[b]?.()}
          {i === (cat.videoLast ? cat.blocks.length - 1 : 0) && videoIdxs.map((vi) => (
            <section key={VIDEOS[vi].key} className="border-y border-sand-200 bg-white py-16">
              <div className="container-x grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-5">
                  <p className="eyebrow mb-4">{t('home.videoEyebrow')}</p>
                  <h2 className="text-3xl font-semibold text-pine-900 md:text-4xl">{t('videos.items')[vi].title}</h2>
                  <p className="mt-5 text-lg text-ink-soft">{t('videos.items')[vi].text}</p>
                </div>
                <div className="lg:col-span-7"><VideoPlayer index={vi} showText={false} /></div>
              </div>
            </section>
          ))}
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
