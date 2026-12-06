import { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, ArrowLeft, ArrowRight, Check, CheckCircle2, CreditCard, Landmark, Lock, Printer, Smartphone, Wallet } from 'lucide-react';
import { CATEGORIES, byKey } from '../data/categories';
import { fmtNum, money, useLang, useLp } from '../lib/lp';
import { Link } from 'react-router-dom';
import CatIcon from './CatIcon';

const METHODS = [
  { id: 'card', icon: CreditCard },
  { id: 'visa', icon: CreditCard },
  { id: 'mastercard', icon: CreditCard },
  { id: 'transfer', icon: Landmark },
  { id: 'mobile', icon: Smartphone },
  { id: 'wallet', icon: Wallet },
];
const CARD_METHODS = ['card', 'visa', 'mastercard'];

// Public dummy test values only. Nothing typed here is stored or sent anywhere.
const TEST = { number: '4242 4242 4242 4242', name: 'TEST DONOR', expiry: '12/30', cvc: '123' };

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-pine-900">{label}</label>
      {children}
      {error && <p id={`${id}-err`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm text-clay"><AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />{error}</p>}
    </div>
  );
}
const input = 'w-full rounded-lg border border-sand-200 bg-white px-4 py-3 text-ink placeholder:text-ink-soft/60 focus:border-pine-600 focus:outline-none focus:ring-2 focus:ring-pine-600/30';

