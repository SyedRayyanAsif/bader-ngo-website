import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, Heart, Pause, Play } from 'lucide-react';
import { PHOTOS } from '../data/photos';
import { photoUrl } from './Img';
import { useLp } from '../lib/lp';

const SLOTS = ['hero', 'hero-2', 'hero-3', 'hero-4'];
const ALTS = (slides) => slides.map((x) => x.title);
const DELAY = 6000;

/** Full-width homepage slideshow: auto-advancing, infinite loop, cross-fade, arrows, indicators, swipe, pause. */
export default function HeroSlideshow() {
  const { t } = useTranslation();
  const lp = useLp();
  const slides = t('home.heroSlides');
  const n = SLOTS.length;
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(reduced);
  const [hover, setHover] = useState(false);
  const touch = useRef(null);
  const go = useCallback((k) => setI(((k % n) + n) % n), [n]);

  useEffect(() => {
    if (paused || hover) return undefined;
    const id = setInterval(() => setI((v) => (v + 1) % n), DELAY);
    return () => clearInterval(id);
  }, [paused, hover, n]);

  const onKey = (e) => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); };
  const onTouchStart = (e) => { touch.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touch.current == null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    touch.current = null;
    if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
  };

  const ctl = 'grid h-11 w-11 place-items-center border border-pine-900/30 bg-white/80 text-pine-900 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2';
  return (
    <section
      aria-roledescription="carousel" aria-label={t('home.slideshow')} data-testid="hero-slideshow"
      className="pb-16 pt-6 md:pt-10" onKeyDown={onKey}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
    >
      <div className="container-x grid items-end gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <div className="relative aspect-[5/4] overflow-hidden bg-sand-100">
            {SLOTS.map((s, k) => (
              <div key={s} className={`absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none ${k === i ? 'opacity-100' : 'opacity-0'}`} aria-hidden={k !== i}>
                <img src={photoUrl(PHOTOS[s])} alt="" width={PHOTOS[s].w} height={PHOTOS[s].h} loading={k === 0 ? 'eager' : 'lazy'} fetchPriority={k === 0 ? 'high' : 'auto'} decoding="async"
                  style={{ objectPosition: PHOTOS[s].pos }} className="h-full w-full object-cover" />
              </div>
            ))}
            <p className="sr-only" aria-live={paused ? 'polite' : 'off'}>{slides[i].title}</p>
            <div className="absolute bottom-4 end-4 flex items-center gap-2">
              <button type="button" className={ctl} onClick={() => go(i - 1)} aria-label={t('common.previous')}><ChevronLeft className="h-5 w-5" /></button>
              <button type="button" className={ctl} onClick={() => setPaused((p) => !p)} aria-label={paused ? t('home.slidePlay') : t('home.slidePause')} aria-pressed={paused}>{paused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}</button>
              <button type="button" className={ctl} onClick={() => go(i + 1)} aria-label={t('common.nextItem')}><ChevronRight className="h-5 w-5" /></button>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1" role="group" aria-label={t('home.slideshow')}>
            {slides.map((s, k) => (
              <button key={k} type="button" onClick={() => go(k)} aria-current={k === i} aria-label={`${k + 1}: ${s.kicker}`}
                className={`border-t-2 py-2 text-sm font-medium transition-colors ${k === i ? 'border-crimson-500 text-pine-900' : 'border-transparent text-ink-soft hover:text-pine-900'}`}>
                <span className="hidden sm:inline">{s.kicker}</span><span className="sm:hidden">{k + 1}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="pb-10 lg:col-span-5">
          <p className="eyebrow reveal mb-5">{t('home.heroEyebrow')}</p>
          <h1 className="reveal text-4xl font-semibold text-pine-900 md:text-[3.5rem]" style={{ animationDelay: ".08s" }}>{t("home.heroTitle")}</h1>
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
