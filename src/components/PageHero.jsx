import Img from './Img';
import Breadcrumbs from './Breadcrumbs';

export default function PageHero({ title, lead, scene = 'hero', seed = 0, slot, crumbs = [], tall = false, children }) {
  return (
    <section className={`relative isolate overflow-hidden bg-pine-900 ${tall ? 'min-h-[420px] md:min-h-[500px]' : 'min-h-[300px] md:min-h-[360px]'}`}>
      <div className="absolute inset-0 -z-10 zoom-img"><Img slot={slot} scene={scene} seed={seed} alt="" /></div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-pine-950/95 via-pine-950/70 to-pine-950/30 md:bg-gradient-to-r md:from-pine-950/90 md:via-pine-950/65 md:to-pine-950/20" />
      <div className="container-x flex min-h-[inherit] flex-col justify-end py-10 md:py-14">
        <Breadcrumbs items={crumbs} light />
        <h1 className="reveal max-w-3xl text-3xl font-bold text-white md:text-5xl">{title}</h1>
        {lead && <p className="reveal mt-4 max-w-2xl text-base text-white/85 md:text-lg" style={{ animationDelay: '.1s' }}>{lead}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
