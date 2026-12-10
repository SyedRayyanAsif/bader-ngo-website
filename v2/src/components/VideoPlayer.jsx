import { useTranslation } from 'react-i18next';
import { VIDEOS } from '../data/videos';

/** Native HTML5 player. Nothing downloads until the visitor presses play (preload none, poster image shown). */
export default function VideoPlayer({ index, showText = true, headingLevel = 'h2' }) {
  const { t } = useTranslation();
  const v = VIDEOS[index];
  const item = t('videos.items')[index];
  const base = import.meta.env.BASE_URL;
  const H = headingLevel;
  return (
    <figure className="overflow-hidden border border-sand-200 bg-white">
      <video controls playsInline preload="none" poster={`${base}${v.poster}`} aria-label={item.title} className="aspect-video w-full bg-black">
        <source src={`${base}${v.src}`} type="video/mp4" />
        {t('videos.unsupported')}
      </video>
      {showText && (
        <figcaption className="p-5">
          <H className="text-lg font-semibold text-pine-900">{item.title}</H>
          <p className="mt-1 text-sm text-ink-soft">{item.text}</p>
        </figcaption>
      )}
    </figure>
  );
}
