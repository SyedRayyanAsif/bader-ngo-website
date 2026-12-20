/**
 * Real BADER photographs, organised by subject under public/images/.
 * Each entry: src (path under public/), w/h (pixel size, used to reserve space and avoid layout shift),
 * pos (CSS object-position used only when a photo is cropped to fill a frame).
 * Slots not listed here fall back to the illustrated artwork.
 */
const P = (src, w, h, pos = 'center') => ({ src, w, h, pos });

export const IMG = {
  activitiesGroup: P('images/activities/activities-children-group-school-courtyard.jpg', 2000, 924, 'center 40%'),
  iftar24Group: P('images/ramadan-2024/iftar-2024-children-with-meals-and-banner.jpg', 1040, 585, 'center 40%'),
  iftar24Boys: P('images/ramadan-2024/iftar-2024-three-boys-with-meal-boxes.jpg', 1280, 960, 'center 35%'),
  iftar24Hall: P('images/ramadan-2024/iftar-2024-children-seated-for-iftar.jpg', 1280, 960, 'center 50%'),
  iftar24Girls: P('images/ramadan-2024/iftar-2024-girls-holding-banner.jpg', 1040, 585, 'center 30%'),
  heroMeals: P('images/hero/ramadan-meals-volunteer.jpg', 1920, 1079, 'center 50%'),
  heroWater: P('images/hero/water-tanker-distribution-gaza.jpg', 1920, 1080, 'center 50%'),
  heroOrphan: P('images/hero/orphan-clothing-distribution-bangladesh-2024.jpg', 1280, 853, '38% 50%'),
  iftarSign: P('images/ramadan/iftar-programme-2025-sign-and-rows.jpg', 1280, 960, 'center 55%'),
  iftarRows: P('images/ramadan/iftar-boys-seated-along-red-mat.jpg', 1280, 960, 'center 40%'),
  iftarMeals: P('images/ramadan/iftar-three-boys-with-meal-boxes.jpg', 1280, 960, 'center 35%'),
  orphanGroup: P('images/orphans/children-group-peace-signs.jpg', 1280, 960, 'center 35%'),
  orphanMan: P('images/orphans/man-holding-young-child.jpg', 1600, 1200, 'center 35%'),
  sponsorBanner: P('images/orphan-sponsorship/sponsorship-distribution-2024-banner.jpg', 1280, 960, 'center 40%'),
  sponsorChildren: P('images/orphan-sponsorship/sponsorship-distribution-children-cash-gifts.jpg', 1280, 960, 'center 40%'),
  sponsorBoys: P('images/orphan-sponsorship/sponsorship-cash-gift-to-boys.jpg', 1280, 960, 'center 40%'),
  sponsorHandover: P('images/orphan-sponsorship/sponsorship-parcel-handover-volunteers.jpg', 960, 1280, 'center 30%'),
  foodBoy: P('images/food-aid/food-parcel-boy-with-cash-note.jpg', 960, 1280, 'center 30%'),
  foodOil: P('images/food-aid/food-parcel-blanket-cooking-oil.jpg', 960, 1280, 'center 30%'),
  water: P('images/water/water-well-sadirvan-boys-washing-at-taps.jpg', 1156, 868, 'center 45%'),
  waterS1: P('images/water/sadirvan-bangladesh-2025-water-tank.jpg', 1280, 960),
  waterS2: P('images/water/boys-washing-at-sadirvan-taps.jpg', 1280, 960),
  waterS3: P('images/water/boys-seated-at-sadirvan-wide.jpg', 1280, 960),
  waterS4: P('images/water/boy-drinking-from-sadirvan.jpg', 1280, 960),
  waterS5: P('images/water/community-around-sadirvan-mosque.jpg', 1280, 960),
  waterS6: P('images/water/sadirvan-and-banner-bangladesh-2025.jpg', 1280, 960),
  foodF1: P('images/food/food-box-carried-to-tent-arakan.jpg', 1600, 901, '40% 50%'),
  foodF2: P('images/food/crowd-praying-with-food-boxes-and-oil.jpg', 1600, 901),
  foodF3: P('images/food/erzak-banner-two-men-boxes-row.jpg', 1600, 1200),
  foodF4: P('images/food/food-boxes-with-oil-lined-up-blue-building.jpg', 1600, 1200),
  foodF5: P('images/food/erzak-banner-two-boys-green-wall.jpg', 1600, 1200),
  foodF6: P('images/food/food-sacks-with-oil-under-shelter.jpg', 1280, 960),
  foodF7: P('images/food/recipients-praying-with-sacks-and-oil.jpg', 1280, 960),
  foodF8: P('images/food/ramadan-food-supplies-piles-2025.jpg', 1280, 960),
  waterP1: P('images/water/hand-pump-well-children-filling-bucket.jpg', 1280, 960),
  waterP2: P('images/water/hand-pump-well-children-washing.jpg', 1280, 960),
  waterP3: P('images/water/hand-pump-well-banner-bangladesh-2024.jpg', 1280, 960),
  waterP4: P('images/water/hand-pump-well-community-prayer.jpg', 1280, 960),
  waterCesme: P('images/water/large-tap-well-red-wall.jpg', 301, 430),
  orphB1: P('images/orphans/blanket-distribution-children-circle-with-banner.jpg', 1280, 960),
  orphB2: P('images/orphans/blanket-distribution-girls-holding-blankets.jpg', 1280, 960),
  orphB3: P('images/orphans/blanket-distribution-volunteer-giving-red-blanket.jpg', 1280, 960),
  orphB4: P('images/orphans/blanket-distribution-volunteer-giving-navy-blanket.jpg', 1280, 960),
  orphB5: P('images/orphans/blanket-distribution-boys-holding-blankets.jpg', 1280, 960),
  quranQ1: P('images/quran/quran-distribution-children-with-quran-stacks.jpg', 1600, 858, 'center'),
  quranQ2: P('images/quran/quran-distribution-volunteers-with-banner-and-stacks.jpg', 1600, 969, 'center'),
  quranQ3: P('images/quran/quran-distribution-boy-with-quran-by-banner.jpg', 1584, 1600, 'center 45%'),
  quranQ4: P('images/quran/quran-distribution-children-holding-qurans.jpg', 1600, 1199, 'center'),
  quranQ5: P('images/quran/quran-distribution-two-boys-with-qurans.jpg', 1600, 1288, 'center 40%'),
  quranQ6: P('images/quran/quran-distribution-boy-in-blue-with-quran.jpg', 1434, 1600, 'center 40%'),
  emerE1: P('images/emergency/gaza-emergency-aid-bags-stacked.jpg', 1600, 1066),
  emerE2: P('images/emergency/gaza-volunteer-packing-medical-supplies.jpg', 1600, 1066),
  emerE3: P('images/emergency/gaza-emergency-aid-bag-with-bader-label.jpg', 1600, 1066),
  emerE4: P('images/emergency/gaza-medical-supplies-on-table.jpg', 1600, 1066),
  posterWater: P('images/posters/water-well-prices-poster.jpg', 1600, 1368),
  posterFood: P('images/posters/orphan-meal-poster.jpg', 820, 940),
  posterQurban: P('images/posters/qurban-organisation-poster.jpg', 820, 940),
  qurban: P('images/qurban/qurban-organisation-2021-volunteer-with-goat.jpg', 1992, 920, 'center 50%'),
  quran: P('images/quran/boys-reading-quran-in-classroom.jpg', 1156, 868, 'center 40%'),
  mosqueHall: P('images/mosque/boys-seated-with-books-in-mosque-hall.jpg', 1156, 868, 'center 50%'),
  newsDeprem: P('images/news/deprem-gida-yardimi-volunteers-unloading-truck.jpg', 1600, 738, 'center 40%'),
  newsKonya: P('images/news/konya-kardeslik-bulusmasi-audience.jpg', 1599, 1066, 'center 45%'),
  newsMalatya: P('images/news/malatya-kardeslik-bulusmasi-group-photo.jpg', 670, 335, 'center 40%'),
  foodVolunteer: P('images/food-aid/food-parcel-volunteer-maroon-blanket.jpg', 960, 1280, 'center 30%'),
};

