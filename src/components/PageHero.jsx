import Img, { photoUrl } from './Img';
import { PHOTOS } from '../data/photos';
import Breadcrumbs from './Breadcrumbs';

export default function PageHero({ title, lead, scene = 'hero', seed = 0, slot, crumbs = [], tall = false, children }) {
  const photo = slot ? PHOTOS[slot] : null;
  return (
    <section className={`relative isolate overflow-hidden bg-pine-900 ${tall ? 'min-h-[420px] md:min-h-[500px]' : 'min-h-[300px] md:min-h-[360px]'}`}>
      <div className="absolute inset-0 -z-10 zoom-img"><Img slot={slot} scene={scene} seed={seed} alt="" eager className={photo ? 'md:scale-110 md:blur-2xl' : ''} /></div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-pine-950/95 via-pine-950/70 to-pine-950/30 md:bg-gradient-to-r md:from-pine-950/90 md:via-pine-950/65 md:to-pine-950/20" />
      <div className={`container-x min-h-[inherit] py-10 md:py-14 ${photo ? 'md:grid md:grid-cols-[1.2fr_.8fr] md:items-center md:gap-10' : 'flex flex-col justify-end'}`}>
        <div className={photo ? 'flex h-full flex-col justify-end' : ''}>
          <Breadcrumbs items={crumbs} light />
          <h1 className="reveal max-w-3xl text-3xl font-semibold text-white md:text-5xl">{title}</h1>
          {lead && <p className="reveal mt-4 max-w-2xl text-base text-white/85 md:text-lg" style={{ animationDelay: '.1s' }}>{lead}</p>}
          {children && <div className="mt-6">{children}</div>}
        </div>
        {photo && (
          <div className="hidden justify-end md:flex">
            <img src={photoUrl(photo)} width={photo.w} height={photo.h} alt="" decoding="async" className="max-h-[380px] w-auto max-w-full rounded-xl object-contain shadow-2xl ring-1 ring-white/30" />
          </div>
        )}
      </div>
    </section>
  );
}
