import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { PHOTOS } from '../data/photos';
import { photoUrl } from './Img';
import { useLp } from '../lib/lp';

const SLOTS = ['hero', 'hero-2', 'hero-3', 'hero-4'];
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
  const ctl = 'grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2';

  return (
    <section
      aria-roledescription="carousel" aria-label={t('home.slideshow')} data-testid="hero-slideshow"
      className="relative isolate overflow-hidden bg-pine-950" onKeyDown={onKey}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
    >
      {/* Photo layers: full-bleed cover (blurred behind the framed photo on large screens) */}
      {SLOTS.map((s, k) => (
        <div key={s} className={`absolute inset-0 -z-10 transition-opacity duration-1000 motion-reduce:transition-none ${k === i ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true">
          <img src={photoUrl(PHOTOS[s])} alt="" width={PHOTOS[s].w} height={PHOTOS[s].h} loading={k === 0 ? 'eager' : 'lazy'} fetchPriority={k === 0 ? 'high' : 'auto'} decoding="async"
            style={{ objectPosition: PHOTOS[s].pos }} className="h-full w-full scale-100 object-cover lg:scale-110 lg:blur-2xl" />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-pine-950/95 via-pine-950/75 to-pine-950/45 lg:bg-gradient-to-r lg:from-pine-950/90 lg:via-pine-950/70 lg:to-pine-950/45" />

      <div className="container-x grid min-h-[520px] items-center gap-10 pb-6 pt-14 md:min-h-[600px] lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <p className="eyebrow reveal mb-4 !text-crimson-300">{t('home.heroEyebrow')}</p>
          <h1 className="reveal max-w-3xl text-4xl font-bold text-white md:text-6xl" style={{ animationDelay: '.08s' }}>{t('home.heroTitle')}</h1>
          <p className="reveal mt-6 max-w-2xl text-lg text-white/85" style={{ animationDelay: '.16s' }}>{t('home.heroText')}</p>
          <div className="reveal mt-8 flex flex-wrap gap-3" style={{ animationDelay: '.24s' }}>
            <Link to={lp('/donate')} className="btn btn-red !px-7 !py-3.5 text-lg">{t('common.donateNow')}</Link>
            <Link to={lp('/activities')} className="btn btn-ghost !px-7 !py-3.5 text-lg">{t('home.heroSecondary')}</Link>
          </div>
        </div>

        {/* Framed, uncropped photo (large screens) */}
        <div className="relative hidden h-[460px] lg:block" aria-live={paused ? 'polite' : 'off'}>
          {SLOTS.map((s, k) => (
            <figure key={s} role="group" aria-roledescription="slide" aria-label={`${k + 1} / ${n}`} aria-hidden={k !== i}
              className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-1000 motion-reduce:transition-none ${k === i ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
              <img src={photoUrl(PHOTOS[s])} width={PHOTOS[s].w} height={PHOTOS[s].h} alt={slides[k].title} loading={k === 0 ? 'eager' : 'lazy'} decoding="async"
                className="max-h-[400px] w-auto max-w-full rounded-xl object-contain shadow-2xl ring-1 ring-white/30" />
              <figcaption className="mt-3 text-center text-sm font-medium text-white/90">{slides[k].title}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="container-x flex flex-wrap items-center justify-between gap-3 pb-6 pt-2">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t('home.slideshow')}>
          {slides.map((s, k) => (
            <button key={k} type="button" onClick={() => go(k)} aria-current={k === i} aria-label={`${k + 1}: ${s.kicker}`}
              className={`rounded-full border px-4 py-2 text-sm font-medium backdrop-blur transition-colors ${k === i ? 'border-crimson-500 bg-crimson-500 text-white' : 'border-white/40 bg-white/10 text-white hover:bg-white/20'}`}>
              <span className="hidden sm:inline">{s.kicker}</span><span className="sm:hidden">{k + 1}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className={ctl} onClick={() => go(i - 1)} aria-label={t('common.previous')}><ChevronLeft className="h-5 w-5" /></button>
          <button type="button" className={ctl} onClick={() => setPaused((p) => !p)} aria-label={paused ? t('home.slidePlay') : t('home.slidePause')} aria-pressed={paused}>{paused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}</button>
          <button type="button" className={ctl} onClick={() => go(i + 1)} aria-label={t('common.nextItem')}><ChevronRight className="h-5 w-5" /></button>
        </div>
      </div>
    </section>
  );
}
