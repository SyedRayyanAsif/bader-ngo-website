// Official BADER contact details, supplied by the client. Keep exactly as given.
export const ORG_NAME = 'Birlikte Adil Yaşam ve Dayanışma Derneği (BADER)';
export const ADDRESS = 'Kalenderhane Mahallesi, Ankara Caddesi No: 50/D, 42250 Karatay / Konya, Türkiye';
export const INSTAGRAM = { label: '@baderorg.tr', href: 'https://www.instagram.com/baderorg.tr/' };
export const ORPHAN_BANK = { bank: 'Albaraka Türk Katılım Bankası', holder: 'BİRLİKTE ADİL YAŞAM VE DAYANIŞMA DERNEĞİ', iban: 'TR08 0020 3000 0981 1804 0000 01' };
export const WEBSITE = { label: 'bader.org.tr', href: 'https://bader.org.tr' };
export const PHONE = { label: '+90 539 944 13 87', href: 'tel:+905399441387' };
// NOTE: the client also supplied "bader.org.tr1@gmail..com". It has a double dot, so it cannot receive mail,
// and it was removed from the display. info@bader.org.tr is the address shown on the official site.
export const WHATSAPP = { label: '+90 539 944 13 87', href: 'https://wa.me/905399441387' };
export const EMAILS = ['info@bader.org.tr'];
const MAP_QUERY = 'Kalenderhane Mah., Ankara Cd. No: 50/D, 42050 Karatay / Konya, Türkiye';
export const MAP_EMBED = (lang) => `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&hl=${lang}&z=16&ie=UTF8&iwloc=B&output=embed`;
export const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_QUERY)}`;
export const MAP_OPEN = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;
