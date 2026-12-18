import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, CheckCircle2, Check } from 'lucide-react';
import { usePageTitle } from '../lib/lp';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import VideoPlayer from '../components/VideoPlayer';
import { videoIndex } from '../data/videos';
import { IMG } from '../data/photos';
import { photoUrl } from '../components/Img';

const VOL_PHOTOS = [IMG.volunteerMeeting, IMG.volunteerStage, IMG.volunteerGroup];

const TO = 'info@bader.org.tr';
const AREA_KEYS = ['events', 'social', 'translation', 'field', 'tutoring', 'admin'];
const input = 'w-full rounded-lg border border-sand-200 bg-white px-4 py-3 focus:border-pine-600 focus:outline-none focus:ring-2 focus:ring-pine-600/30';
const empty = { name: '', email: '', phone: '', city: '', university: '', department: '', year: '', areas: [], availability: '', motivation: '', consent: false };

export function Volunteer() {
  const { t } = useTranslation();
  usePageTitle(t('volunteer.title'), t('volunteer.lead'));
  const [f, setF] = useState(empty);
  const [err, setErr] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const toggle = (k) => setF({ ...f, areas: f.areas.includes(k) ? f.areas.filter((a) => a !== k) : [...f.areas, k] });

  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (f.name.trim().length < 2) x.name = t('volunteer.errName');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) x.email = t('volunteer.errEmail');
    if (f.phone.replace(/\D/g, '').length < 10) x.phone = t('volunteer.errPhone');
    if (f.university.trim().length < 2) x.university = t('volunteer.errUni');
    if (!f.year) x.year = t('volunteer.errYear');
    if (!f.consent) x.consent = t('volunteer.errConsent');
    setErr(x);
    if (Object.keys(x).length) return;
    const v = (k) => t(`volunteer.${k}`);
    const body = [
      `${v('mailName')}: ${f.name}`, `${v('mailEmail')}: ${f.email}`, `${v('mailPhone')}: ${f.phone}`, `${v('mailCity')}: ${f.city}`,
      `${v('mailUni')}: ${f.university}`, `${v('mailDept')}: ${f.department}`, `${v('mailYear')}: ${t('volunteer.years')[Number(f.year)]}`,
      `${v('mailAreas')}: ${f.areas.map((a) => t(`volunteer.areas.${a}`)).join(', ')}`, `${v('mailAvail')}: ${f.availability}`, '', `${v('mailWhy')}:`, f.motivation,
    ].join('\n');
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(`${v('mailSubject')}: ${f.name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const E = ({ id }) => err[id] ? <p id={`v-${id}-err`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm text-clay"><AlertTriangle className="h-4 w-4" aria-hidden="true" />{err[id]}</p> : null;
  const field = (id, label, extra = {}) => (
    <div>
      <label htmlFor={`v-${id}`} className="mb-1.5 block text-sm font-semibold">{label}{extra.req && ' *'}</label>
      <input id={`v-${id}`} type={extra.type || 'text'} autoComplete={extra.ac} className={input} value={f[id]} onChange={set(id)} aria-invalid={!!err[id]} aria-describedby={err[id] ? `v-${id}-err` : undefined} />
      <E id={id} />
    </div>
  );

  return (
    <>
      <PageHero plain title={t('volunteer.title')} lead={t('volunteer.lead')} crumbs={[{ label: t('nav.volunteer') }]} />
      <section className="pt-10">
        <div className="container-x grid gap-4 sm:grid-cols-3">
          {VOL_PHOTOS.map((p, k) => (
            <img key={k} src={photoUrl(p)} width={p.w} height={p.h} alt={t('volunteer.photoAlts')[k]} loading={k === 0 ? 'eager' : 'lazy'} decoding="async"
              style={{ objectPosition: p.pos }} className="aspect-[4/3] w-full object-cover" />
          ))}
        </div>
      </section>
      <section className="py-16">
        <div className="container-x grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <SectionHeading title={t('volunteer.introTitle')} />
            <div className="mt-6 space-y-4 text-lg text-ink-soft">{t('volunteer.intro').map((p, i) => <p key={i}>{p}</p>)}</div>
            <h2 className="mb-3 mt-10 text-xl font-semibold text-pine-900">{t('volunteer.areasTitle')}</h2>
            <ul className="space-y-2">
              {AREA_KEYS.map((k) => <li key={k} className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-pine-700" aria-hidden="true" />{t(`volunteer.areas.${k}`)}</li>)}
            </ul>
            <h2 className="mb-3 mt-10 text-xl font-semibold text-pine-900">{t('videos.watchTitle')}</h2>
            <VideoPlayer index={videoIndex('orphanage')} headingLevel="h3" />
          </div>
          <form onSubmit={submit} noValidate className="rounded-2xl border border-sand-200 bg-white p-6 md:p-8 lg:col-span-3">
            <h2 className="text-2xl font-semibold text-pine-900">{t('volunteer.formTitle')}</h2>
            <p className="mb-5 mt-1 text-sm text-ink-soft">{t('volunteer.required')}</p>
            {sent && <p role="status" className="mb-5 flex gap-2 rounded-lg bg-pine-50 p-4 text-pine-900"><CheckCircle2 className="h-5 w-5 shrink-0 text-pine-700" aria-hidden="true" /><span>{t('volunteer.sent')} <a className="font-semibold underline" href={`mailto:${TO}`}>{TO}</a> {t('volunteer.sentEnd')}</span></p>}
            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {field('name', t('volunteer.name'), { req: true, ac: 'name' })}
                {field('email', t('volunteer.email'), { req: true, type: 'email', ac: 'email' })}
                {field('phone', t('volunteer.phone'), { req: true, type: 'tel', ac: 'tel' })}
                {field('city', t('volunteer.city'), { ac: 'address-level2' })}
                {field('university', t('volunteer.university'), { req: true })}
                {field('department', t('volunteer.department'))}
              </div>
              <div>
                <label htmlFor="v-year" className="mb-1.5 block text-sm font-semibold">{t('volunteer.year')} *</label>
                <select id="v-year" className={input} value={f.year} onChange={set('year')} aria-invalid={!!err.year} aria-describedby={err.year ? 'v-year-err' : undefined}>
                  <option value="">{t('volunteer.choose')}</option>
                  {t('volunteer.years').map((y, i) => <option key={y} value={i}>{y}</option>)}
                </select>
                <E id="year" />
              </div>
              <fieldset>
                <legend className="mb-2 text-sm font-semibold">{t('volunteer.areasLabel')}</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {AREA_KEYS.map((k) => (
                    <label key={k} className="flex items-center gap-3 border border-sand-200 px-3 py-2.5">
                      <input type="checkbox" checked={f.areas.includes(k)} onChange={() => toggle(k)} className="h-4 w-4 accent-pine-800" />
                      <span className="text-sm">{t(`volunteer.areas.${k}`)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div><label htmlFor="v-avail" className="mb-1.5 block text-sm font-semibold">{t('volunteer.availability')}</label><input id="v-avail" className={input} value={f.availability} onChange={set('availability')} /></div>
              <div><label htmlFor="v-why" className="mb-1.5 block text-sm font-semibold">{t('volunteer.motivation')}</label><textarea id="v-why" rows={5} className={input} value={f.motivation} onChange={set('motivation')} /></div>
              <div>
                <label className="flex items-start gap-3 text-sm"><input type="checkbox" checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} className="mt-1 h-4 w-4 accent-pine-800" aria-invalid={!!err.consent} aria-describedby={err.consent ? 'v-consent-err' : undefined} />{t('volunteer.consent')} *</label>
                <E id="consent" />
              </div>
              <button type="submit" className="btn btn-red">{t('volunteer.submit')}</button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
