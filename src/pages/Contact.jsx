import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation, Copy, Check, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { usePageTitle, useLang } from '../lib/lp';
import PageHero from '../components/PageHero';
import { ORG_NAME, ADDRESS, PHONE, WHATSAPP, EMAILS, MAP_EMBED, MAP_DIRECTIONS, MAP_OPEN } from '../data/contact';

const input = 'w-full rounded-lg border border-sand-200 bg-white px-4 py-3 focus:border-pine-600 focus:outline-none focus:ring-2 focus:ring-pine-600/30';

export function Contact() {
  const { t } = useTranslation();
  const lang = useLang();
  usePageTitle(t('contact.title'), t('contact.lead'));
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' });
  const [err, setErr] = useState({});
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (f.name.trim().length < 2) x.name = t('contact.errName');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) x.email = t('contact.errEmail');
    if (f.message.trim().length < 5) x.message = t('contact.errMessage');
    setErr(x);
    if (!Object.keys(x).length) { setSent(true); setF({ name: '', email: '', subject: '', message: '' }); }
  };
  const E = ({ id }) => err[id] ? <p id={`c-${id}-err`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm text-clay"><AlertTriangle className="h-4 w-4" aria-hidden="true" />{err[id]}</p> : null;
  const rows = [
    [MapPin, t('contact.address'), <><span className="block" lang="tr">{ORG_NAME}</span><address className="not-italic" lang="tr">{ADDRESS}</address></>],
    [Phone, t('contact.phone'), <a key="p" className="hover:underline" href={PHONE.href}>{PHONE.label}</a>],
    [MessageCircle, 'WhatsApp', <a key="w" className="hover:underline" href={WHATSAPP.href} target="_blank" rel="noopener noreferrer">{WHATSAPP.label}</a>],
    [Mail, t('contact.emails'), <span key="m" className="flex flex-col">{EMAILS.map((e) => <a key={e} className="break-all hover:underline" href={`mailto:${e}`}>{e}</a>)}</span>],
    [Clock, t('contact.hours'), t('contact.hoursValue')],
  ];
  return (
    <>
      <PageHero title={t('contact.title')} lead={t('contact.lead')} scene="hands" seed={9} slot="contact-hero" crumbs={[{ label: t('contact.title') }]} />
      <section className="py-16">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <ul className="space-y-5">
              {rows.map(([I, k, v], i) => (
                <li key={i} className="flex gap-4 rounded-xl border border-sand-200 bg-white p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-pine-800 text-crimson-300"><I className="h-5 w-5" aria-hidden="true" /></span>
                  <div><p className="text-sm font-semibold uppercase tracking-wider text-crimson-700">{k}</p><p className="mt-0.5 font-medium text-pine-900">{v}</p></div>
                </li>
              ))}
            </ul>
          </div>
          <form onSubmit={submit} noValidate className="rounded-2xl border border-sand-200 bg-white p-6 md:p-8">
            <h2 className="mb-5 text-2xl font-semibold text-pine-900">{t('contact.formTitle')}</h2>
            {sent && <p role="status" className="mb-5 flex gap-2 rounded-lg bg-pine-50 p-4 text-pine-900"><CheckCircle2 className="h-5 w-5 shrink-0 text-pine-700" aria-hidden="true" />{t('contact.success')}</p>}
            <div className="space-y-5">
              <div><label htmlFor="c-name" className="mb-1.5 block text-sm font-semibold">{t('contact.name')}</label><input id="c-name" className={input} value={f.name} aria-invalid={!!err.name} aria-describedby={err.name ? 'c-name-err' : undefined} onChange={(e) => setF({ ...f, name: e.target.value })} /><E id="name" /></div>
              <div><label htmlFor="c-email" className="mb-1.5 block text-sm font-semibold">{t('contact.email')}</label><input id="c-email" type="email" className={input} value={f.email} aria-invalid={!!err.email} aria-describedby={err.email ? 'c-email-err' : undefined} onChange={(e) => setF({ ...f, email: e.target.value })} /><E id="email" /></div>
              <div><label htmlFor="c-subject" className="mb-1.5 block text-sm font-semibold">{t('contact.subject')}</label><input id="c-subject" className={input} value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })} /></div>
              <div><label htmlFor="c-message" className="mb-1.5 block text-sm font-semibold">{t('contact.message')}</label><textarea id="c-message" rows={5} className={input} value={f.message} aria-invalid={!!err.message} aria-describedby={err.message ? 'c-message-err' : undefined} onChange={(e) => setF({ ...f, message: e.target.value })} /><E id="message" /></div>
              <button type="submit" className="btn btn-red">{t('contact.submit')}</button>
            </div>
          </form>
        </div>
      </section>
      <section className="bg-white pb-16 pt-14" aria-labelledby="map-h">
        <div className="container-x">
          <h2 id="map-h" className="text-2xl font-semibold text-pine-900 md:text-3xl">{t('contact.mapTitle')}</h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_2fr]">
            <div className="rounded-xl border border-sand-200 bg-sand-50 p-6">
              <p className="font-semibold text-pine-900" lang="tr">{ORG_NAME}</p>
              <address className="mt-2 not-italic text-ink-soft" lang="tr">{ADDRESS}</address>
              <div className="mt-5 flex flex-col gap-3">
                <a href={MAP_DIRECTIONS} target="_blank" rel="noopener noreferrer" className="btn btn-red justify-center"><Navigation className="h-4 w-4" aria-hidden="true" />{t('contact.directions')}</a>
                <a href={MAP_OPEN} target="_blank" rel="noopener noreferrer" className="btn btn-outline justify-center">{t('contact.openMap')}</a>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-sand-200 bg-sand-100">
              <iframe title={t('contact.mapTitle')} loading="lazy" className="h-80 w-full md:h-[440px]" allowFullScreen referrerPolicy="no-referrer-when-downgrade" src={MAP_EMBED(lang)} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const IBANS = [
  { bank: 'Ziraat Katılım', logo: 'images/banks/ziraat-katilim.png', holder: 'BİRLİKTE ADİL YAŞAM VE DAYANIŞMA DERNEĞİ', iban: 'TR21 0020 9000 0155 9167 0000 01', orphan: false },
  { bank: 'Albaraka Türk Katılım Bankası', logo: 'images/banks/albaraka-turk.png', holder: 'BİRLİKTE ADİL YAŞAM VE DAYANIŞMA DERNEĞİ', iban: 'TR08 0020 3000 0981 1804 0000 01', orphan: true },
];

