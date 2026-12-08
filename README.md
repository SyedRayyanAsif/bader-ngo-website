# BADER NGO Website (design preview)

English (default) and Turkish website for BADER, built with React, Vite, Tailwind CSS, React Router and i18next.
The donation flow is a DEMO only. No payment is processed and no card data is stored or sent anywhere.

## Run locally
    npm install
    npm run dev          # development
    npm run build        # production build into /dist

## Publish on GitHub Pages
1. Create a PUBLIC repository named `bader-ngo-website` (the name must match `base` in `vite.config.js`;
   if you use another name, change `base` to `/<your-repo-name>/`).
2. Push this project to the `main` branch.
3. In the repository go to Settings > Pages and set Source to "GitHub Actions".
4. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push.
   The site will be at https://<your-username>.github.io/bader-ngo-website/

## Replace the placeholder artwork with real photos
Every image slot shows original illustrated artwork until a photo is mapped.
Put photos in `public/photos/` and map them in `src/data/photos.js`, for example:
    'cat-water': 'photos/water-well.jpg'
Slot names are listed at the top of that file. Set `LOGO_FILE` there for BADER's real logo.

## Translations
`src/locales/en.js` (English) and `src/locales/tr.js` (Turkish) have identical keys.
Have a native Turkish speaker proofread tr.js before the client sees it.

## Content that BADER must confirm
- Preset donation amounts, Qurban/well/Quran prices and sponsorship terms (none are published on bader.org.tr)
- Impact statistics (only founding years and verifiable facts are shown)
- Categories not on BADER's current site: General, Zakat, Sadaqah, Food, Emergency, Education, Health (marked in the UI)
- Vision text (paraphrased) and the board list
- Bank accounts are copied from bader.org.tr; the account holder name there is "Birlikte Adil Yaşam ve Dayanışma Derneği"

## Photos, slideshow and contact details
- Real photographs live in `public/images/{orphans,orphan-sponsorship,food-aid}/`; slots are mapped in `src/data/photos.js`.
- The homepage slideshow is `src/components/HeroSlideshow.jsx` (auto-advance, loop, arrows, indicators, pause, swipe, reduced-motion aware).
- Official contact details and the Google Maps embed/directions links are in `src/data/contact.js`.
  The first email is kept exactly as supplied (`bader.org.tr1@gmail..com`, double dot) and must be confirmed with the client.

## Adding a blog post (no code needed)
1. On GitHub open `src/content/blog` and choose Add file, Create new file.
2. Name it `your-post-slug.en.md` (English) and, for the Turkish version, `your-post-slug.tr.md`. The slug before the language must match.
3. Start the file with this header, then write the article in Markdown below it:
```
---
title: Your title
date: 2026-12-09
excerpt: One or two sentences shown in the blog list and in search results.
image: images/orphans/children-group-peace-signs.jpg
draft: false
---
```
4. Commit. The site rebuilds and publishes in about one minute. Posts dated in the future stay hidden until that date. Set `draft: true` to hide a post.
