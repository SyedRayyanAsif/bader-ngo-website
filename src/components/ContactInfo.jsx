import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Navigation, MessageCircle, Globe, AtSign } from 'lucide-react';
import { ORG_NAME, ADDRESS, PHONE, WHATSAPP, EMAILS, WEBSITE, INSTAGRAM, MAP_DIRECTIONS } from '../data/contact';

/** Official contact block reused in the footer and homepage. Details live in data/contact.js. */
export default function ContactInfo({ linkClass = 'hover:underline', iconClass = 'text-crimson-300', showName = true, directions = false }) {
  const { t } = useTranslation();
  return (
    <ul className="space-y-3 text-sm">
      {showName && <li className="font-semibold text-white" lang="tr">{ORG_NAME}</li>}
      <li className="flex gap-3"><MapPin className={`mt-0.5 h-4 w-4 shrink-0 ${iconClass}`} aria-hidden="true" /><address className="not-italic" lang="tr">{ADDRESS}</address></li>
      <li className="flex gap-3"><Phone className={`mt-0.5 h-4 w-4 shrink-0 ${iconClass}`} aria-hidden="true" /><a href={PHONE.href} className={linkClass}>{PHONE.label}</a></li>
      <li className="flex gap-3"><Globe className={`mt-0.5 h-4 w-4 shrink-0 ${iconClass}`} aria-hidden="true" /><a href={WEBSITE.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{WEBSITE.label}</a></li>
      <li className="flex gap-3"><MessageCircle className={`mt-0.5 h-4 w-4 shrink-0 ${iconClass}`} aria-hidden="true" /><a href={WHATSAPP.href} target="_blank" rel="noopener noreferrer" className={linkClass}>WhatsApp: {WHATSAPP.label}</a></li>
      <li className="flex gap-3"><AtSign className={`mt-0.5 h-4 w-4 shrink-0 ${iconClass}`} aria-hidden="true" /><a href={INSTAGRAM.href} target="_blank" rel="noopener noreferrer" className={linkClass}>Instagram: {INSTAGRAM.label}</a></li>
      {EMAILS.map((e) => (
        <li key={e} className="flex gap-3"><Mail className={`mt-0.5 h-4 w-4 shrink-0 ${iconClass}`} aria-hidden="true" /><a href={`mailto:${e}`} className={`break-all ${linkClass}`}>{e}</a></li>
      ))}
      {directions && <li className="flex gap-3"><Navigation className={`mt-0.5 h-4 w-4 shrink-0 ${iconClass}`} aria-hidden="true" /><a href={MAP_DIRECTIONS} target="_blank" rel="noopener noreferrer" className={linkClass}>{t('contact.directions')}</a></li>}
    </ul>
  );
}