function BankName({ src, name }) {
  const [ok, setOk] = useState(true);
  return (
    <div className="flex items-center gap-4">
      {ok && <img src={`${import.meta.env.BASE_URL}${src}`} alt="" onError={() => setOk(false)} className="h-10 w-auto max-w-[220px] object-contain" />}
      <h2 className={ok ? 'sr-only' : 'text-xl font-semibold text-pine-900'}>{name}</h2>
    </div>
  );
}

export function Bank() {
  const { t } = useTranslation();
  usePageTitle(t('nav.bank'), t('bank.lead'));
  const [copied, setCopied] = useState(null);
  const copy = async (iban, i) => {
    try { await navigator.clipboard.writeText(iban.replace(/\s/g, '')); setCopied(i); setTimeout(() => setCopied(null), 2000); } catch { /* clipboard blocked */ }
  };
  return (
    <>
      <PageHero plain title={t('bank.title')} lead={t('bank.lead')} scene="coins" seed={1} slot="bank-hero" crumbs={[{ label: t('bank.title') }]} />
      <section className="py-16">
        <div className="container-x max-w-4xl">
          <div className="grid gap-6">
            {IBANS.map((a, i) => (
              <article key={i} className="rounded-2xl border border-sand-200 bg-white p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <BankName src={a.logo} name={a.bank} />
                  {a.orphan && <span className="rounded-sm bg-crimson-500/20 px-3 py-1 text-sm font-semibold text-crimson-700">{t('bank.onlyOrphans')}</span>}
                </div>
                <dl className="mt-5 space-y-4">
                  <div><dt className="text-sm text-ink-soft">{t('bank.holder')}</dt><dd lang="tr" className="font-semibold">{a.holder}</dd></div>
                  <div>
                    <dt className="text-sm text-ink-soft">{t('bank.iban')}</dt>
                    <dd className="mt-1 flex flex-wrap items-center gap-3"><code dir="ltr" className="rounded bg-sand-100 px-3 py-2 font-mono text-base md:text-lg">{a.iban}</code>
                      <button type="button" onClick={() => copy(a.iban, i)} className="btn btn-outline !py-2 text-sm">{copied === i ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}{copied === i ? t('common.copied') : t('common.copy')}</button>
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <p className="mt-6 rounded-lg bg-crimson-500/15 p-4 text-sm">{t('bank.note')}</p>
        </div>
      </section>
    </>
  );
}
