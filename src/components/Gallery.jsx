import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import Img from './Img';

const SCENES = ['water', 'mosque', 'children', 'quran', 'qurban', 'ramadan', 'food', 'tents', 'school', 'health', 'globe', 'heart'];
const SPANS = ['md:row-span-2', '', '', 'md:col-span-2', '', 'md:row-span-2', '', '', 'md:col-span-2', '', '', ''];

export default function Gallery({ count = 12, masonry = true }) {
  const { t } = useTranslation();
  const labels = t('gallery.items');
  const [open, setOpen] = useState(null);
  const closeRef = useRef(null);
  const trigger = useRef(null);
  const n = Math.min(count, SCENES.length);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((o) => (o + 1) % n);
      if (e.key === 'ArrowLeft') setOpen((o) => (o - 1 + n) % n);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; trigger.current?.focus(); };
  }, [open, n]);

  return (
    <>
      <ul className={`grid grid-cols-2 gap-3 md:grid-cols-4 ${masonry ? 'md:auto-rows-[190px]' : ''}`}>
        {SCENES.slice(0, n).map((s, i) => (
          <li key={i} className={`${masonry ? SPANS[i] : ''} ${masonry ? 'aspect-square md:aspect-auto' : 'aspect-[4/3]'}`}>
            <button type="button" onClick={(e) => { trigger.current = e.currentTarget; setOpen(i); }} className="group relative block h-full w-full overflow-hidden rounded-lg zoom-img" aria-label={labels[i]}>
              <Img slot={`gallery-${i + 1}`} scene={s} seed={i + 1} alt={labels[i]} />
              <span className="absolute inset-0 bg-pine-950/0 transition-colors group-hover:bg-pine-950/35" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-pine-950/80 to-transparent p-3 text-start text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {labels[i]}<Maximize2 className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={labels[open]} className="fixed inset-0 z-[60] flex items-center justify-center bg-pine-950/95 p-4" onClick={() => setOpen(null)}>
          <button ref={closeRef} type="button" className="absolute end-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={() => setOpen(null)} aria-label={t('gallery.close')}><X className="h-6 w-6" /></button>
          <button type="button" className="absolute start-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + n) % n); }} aria-label={t('common.previous')}><ChevronLeft className="h-6 w-6 rtl:rotate-180" /></button>
          <button type="button" className="absolute end-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % n); }} aria-label={t('common.nextItem')}><ChevronRight className="h-6 w-6 rtl:rotate-180" /></button>
          <figure className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="aspect-[16/10] overflow-hidden rounded-lg"><Img slot={`gallery-${open + 1}`} scene={SCENES[open]} seed={open + 1} alt={labels[open]} /></div>
            <figcaption className="mt-3 text-center text-white">{labels[open]}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
