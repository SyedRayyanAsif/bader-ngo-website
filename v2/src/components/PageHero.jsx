import Img, { photoUrl } from './Img';
import { PHOTOS } from '../data/photos';
import Breadcrumbs from './Breadcrumbs';

/** Inner page header: title and lead on the left, photograph on the right. */
export default function PageHero({ title, lead, scene = 'hero', seed = 0, slot, crumbs = [], plain = false, center = false, children }) {
  return (
    <section className="border-b border-sand-200">
      <div className={`container-x grid items-center gap-8 py-10 md:py-14 ${plain ? '' : 'lg:grid-cols-12 lg:gap-14'}`}>
        <div className={plain ? (center ? 'mx-auto max-w-3xl text-center [&_ol]:justify-center' : 'max-w-3xl') : 'lg:col-span-5'}>
          <Breadcrumbs items={crumbs} />
          <h1 className="reveal text-4xl font-semibold text-pine-900 md:text-6xl">{title}</h1>
          {lead && <p className={`reveal mt-5 max-w-xl text-lg text-ink-soft ${center ? 'mx-auto' : ''}`} style={{ animationDelay: '.1s' }}>{lead}</p>}
          {children && <div className="mt-6">{children}</div>}
        </div>
        {plain ? null : PHOTOS[slot]
          ? <div className="lg:col-span-7"><img src={photoUrl(PHOTOS[slot])} width={PHOTOS[slot].w} height={PHOTOS[slot].h} alt="" decoding="async" className="max-h-[540px] w-full object-cover" style={{ objectPosition: PHOTOS[slot].pos }} /></div>
          : <div className="aspect-[5/4] overflow-hidden bg-sand-100 lg:col-span-7"><Img slot={slot} scene={scene} seed={seed} alt="" eager /></div>}
      </div>
    </section>
  );
}