export default function DonationWizard({ initialKey = 'general', lockCategory = false }) {
  const { t } = useTranslation();
  const lang = useLang();
  const lp = useLp();
  const root = useRef(null);
  const [step, setStep] = useState(0);
  const [catKey, setCatKey] = useState(initialKey);
  const cat = byKey(catKey) || CATEGORIES[0];
  const [amount, setAmount] = useState(cat.amounts[1]);
  const [custom, setCustom] = useState('');
  const [freq, setFreq] = useState('once');
  const [donor, setDonor] = useState({ name: '', email: '', phone: '', note: '' });
  const [method, setMethod] = useState('card');
  const [card, setCard] = useState(TEST);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);

  const steps = t('wizard.steps');
  const finalAmount = custom !== '' ? Number(custom) : amount;

  const pickCat = (k) => {
    const c = byKey(k);
    setCatKey(k);
    setAmount(c.amounts[1]);
    setCustom('');
    if (!c.recurring) setFreq('once');
  };

  const validate = (s) => {
    const e = {};
    if (s === 0) {
      if (!Number.isFinite(finalAmount) || finalAmount < 10) e.amount = t('wizard.errors.amount');
    }
    if (s === 1) {
      if (donor.name.trim().length < 2) e.name = t('wizard.errors.name');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(donor.email.trim())) e.email = t('wizard.errors.email');
      if (donor.phone.replace(/\D/g, '').length < 10) e.phone = t('wizard.errors.phone');
    }
    if (s === 2) {
      if (!method) e.method = t('wizard.errors.method');
      if (CARD_METHODS.includes(method)) {
        if (card.number.replace(/\D/g, '').length !== 16) e.number = t('wizard.errors.card');
        if (card.name.trim().length < 2) e.cname = t('wizard.errors.cardName');
        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry)) e.expiry = t('wizard.errors.expiry');
        if (!/^\d{3}$/.test(card.cvc)) e.cvc = t('wizard.errors.cvc');
      }
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const scrollTop = () => root.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const next = () => { if (validate(step)) { setStep(step + 1); scrollTop(); } };
  const back = () => { setErrors({}); setStep(step - 1); scrollTop(); };
  const pay = () => {
    if (!validate(2)) return;
    const ref = `DEMO-${Date.now().toString(36).toUpperCase().slice(-6)}-${Math.floor(1000 + Math.random() * 9000)}`;
    setDone({ ref, date: new Date(), amount: finalAmount, catKey, method, freq, name: donor.name.trim() });
    setStep(3);
    scrollTop();
  };
  const reset = () => { setStep(0); setDone(null); setDonor({ name: '', email: '', phone: '', note: '' }); setCard(TEST); setCustom(''); setErrors({}); setMethod('card'); };

  const dateStr = useMemo(() => (done ? new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'tr-TR', { dateStyle: 'long' }).format(done.date) : ''), [done, lang]);
  const cardDigits = card.number.replace(/\D/g, '').padEnd(16, '•').replace(/(.{4})/g, '$1 ').trim();

  return (
    <div ref={root} className="scroll-mt-28 overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-xl shadow-pine-950/5">
      <div role="note" className="flex items-start gap-2 bg-clay px-5 py-2.5 text-sm font-semibold text-white">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{t('wizard.demoBanner')}
      </div>

      <ol className="grid grid-cols-4 border-b border-sand-200 bg-sand-50" aria-label="Steps">
        {steps.map((s, i) => (
          <li key={i} aria-current={i === step ? 'step' : undefined} className={`flex flex-col items-center gap-1 px-1 py-3 text-center text-xs font-semibold md:flex-row md:justify-center md:gap-2 md:text-sm ${i === step ? 'text-pine-800' : i < step ? 'text-pine-600' : 'text-ink-soft/70'}`}>
            <span className={`grid h-7 w-7 place-items-center rounded-sm text-xs ${i === step ? 'bg-pine-800 text-white' : i < step ? 'bg-pine-100 text-pine-800' : 'bg-sand-200 text-ink-soft'}`}>
              {i < step ? <Check className="h-4 w-4" aria-hidden="true" /> : fmtNum(i + 1, lang)}
            </span>
            {s}
          </li>
        ))}
      </ol>

      <div className="p-5 md:p-8">
        {step === 0 && (
          <div className="space-y-7">
            {!lockCategory && (
              <fieldset>
                <legend className="mb-3 text-sm font-semibold text-pine-900">{t('wizard.category')}</legend>
                <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
                  {CATEGORIES.map((c) => (
                    <button key={c.key} type="button" aria-pressed={c.key === catKey} onClick={() => pickCat(c.key)} className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-start text-sm font-medium transition-colors ${c.key === catKey ? 'border-pine-800 bg-pine-50 text-pine-900 ring-1 ring-pine-800' : 'border-sand-200 hover:border-pine-600'}`}>
                      <CatIcon name={c.icon} className="h-4 w-4 shrink-0 text-pine-700" />{t(`cats.${c.key}.name`)}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}
            <fieldset>
              <legend className="mb-3 text-sm font-semibold text-pine-900">{t('wizard.amount')}</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {cat.amounts.map((a) => (
                  <button key={a} type="button" aria-pressed={custom === '' && amount === a} onClick={() => { setAmount(a); setCustom(''); }} className={`rounded-lg border py-3 text-lg font-semibold transition-colors ${custom === '' && amount === a ? 'border-pine-800 bg-pine-800 text-white' : 'border-sand-200 text-pine-900 hover:border-pine-600'}`}>{money(a, lang)}</button>
                ))}
              </div>
              <div className="mt-3">
                <Field id="w-custom" label={t('wizard.custom')} error={errors.amount}>
                  <div className="relative">
                    <span className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 font-semibold text-ink-soft">{t('wizard.currency')}</span>
                    <input id="w-custom" inputMode="numeric" className={`${input} ps-9`} placeholder={t('wizard.customPlaceholder')} value={custom} aria-invalid={!!errors.amount} aria-describedby={errors.amount ? 'w-custom-err' : undefined} onChange={(e) => setCustom(e.target.value.replace(/\D/g, '').slice(0, 7))} />
                  </div>
                </Field>
              </div>
            </fieldset>
            {cat.recurring && (
              <fieldset>
                <legend className="mb-3 text-sm font-semibold text-pine-900">{t('wizard.frequency')}</legend>
                <div className="grid max-w-md grid-cols-2 gap-2">
                  {[['once', t('wizard.oneTime')], ['monthly', t('wizard.monthly')]].map(([v, l]) => (
                    <button key={v} type="button" aria-pressed={freq === v} onClick={() => setFreq(v)} className={`rounded-lg border py-3 font-semibold ${freq === v ? 'border-pine-800 bg-pine-50 text-pine-900 ring-1 ring-pine-800' : 'border-sand-200 hover:border-pine-600'}`}>{l}</button>
                  ))}
                </div>
              </fieldset>
            )}
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <h3 className="text-xl font-semibold text-pine-900">{t('wizard.donor')}</h3>
            <div className="grid gap-5 md:grid-cols-2">
              <Field id="w-name" label={t('wizard.fullName')} error={errors.name}>
                <input id="w-name" autoComplete="name" className={input} value={donor.name} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'w-name-err' : undefined} onChange={(e) => setDonor({ ...donor, name: e.target.value })} />
              </Field>
              <Field id="w-email" label={t('wizard.email')} error={errors.email}>
                <input id="w-email" type="email" autoComplete="email" className={input} value={donor.email} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'w-email-err' : undefined} onChange={(e) => setDonor({ ...donor, email: e.target.value })} />
              </Field>
              <Field id="w-phone" label={t('wizard.phone')} error={errors.phone}>
                <input id="w-phone" type="tel" autoComplete="tel" className={input} value={donor.phone} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'w-phone-err' : undefined} onChange={(e) => setDonor({ ...donor, phone: e.target.value })} />
              </Field>
            </div>
            <Field id="w-note" label={t('wizard.message')}>
              <textarea id="w-note" rows={3} className={input} value={donor.note} onChange={(e) => setDonor({ ...donor, note: e.target.value })} />
            </Field>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
            <div className="space-y-6">
              <fieldset>
                <legend className="mb-3 text-xl font-semibold text-pine-900">{t('wizard.method')}</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {METHODS.map(({ id, icon: I }) => (
                    <button key={id} type="button" aria-pressed={method === id} onClick={() => { setMethod(id); setErrors({}); }} className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-start font-medium ${method === id ? 'border-pine-800 bg-pine-50 text-pine-900 ring-1 ring-pine-800' : 'border-sand-200 hover:border-pine-600'}`}>
                      <I className="h-5 w-5 text-pine-700" aria-hidden="true" />{t(`wizard.methods.${id}`)}
                    </button>
                  ))}
                </div>
                {errors.method && <p role="alert" className="mt-2 text-sm text-clay">{errors.method}</p>}
              </fieldset>

              {CARD_METHODS.includes(method) && (
                <div className="space-y-4">
                  <p className="flex items-start gap-2 rounded-lg bg-crimson-500/15 p-3 text-sm"><Lock className="mt-0.5 h-4 w-4 shrink-0 text-crimson-700" aria-hidden="true" />{t('wizard.testNote')}</p>
                  <Field id="w-cnum" label={t('wizard.cardNumber')} error={errors.number}>
                    <input id="w-cnum" inputMode="numeric" autoComplete="off" className={input} value={card.number} aria-invalid={!!errors.number} aria-describedby={errors.number ? 'w-cnum-err' : undefined} onChange={(e) => setCard({ ...card, number: e.target.value.replace(/[^\d ]/g, '').slice(0, 19) })} />
                  </Field>
                  <Field id="w-cname" label={t('wizard.cardName')} error={errors.cname}>
                    <input id="w-cname" autoComplete="off" className={input} value={card.name} aria-invalid={!!errors.cname} aria-describedby={errors.cname ? 'w-cname-err' : undefined} onChange={(e) => setCard({ ...card, name: e.target.value })} />
                  </Field>
                  <div className="grid grid-cols-2 gap-4">
                    <Field id="w-cexp" label={t('wizard.cardExpiry')} error={errors.expiry}>
                      <input id="w-cexp" autoComplete="off" placeholder="MM/YY" className={input} value={card.expiry} aria-invalid={!!errors.expiry} aria-describedby={errors.expiry ? 'w-cexp-err' : undefined} onChange={(e) => setCard({ ...card, expiry: e.target.value.replace(/[^\d/]/g, '').slice(0, 5) })} />
                    </Field>
                    <Field id="w-ccvc" label={t('wizard.cardCvc')} error={errors.cvc}>
                      <input id="w-ccvc" inputMode="numeric" autoComplete="off" className={input} value={card.cvc} aria-invalid={!!errors.cvc} aria-describedby={errors.cvc ? 'w-ccvc-err' : undefined} onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, '').slice(0, 3) })} />
                    </Field>
                  </div>
                </div>
              )}
              {method === 'transfer' && <p className="rounded-lg bg-pine-50 p-4 text-sm">{t('wizard.transferNote')} <Link to={lp('/bank-accounts')} className="font-semibold text-pine-800 underline">{t('nav.bank')}</Link></p>}
              {(method === 'mobile' || method === 'wallet') && <p className="rounded-lg bg-pine-50 p-4 text-sm">{t('wizard.mobileNote')}</p>}
            </div>

            <aside className="space-y-4" aria-label={t('wizard.summary')}>
              <div dir="ltr" className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-pine-800 to-pine-950 p-5 text-white shadow-lg">
                <span className="absolute -end-8 -top-8 h-32 w-32 rounded-sm bg-crimson-500/20" aria-hidden="true" />
                <div className="mb-8 flex items-center justify-between">
                  <span className="h-8 w-11 rounded bg-gradient-to-br from-crimson-500 to-crimson-700" aria-hidden="true" />
                  <span className="rounded bg-white/15 px-2 py-0.5 text-[10px] font-semibold tracking-widest">TEST</span>
                </div>
                <p className="font-mono text-lg tracking-wider">{cardDigits}</p>
                <div className="mt-5 flex justify-between font-mono text-xs uppercase text-white/80">
                  <span className="max-w-[60%] truncate">{card.name || 'NAME'}</span><span>{card.expiry || 'MM/YY'}</span>
                </div>
              </div>
              <Summary t={t} lang={lang} catKey={catKey} amount={finalAmount} freq={freq} />
            </aside>
          </div>
        )}

        {step === 3 && done && (
          <div className="space-y-6">
            <div className="flex flex-col items-center gap-3 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-sm bg-pine-100 text-pine-700"><CheckCircle2 className="h-9 w-9" aria-hidden="true" /></span>
              <h3 className="text-2xl font-semibold text-pine-900" role="status">{t('wizard.successTitle')}</h3>
              <p className="max-w-xl text-ink-soft">{t('wizard.successText')}</p>
            </div>
            <div id="receipt" className="mx-auto max-w-xl rounded-xl border-2 border-dashed border-sand-200 bg-sand-50 p-6">
              <div className="mb-4 flex items-center justify-between border-b border-sand-200 pb-4">
                <h4 className="text-lg font-semibold text-pine-900">{t('wizard.receiptTitle')}</h4>
                <span className="rounded bg-clay px-2 py-1 text-xs font-semibold tracking-wider text-white">DEMO</span>
              </div>
              <dl className="space-y-2.5 text-sm">
                {[
                  [t('wizard.reference'), done.ref],
                  [t('wizard.date'), dateStr],
                  [t('wizard.donor_'), done.name],
                  [t('wizard.category'), t(`cats.${done.catKey}.name`)],
                  [t('wizard.method'), t(`wizard.methods.${done.method}`)],
                  [t('wizard.frequency'), done.freq === 'monthly' ? t('wizard.monthly') : t('wizard.oneTime')],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4"><dt className="text-ink-soft">{k}</dt><dd className="text-end font-semibold">{v}</dd></div>
                ))}
                <div className="flex justify-between border-t border-sand-200 pt-3 text-base"><dt className="font-semibold">{t('wizard.total')}</dt><dd className="font-semibold text-pine-800">{money(done.amount, lang)}</dd></div>
              </dl>
              <p className="mt-4 text-xs text-ink-soft">{t('wizard.receiptNote')}</p>
            </div>
            <div className="no-print flex flex-wrap justify-center gap-3">
              <button type="button" className="btn btn-outline" onClick={() => window.print()}><Printer className="h-4 w-4" aria-hidden="true" />{t('wizard.print')}</button>
              <button type="button" className="btn btn-pine" onClick={reset}>{t('wizard.newDonation')}</button>
            </div>
          </div>
        )}

        {step < 3 && (
          <div className="mt-8 flex items-center justify-between gap-4 border-t border-sand-200 pt-6">
            <div className="text-sm"><span className="text-ink-soft">{t('wizard.total')}: </span><strong className="text-lg text-pine-900">{Number.isFinite(finalAmount) ? money(finalAmount, lang) : '-'}</strong></div>
            <div className="flex gap-3">
              {step > 0 && <button type="button" className="btn btn-outline" onClick={back}><ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />{t('wizard.back')}</button>}
              {step < 2 && <button type="button" className="btn btn-red" onClick={next}>{t('wizard.next')}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></button>}
              {step === 2 && <button type="button" className="btn btn-red" onClick={pay}><Lock className="h-4 w-4" aria-hidden="true" />{t('wizard.pay')}</button>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Summary({ t, lang, catKey, amount, freq }) {
  return (
    <div className="rounded-xl border border-sand-200 bg-sand-50 p-4 text-sm">
      <h4 className="mb-3 font-semibold text-pine-900">{t('wizard.summary')}</h4>
      <dl className="space-y-2">
        <div className="flex justify-between gap-3"><dt className="text-ink-soft">{t('wizard.category')}</dt><dd className="text-end font-semibold">{t(`cats.${catKey}.name`)}</dd></div>
        <div className="flex justify-between gap-3"><dt className="text-ink-soft">{t('wizard.frequency')}</dt><dd className="font-semibold">{freq === 'monthly' ? t('wizard.monthly') : t('wizard.oneTime')}</dd></div>
        <div className="flex justify-between gap-3 border-t border-sand-200 pt-2 text-base"><dt className="font-semibold">{t('wizard.total')}</dt><dd className="font-semibold text-pine-800">{money(amount, lang)}</dd></div>
      </dl>
    </div>
  );
}
