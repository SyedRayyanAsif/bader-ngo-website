export default function SectionHeading({ eyebrow, title, text, center = false, light = false }) {
  return (
    <div className={`mb-10 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className={`eyebrow mb-3 ${light ? '!text-crimson-300' : ''}`}>{eyebrow}</p>}
      <h2 className={`text-3xl font-semibold md:text-5xl ${light ? 'text-white' : 'text-pine-900'}`}>{title}</h2>
      {text && <p className={`mt-5 text-base md:text-lg ${light ? 'text-white/80' : 'text-ink-soft'}`}>{text}</p>}
    </div>
  );
}
