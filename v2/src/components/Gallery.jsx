import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY } from '../data/photos';
import { photoUrl } from './Img';

/** Uniform 4:3 gallery of the real BADER photographs (shown at their natural proportions, never stretched). */
export default function Gallery({ count = GALLERY.length }) {
  const { t } = useTranslation();
  const labels = t('gallery.photos');
  const [open, setOpen] = useState(null);
  const closeRef = useRef(null);
  const trigger = useRef(null);
  const n = Math.min(count, GALLERY.length);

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
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {GALLERY.slice(0, n).map((p, i) => (
          <li key={p.src}>
            <button type="button" onClick={(e) => { trigger.current = e.currentTarget; setOpen(i); }} className="group relative block aspect-[4/3] w-full overflow-hidden rounded-lg zoom-img bg-sand-100" aria-label={labels[i]}>
              <img src={photoUrl(p)} width={p.w} height={p.h} alt={labels[i]} loading="lazy" decoding="async" style={{ objectPosition: p.pos }} className={`h-full w-full ${p.w / p.h < 1.15 || p.w / p.h > 1.5 ? 'object-contain' : 'object-cover'}`} />
              <span className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/35" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent p-3 text-start text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {labels[i]}<Maximize2 className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={labels[open]} className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4" onClick={() => setOpen(null)}>
          <button ref={closeRef} type="button" className="absolute end-4 top-4 grid h-11 w-11 place-items-center rounded-sm bg-white/10 text-white hover:bg-white/20" onClick={() => setOpen(null)} aria-label={t('gallery.close')}><X className="h-6 w-6" /></button>
          <button type="button" className="absolute start-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-sm bg-white/10 text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + n) % n); }} aria-label={t('common.previous')}><ChevronLeft className="h-6 w-6" /></button>
          <button type="button" className="absolute end-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-sm bg-white/10 text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % n); }} aria-label={t('common.nextItem')}><ChevronRight className="h-6 w-6" /></button>
          <figure className="flex max-h-full w-full max-w-4xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img src={photoUrl(GALLERY[open])} alt={labels[open]} className="max-h-[78vh] w-auto max-w-full rounded-lg object-contain" />
            <figcaption className="mt-3 text-center text-white">{labels[open]}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
