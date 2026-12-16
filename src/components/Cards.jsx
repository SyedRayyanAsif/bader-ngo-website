import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Calendar, ExternalLink } from 'lucide-react';
import Img from './Img';
import CatIcon from './CatIcon';
import { useLp, useLang, fmtDate } from '../lib/lp';

/** Image-led donation category tile. */
export function CategoryTile({ cat }) {
  const { t } = useTranslation();
  const lp = useLp();
  return (
    <Link to={lp(`/donate/${cat.slug}`)} className="group flex items-center gap-5 border-t border-sand-200 py-6 transition-colors hover:border-pine-800">
      <span className="grid h-12 w-12 shrink-0 place-items-center bg-pine-800 text-white"><CatIcon name={cat.icon} /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-xl font-semibold text-pine-900">{t(`cats.${cat.key}.name`)}</span>
        <span className="block text-ink-soft">{t(`cats.${cat.key}.short`)}</span>
      </span>
      <ArrowRight className="h-5 w-5 shrink-0 text-pine-900 transition-transform group-hover:translate-x-1 rtl:rotate-180" aria-hidden="true" />
    </Link>
  );
}

/** Text-led activity card (no photograph), used on the activities page. */
export function ProjectCard({ cat, preview = false }) {
  const { t } = useTranslation();
  const lp = useLp();
  return (
    <Link to={lp(`/donate/${cat.slug}`)} className="group flex flex-col border-t-2 border-pine-900 bg-white p-7 card-lift border-x border-b border-x-sand-200 border-b-sand-200">
      <div className="mb-4 flex items-center justify-between">
        <span className="grid h-11 w-11 place-items-center bg-pine-800 text-white"><CatIcon name={cat.icon} /></span>
        {preview && <span className="text-xs font-semibold text-crimson-700">{t('demo.pendingTitle')}</span>}
      </div>
      <h3 className="text-xl font-semibold text-pine-900">{t(`cats.${cat.key}.name`)}</h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm text-ink-soft">{t(`cats.${cat.key}.intro`)[0]}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 border-b-2 border-crimson-500 pb-0.5 self-start text-sm font-semibold text-pine-900">{t('common.learnMore')}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" aria-hidden="true" /></span>
    </Link>
  );
}

function Wrap({ item, lp, className, children }) {
  return item.hasBody
    ? <Link to={lp(`/news/${item.id}`)} className={className}>{children}</Link>
    : <a href={item.url} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}

export function NewsCard({ item }) {
  const { t } = useTranslation();
  const lp = useLp();
  const lang = useLang();
  const months = t('newsPage.months');
  return (
    <Wrap item={item} lp={lp} className="group flex flex-col border-t-2 border-pine-900 py-6">
      <p className="flex items-center gap-3 text-sm"><span className="eyebrow">{t(`newsPage.types.${item.type}`)}</span><span className="flex items-center gap-1.5 text-ink-soft"><Calendar className="h-4 w-4" aria-hidden="true" />{fmtDate(item.date, item.precision, months, lang)}</span></p>
      <h3 className="mt-3 text-2xl font-semibold text-pine-900 group-hover:underline decoration-crimson-500 underline-offset-4">{t(`newsPage.items.${item.key}`)}</h3>
      {item.hasBody
        ? <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-pine-900">{t('common.readMore')}<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
        : <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-pine-900">{t('common.readOriginal')}<ExternalLink className="h-4 w-4" aria-hidden="true" /></span>}
    </Wrap>
  );
}

/** Full-width campaign banner with photo background and CTA. */
export function CampaignBanner({ eyebrow, title, text, scene, slot, to, seed = 0, flip = false }) {
  const { t } = useTranslation();
  return (
    <section className="relative isolate overflow-hidden bg-pine-900">
      <div className="absolute inset-0 -z-10 zoom-img"><Img slot={slot} scene={scene} seed={seed} alt="" /></div>
      <div className={`absolute inset-0 -z-10 bg-gradient-to-t from-black/95 via-black/70 to-black/30 ${flip ? 'md:bg-gradient-to-l' : 'md:bg-gradient-to-r'} md:from-black/90 md:via-black/60 md:to-transparent`} />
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
