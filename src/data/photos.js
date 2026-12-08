/**
 * Real BADER photographs, organised by subject under public/images/.
 * Each entry: src (path under public/), w/h (pixel size, used to reserve space and avoid layout shift),
 * pos (CSS object-position used only when a photo is cropped to fill a frame).
 * Slots not listed here fall back to the illustrated artwork.
 */
const P = (src, w, h, pos = 'center') => ({ src, w, h, pos });

export const IMG = {
  orphanGroup: P('images/orphans/children-group-peace-signs.jpg', 1280, 960, 'center 35%'),
  orphanMan: P('images/orphans/man-holding-young-child.jpg', 1600, 1200, 'center 35%'),
  sponsorBanner: P('images/orphan-sponsorship/sponsorship-distribution-2024-banner.jpg', 1280, 960, 'center 40%'),
  sponsorChildren: P('images/orphan-sponsorship/sponsorship-distribution-children-cash-gifts.jpg', 1280, 960, 'center 40%'),
  sponsorBoys: P('images/orphan-sponsorship/sponsorship-cash-gift-to-boys.jpg', 1280, 960, 'center 40%'),
  sponsorHandover: P('images/orphan-sponsorship/sponsorship-parcel-handover-volunteers.jpg', 960, 1280, 'center 30%'),
  foodBoy: P('images/food-aid/food-parcel-boy-with-cash-note.jpg', 960, 1280, 'center 30%'),
  foodOil: P('images/food-aid/food-parcel-blanket-cooking-oil.jpg', 960, 1280, 'center 30%'),
  foodVolunteer: P('images/food-aid/food-parcel-volunteer-maroon-blanket.jpg', 960, 1280, 'center 30%'),
};

/** Gallery order (captions live in locales: gallery.photos, same order). */
export const GALLERY = [IMG.orphanGroup, IMG.orphanMan, IMG.sponsorBanner, IMG.sponsorChildren, IMG.sponsorBoys, IMG.sponsorHandover, IMG.foodBoy, IMG.foodOil, IMG.foodVolunteer];

export const PHOTOS = {
  // homepage slideshow
  hero: IMG.orphanGroup, 'hero-2': IMG.sponsorBanner, 'hero-3': IMG.sponsorBoys, 'hero-4': IMG.sponsorChildren,
  // donation categories (only subjects that match the photo)
  'cat-orphan': IMG.orphanGroup, 'cat-orphan-2': IMG.orphanMan,
  'cat-sponsor': IMG.sponsorBanner, 'cat-sponsor-2': IMG.sponsorHandover, 'cat-sponsor-3': IMG.sponsorChildren, 'cat-sponsor-4': IMG.sponsorBoys,
  'cat-food': { ...IMG.foodBoy, pos: 'center 4%' }, 'cat-food-2': IMG.foodOil, 'cat-food-3': IMG.foodVolunteer,
  // homepage and about
  'home-about': IMG.sponsorHandover, 'home-banner-orphan': IMG.sponsorChildren,
  'about-hero': IMG.sponsorBanner, 'about-1': IMG.sponsorBanner, 'about-2': IMG.foodVolunteer,
};
// News: only where the photo matches the story
Object.assign(PHOTOS, { 'news-sponsor': IMG.sponsorBanner });
// Page banners: real photographs (landscape) so every page opens with a full-width photo.
Object.assign(PHOTOS, {
  'donate-hero': IMG.orphanGroup, 'vision-hero': IMG.orphanGroup, 'mission-hero': IMG.sponsorChildren, 'board-hero': IMG.sponsorBoys,
  'activities-hero': IMG.sponsorChildren, 'contact-hero': IMG.orphanMan, 'gallery-hero': IMG.orphanGroup, 'news-hero': IMG.sponsorBoys,
  'announcement-hero': IMG.sponsorBanner, 'announcements-hero': IMG.sponsorBanner, 'videos-hero': IMG.sponsorChildren, 'faq-hero': IMG.orphanMan, 'bank-hero': IMG.sponsorBoys,
});
export const LOGO_FILE = 'logo.png';
