import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

const TO = 'info@bader.org.tr';
const input = 'w-full rounded-lg border border-sand-200 bg-white px-4 py-3 focus:border-pine-600 focus:outline-none focus:ring-2 focus:ring-pine-600/30';
const empty = { type: '', person: '', phone: '', email: '', via: '', country: '', address: '', count: '', months: '', ending: '', amount: '', plan: '', note: '' };

/** Sponsor an orphan form. Same fields and order as the form on bader.org.tr. Sending opens the visitor's e-mail app. */
export default function SponsorForm({ className = '' }) {
  const { t } = useTranslation();
  const k = (x) => t(`sponsorForm.${x}`);
  const [f, setF] = useState(empty);
  const [err, setErr] = useState({});
  const [sent, setSent] = useState(false);
  const set = (id) => (e) => setF({ ...f, [id]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (!f.type) x.type = k('errChoose');
    if (f.person.trim().length < 2) x.person = k('errPerson');
    if (f.phone.replace(/\D/g, '').length < 10) x.phone = k('errPhone');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) x.email = k('errEmail');
    if (!f.via) x.via = k('errChoose');
    if (!(Number(f.count) >= 1)) x.count = k('errCount');
    setErr(x);
    if (Object.keys(x).length) return;
    const opt = (list, v) => (v === '' ? '' : list[Number(v)]);
    const body = [
      `${k('type')}: ${opt(t('sponsorForm.types'), f.type)}`,
      `${k('person')}: ${f.person}`,
      `${k('phone')}: +90 ${f.phone}`,
      `${k('email')}: ${f.email}`,
      `${k('via')}: ${opt(t('sponsorForm.vias'), f.via)}`,
      `${k('country')}: ${f.country}`,
      `${k('address')}: ${f.address}`,
      `${k('count')}: ${f.count}`,
      `${k('months')}: ${opt(t('sponsorForm.monthsList'), f.months)}`,
      `${k('ending')}: ${opt(t('sponsorForm.endings'), f.ending)}`,
      `${k('amount')}: ${f.amount}`,
      `${k('plan')}: ${opt(t('sponsorForm.plans'), f.plan)}`,
      `${k('note')}: ${f.note}`,
    ].join('\n');
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(`${k('mailSubject')}: ${f.person}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const E = ({ id }) => err[id] ? <p id={`sf-${id}-err`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm text-clay"><AlertTriangle className="h-4 w-4" aria-hidden="true" />{err[id]}</p> : null;
  const label = (id, text, req) => <label htmlFor={`sf-${id}`} className="mb-1.5 block text-sm font-semibold">{text}{req && ' *'}</label>;
  const text = (id, req, extra = {}) => (
    <div>
      {label(id, k(id), req)}
      <input id={`sf-${id}`} type={extra.type || 'text'} inputMode={extra.mode} min={extra.min} autoComplete={extra.ac} className={input} value={f[id]} onChange={set(id)}
        aria-invalid={!!err[id]} aria-describedby={err[id] ? `sf-${id}-err` : undefined} />
      <E id={id} />
    </div>
  );
  const radios = (id, list, req) => (
    <fieldset aria-describedby={err[id] ? `sf-${id}-err` : undefined}>
      <legend className="mb-1.5 text-sm font-semibold">{k(id)}{req && ' *'}</legend>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        {list.map((o, i) => (
          <label key={o} className="flex items-center gap-2">
            <input type="radio" name={`sf-${id}`} value={i} checked={f[id] === String(i)} onChange={set(id)} className="h-4 w-4 accent-pine-800" />
            <span>{o}</span>
          </label>
        ))}
      </div>
      <E id={id} />
    </fieldset>
  );

  return (
    <form onSubmit={submit} noValidate className={`rounded-2xl border border-sand-200 bg-white p-6 md:p-8 ${className}`}>
      <p className="mb-5 text-sm text-ink-soft">{k('required')}</p>
      {sent && <p role="status" className="mb-5 flex gap-2 rounded-lg bg-pine-50 p-4 text-pine-900"><CheckCircle2 className="h-5 w-5 shrink-0 text-pine-700" aria-hidden="true" /><span>{k('sent')} <a className="font-semibold underline" href={`mailto:${TO}`}>{TO}</a> {k('sentEnd')}</span></p>}
      <div className="space-y-5">
        {radios('type', t('sponsorForm.types'), true)}
        {text('person', true, { ac: 'name' })}
        <div>
          {label('phone', k('phone'), true)}
          <div className="flex">
            <span className="grid place-items-center rounded-s-lg border border-e-0 border-sand-200 bg-sand-100 px-4 text-ink-soft">+90</span>
            <input id="sf-phone" type="tel" autoComplete="tel-national" className={`${input} !rounded-s-none`} value={f.phone} onChange={set('phone')}
              aria-invalid={!!err.phone} aria-describedby={err.phone ? 'sf-phone-err' : undefined} />
          </div>
          <E id="phone" />
        </div>
        {text('email', true, { type: 'email', ac: 'email' })}
        {radios('via', t('sponsorForm.vias'), true)}
        {text('country', false, { ac: 'country-name' })}
        <div>
          {label('address', k('address'))}
          <textarea id="sf-address" rows={3} className={input} value={f.address} onChange={set('address')} autoComplete="street-address" />
        </div>
        {text('count', true, { type: 'number', mode: 'numeric', min: 1 })}
        <div>
          {label('months', k('months'))}
          <select id="sf-months" className={input} value={f.months} onChange={set('months')}>
            <option value="">{k('choose')}</option>
            {t('sponsorForm.monthsList').map((o, i) => <option key={o} value={i}>{o}</option>)}
          </select>
        </div>
        {radios('ending', t('sponsorForm.endings'))}
        {text('amount', false, { type: 'number', mode: 'decimal', min: 0 })}
        {radios('plan', t('sponsorForm.plans'))}
        <div>
          {label('note', k('note'))}
          <textarea id="sf-note" rows={4} className={input} value={f.note} onChange={set('note')} />
        </div>
      </div>
      <button type="submit" className="btn btn-red mt-6">{k('submit')}</button>
    </form>
  );
}
