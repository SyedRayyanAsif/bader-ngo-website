import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Heart } from 'lucide-react';
import { PHOTOS } from '../data/photos';
import { photoUrl } from './Img';
import { useLp } from '../lib/lp';

/** Homepage hero: one photograph on the left, headline, text and buttons on the right. */
export default function HeroSlideshow() {
  const { t } = useTranslation();
  const lp = useLp();
  const p = PHOTOS.hero;
  return (
    <section className="pb-16 pt-6 md:pt-10" data-testid="hero">
      <div className="container-x grid items-end gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <div className="relative aspect-[5/4] overflow-hidden bg-sand-100">
            <img src={photoUrl(p)} alt={t('home.heroAlt')} width={p.w} height={p.h} loading="eager" fetchPriority="high" decoding="async"
              style={{ objectPosition: p.pos }} className="h-full w-full object-cover" />
          </div>
        </div>
        <div className="pb-10 lg:col-span-5">
          <p className="eyebrow reveal mb-5">{t('home.heroEyebrow')}</p>
          <h1 className="reveal text-4xl font-semibold text-pine-900 md:text-[3.5rem]" style={{ animationDelay: '.08s' }}>{t('home.heroTitle')}</h1>
          <p className="reveal mt-6 max-w-lg text-lg text-ink-soft" style={{ animationDelay: '.16s' }}>{t('home.heroText')}</p>
          <div className="reveal mt-8 flex flex-wrap gap-3" style={{ animationDelay: '.24s' }}>
            <Link to={lp('/donate')} className="btn btn-donate"><Heart className="h-5 w-5" aria-hidden="true" />{t('common.donateNow')}</Link>
            <Link to={lp('/activities')} className="btn btn-outline !px-7 !py-4 text-lg">{t('home.heroSecondary')}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
