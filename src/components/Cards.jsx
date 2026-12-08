import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Calendar, ExternalLink } from 'lucide-react';
import Img from './Img';
import CatIcon from './CatIcon';
import { useLp, useLang, fmtDate } from '../lib/lp';

/** Image-led donation category tile. */
export function CategoryTile({ cat, seed = 0, tall = false }) {
  const { t } = useTranslation();
  const lp = useLp();
  return (
    <Link to={lp(`/donate/${cat.slug}`)} className={`group relative isolate block overflow-hidden rounded-xl bg-pine-900 card-lift ${tall ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>
      <div className="absolute inset-0 -z-10 zoom-img"><Img slot={`cat-${cat.key}`} scene={cat.scene} seed={seed} alt="" /></div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-pine-950 via-pine-950/70 via-45% to-pine-950/0" />
      <div className="flex h-full flex-col justify-end p-5 text-white">
        <span className="mb-3 grid h-10 w-10 place-items-center rounded-lg bg-crimson-500 text-white"><CatIcon name={cat.icon} /></span>
        <h3 className="text-xl font-semibold md:text-2xl">{t(`cats.${cat.key}.name`)}</h3>
        <p className="mt-1 text-sm text-white/80">{t(`cats.${cat.key}.short`)}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-crimson-300">{t('common.donate')}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" aria-hidden="true" /></span>
      </div>
    </Link>
  );
}

/** Compact text-forward card with icon, used on activities page. */
export function ProjectCard({ cat, seed = 0, preview = false }) {
  const { t } = useTranslation();
  const lp = useLp();
  return (
    <Link to={lp(`/donate/${cat.slug}`)} className="group flex flex-col overflow-hidden rounded-xl border border-sand-200 bg-white card-lift">
      <div className="relative aspect-[16/10] overflow-hidden zoom-img">
        <Img slot={`cat-${cat.key}`} scene={cat.scene} seed={seed} alt="" />
        {preview && <span className="absolute start-3 top-3 rounded-sm bg-white/90 px-2.5 py-1 text-xs font-semibold text-crimson-700">{t('demo.pendingTitle')}</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-2 text-pine-700"><CatIcon name={cat.icon} className="h-5 w-5" /><span className="eyebrow !text-pine-700">{t(`cats.${cat.key}.short`)}</span></div>
        <h3 className="text-xl font-semibold text-pine-900">{t(`cats.${cat.key}.name`)}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-ink-soft">{t(`cats.${cat.key}.intro`)[0]}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-pine-800">{t('common.learnMore')}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" aria-hidden="true" /></span>
      </div>
    </Link>
  );
}

function Wrap({ item, lp, className, children }) {
  return item.hasBody
    ? <Link to={lp(`/news/${item.id}`)} className={className}>{children}</Link>
    : <a href={item.url} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}

export function NewsCard({ item, featured = false }) {
  const { t } = useTranslation();
  const lp = useLp();
  const lang = useLang();
  const months = t('newsPage.months');
  return (
    <Wrap item={item} lp={lp} className={`group flex flex-col overflow-hidden rounded-xl border border-sand-200 bg-white card-lift ${featured ? 'md:col-span-2 md:flex-row' : ''}`}>
      <div className={`relative overflow-hidden zoom-img ${featured ? 'aspect-[16/10] md:w-1/2' : 'aspect-[16/10]'}`}>
        <Img slot={`news-${item.id}`} scene={item.scene} seed={item.id.length} alt="" />
        <span className="absolute start-3 top-3 rounded-sm bg-azure-700 px-3 py-1 text-xs font-semibold text-white">{t(`newsPage.types.${item.type}`)}</span>
      </div>
      <div className={`flex flex-1 flex-col p-5 ${featured ? 'md:justify-center md:p-8' : ''}`}>
        <p className="flex items-center gap-1.5 text-sm text-ink-soft"><Calendar className="h-4 w-4" aria-hidden="true" />{fmtDate(item.date, item.precision, months, lang)}</p>
        <h3 className={`mt-2 font-semibold text-pine-900 ${featured ? 'text-2xl md:text-3xl' : 'text-lg'}`}>{t(`newsPage.items.${item.key}`)}</h3>
        {item.hasBody
          ? <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-pine-800">{t('common.readMore')}<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
          : <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-pine-800">{t('common.readOriginal')}<ExternalLink className="h-4 w-4" aria-hidden="true" /></span>}
      </div>
    </Wrap>
  );
}

/** Full-width campaign banner with photo background and CTA. */
export function CampaignBanner({ eyebrow, title, text, scene, slot, to, seed = 0, flip = false }) {
  const { t } = useTranslation();
  return (
    <section className="relative isolate overflow-hidden bg-pine-900">
      <div className="absolute inset-0 -z-10 zoom-img"><Img slot={slot} scene={scene} seed={seed} alt="" /></div>
      <div className={`absolute inset-0 -z-10 bg-gradient-to-t from-pine-950/95 via-pine-950/70 to-pine-950/30 ${flip ? 'md:bg-gradient-to-l' : 'md:bg-gradient-to-r'} md:from-pine-950/90 md:via-pine-950/60 md:to-transparent`} />
      <div className={`container-x flex min-h-[380px] items-center py-14 ${flip ? 'justify-end' : ''}`}>
        <div className={`max-w-xl ${flip ? 'md:text-end' : ''}`}>
          <p className="eyebrow mb-3 !text-crimson-300">{eyebrow}</p>
          <h2 className="text-3xl font-semibold text-white md:text-5xl">{title}</h2>
          <p className="mt-4 text-lg text-white/85">{text}</p>
          <div className={`mt-7 flex flex-wrap gap-3 ${flip ? 'md:justify-end' : ''}`}>{to}</div>
        </div>
      </div>
    </section>
  );
}
