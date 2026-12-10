// Official BADER contact details, supplied by the client. Keep exactly as given.
export const ORG_NAME = 'Birlikte Adil Yaşam ve Dayanışma Derneği (BADER)';
export const ADDRESS = 'Nida Sitesi, Kalenderhane Mahallesi, Ankara Caddesi No: 50, 42050 Karatay / Konya, Türkiye';
export const PHONE = { label: '+90 539 944 13 87', href: 'tel:+905399441387' };
// NOTE: the first address is preserved EXACTLY as supplied (it contains a double dot "gmail..com").
// It is almost certainly a typo and must be confirmed with the client before launch.
export const WHATSAPP = { label: '+90 539 944 13 87', href: 'https://wa.me/905399441387' };
export const EMAILS = ['bader.org.tr1@gmail..com', 'info@bader.org.tr'];
const MAP_QUERY = 'Kalenderhane Mah., Ankara Cd. No: 50/D, 42050 Karatay / Konya, Türkiye';
export const MAP_EMBED = (lang) => `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&hl=${lang}&z=16&ie=UTF8&iwloc=B&output=embed`;
export const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_QUERY)}`;
export const MAP_OPEN = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;
