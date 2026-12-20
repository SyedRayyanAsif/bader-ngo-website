// Donation categories. `listed` = appears in BADER's own activity menu on bader.org.tr.
// Categories with listed:false are included for the design preview and need BADER's confirmation.
export const CATEGORIES = [
  { key: 'general',   slug: 'general',             icon: 'HeartHandshake', scene: 'hands',    listed: false, amounts: [100, 250, 500, 1000], recurring: true,  blocks: ['intro', 'items', 'wizard', 'steps', 'faq'] },
  { key: 'qurban',    slug: 'qurban',              icon: 'Beef',           scene: 'qurban',   listed: true,  amounts: [500, 1000, 2500, 5000], recurring: false, blocks: ['intro', 'poster', 'steps', 'items', 'wizard', 'faq'] },
  { key: 'zakat',     slug: 'zakat',               icon: 'Coins',          scene: 'coins',    listed: false, amounts: [250, 500, 1000, 2500], recurring: false, blocks: ['intro', 'items', 'faq', 'wizard'] },
  { key: 'sadaqah',   slug: 'sadaqah',             icon: 'Sprout',         scene: 'heart',    listed: false, amounts: [50, 100, 250, 500],   recurring: true,  blocks: ['intro', 'wizard', 'items', 'faq'] },
  { key: 'water',     slug: 'water-well',          icon: 'Droplets',       scene: 'water',    listed: true,  amounts: [250, 500, 1000, 5000], recurring: false, blocks: ['intro', 'poster', 'items', 'waterPhotos', 'waterPumpPhotos', 'wizard', 'steps', 'faq'] },
  { key: 'mosque',    slug: 'mosque',              icon: 'Landmark',       scene: 'mosque',   listed: true,  amounts: [250, 500, 1000, 2500], recurring: false, blocks: ['intro', 'steps', 'gallery', 'wizard', 'items', 'faq'] },
  { key: 'orphan',    slug: 'orphan-support',      icon: 'Baby',           scene: 'children', listed: true,  amounts: [100, 250, 500, 1000], recurring: true,  blocks: ['intro', 'program', 'items', 'volunteer', 'wizard', 'gallery', 'faq'] },
  { key: 'sponsor',   slug: 'orphan-sponsorship',  icon: 'HandHeart',      scene: 'sponsor',  listed: true,  amounts: [750, 1500, 2250, 9000], recurring: true,  blocks: ['sponsorForm', 'program', 'volunteer', 'wizard', 'faq'], videoLast: true },
  { key: 'quran',     slug: 'quran',               icon: 'BookOpen',       scene: 'quran',    listed: true,  amounts: [100, 250, 500, 1000], recurring: false, blocks: ['intro', 'items', 'wizard', 'faq'] },
  { key: 'ramadan',   slug: 'ramadan',             icon: 'MoonStar',       scene: 'ramadan',  listed: true,  amounts: [250, 500, 1000, 2000], recurring: false, blocks: ['intro', 'steps', 'items', 'wizard', 'faq'] },
  { key: 'food',      slug: 'food',                icon: 'Wheat',          scene: 'food',     listed: false, amounts: [250, 500, 750, 1500], recurring: true,  blocks: ['intro', 'poster', 'items', 'foodPhotos', 'wizard', 'faq'] },
  { key: 'emergency', slug: 'emergency',           icon: 'Siren',          scene: 'tents',    listed: false, amounts: [250, 500, 1000, 2500], recurring: false, blocks: ['intro', 'wizard', 'steps', 'items', 'faq'] },
  { key: 'education', slug: 'education',           icon: 'GraduationCap',  scene: 'school',   listed: false, amounts: [100, 250, 500, 1000], recurring: true,  blocks: ['intro', 'items', 'steps', 'wizard', 'faq'] },
  { key: 'health',    slug: 'health',              icon: 'Stethoscope',    scene: 'health',   listed: false, amounts: [150, 300, 600, 1200], recurring: false, blocks: ['intro', 'items', 'wizard', 'steps', 'faq'] },
  { key: 'humanitarian', slug: 'humanitarian-aid', icon: 'Globe2',         scene: 'globe',    listed: true,  amounts: [250, 500, 1000, 2500], recurring: true,  blocks: ['intro', 'items', 'gallery', 'wizard', 'steps', 'faq'] },
];

export const bySlug = (slug) => CATEGORIES.find((c) => c.slug === slug);
export const byKey = (key) => CATEGORIES.find((c) => c.key === key);

// Categories surfaced as large image tiles on the home page.
export const FEATURED = ['water', 'qurban', 'orphan', 'mosque', 'quran', 'ramadan'];