/** Gallery order (captions live in locales: gallery.photos, same order). */
IMG.volunteerStage = P('images/volunteer/volunteer-event-stage-group.jpg', 1242, 820, 'center 60%');
IMG.volunteerGroup = P('images/volunteer/volunteer-event-group-with-child.jpg', 630, 300, 'center 35%');
IMG.volunteerMeeting = P('images/volunteer/volunteer-student-meeting-group.jpg', 2048, 1150, 'center 55%');

IMG.programHall = P('images/orphan-sponsorship/program-children-hall-volunteer.jpg', 1600, 969, 'center 40%');
IMG.programParcels = P('images/orphan-sponsorship/program-children-with-parcels.jpg', 1205, 640, 'center 50%');

export const GALLERY = [IMG.orphanGroup, IMG.orphanMan, IMG.sponsorBanner, IMG.sponsorChildren, IMG.sponsorBoys, IMG.sponsorHandover, IMG.foodBoy, IMG.foodOil, IMG.foodVolunteer, IMG.water, IMG.qurban, IMG.quran, IMG.mosqueHall, IMG.iftar24Group, IMG.iftar24Boys, IMG.iftar24Hall, IMG.iftar24Girls];

IMG.studentsClass = P('images/students/students-classroom-children.jpg', 1600, 1067);
IMG.studentsMobile = P('images/students/students-mobile-school-children.jpg', 1600, 1067);
export const PHOTOS = {
  // homepage slideshow
  hero: IMG.heroOrphan, 'hero-2': IMG.heroMeals, 'hero-3': IMG.heroWater,
  // donation categories (only subjects that match the photo)
  'cat-ramadan': IMG.iftarSign, 'cat-ramadan-2': IMG.iftarRows, 'cat-ramadan-3': IMG.iftarMeals,
  'cat-orphan': IMG.orphanGroup, 'cat-orphan-2': IMG.orphanMan,
  'cat-sponsor': IMG.sponsorBanner, 'cat-sponsor-2': IMG.sponsorHandover, 'cat-sponsor-3': IMG.sponsorChildren, 'cat-sponsor-4': IMG.sponsorBoys,
  'cat-food': { ...IMG.foodBoy, pos: 'center 4%' }, 'cat-food-2': IMG.foodOil, 'cat-food-3': IMG.foodVolunteer,
  // homepage and about
  'home-about': IMG.sponsorHandover, 'home-banner-orphan': IMG.sponsorChildren,
  'about-hero': IMG.sponsorBanner, 'about-1': IMG.sponsorBanner, 'about-2': IMG.foodVolunteer,
};
// News: only where the photo matches the story
Object.assign(PHOTOS, { 'news-sponsor': IMG.sponsorBanner, 'news-su': IMG.water, 'news-deprem': IMG.newsDeprem, 'news-konya': IMG.newsKonya, 'news-malatya': IMG.newsMalatya, 'cat-water': IMG.water, 'cat-qurban': IMG.qurban, 'cat-quran': IMG.quran, 'cat-mosque': IMG.mosqueHall });
// Page banners: real photographs (landscape) so every page opens with a full-width photo.
Object.assign(PHOTOS, {
  'donate-hero': IMG.orphanGroup, 'vision-hero': IMG.orphanGroup, 'mission-hero': IMG.sponsorChildren, 'board-hero': IMG.sponsorBoys,
  'activities-hero': IMG.activitiesGroup, 'contact-hero': IMG.orphanMan, 'gallery-hero': IMG.orphanGroup, 'news-hero': IMG.sponsorBoys,
  'announcement-hero': IMG.sponsorBanner, 'announcements-hero': IMG.sponsorBanner, 'videos-hero': IMG.sponsorChildren, 'blog-hero': IMG.orphanMan, 'faq-hero': IMG.orphanMan, 'bank-hero': IMG.sponsorBoys,
});
export const LOGO_FILE = 'logo.png';

// Heroes for the donation categories that had no photograph yet
Object.assign(PHOTOS, {
  'cat-general': IMG.iftar24Hall, 'cat-zakat': IMG.iftar24Boys, 'cat-humanitarian': IMG.iftar24Group,
  'cat-emergency': IMG.emerE1, 'cat-education': IMG.mosqueHall, 'cat-health': IMG.orphanMan,
});
Object.assign(PHOTOS, { 'students-1': IMG.studentsClass, 'students-2': IMG.studentsMobile });
