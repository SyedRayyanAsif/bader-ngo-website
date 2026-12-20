/** BADER videos. Files are in public/videos/<folder>/. Titles and descriptions live in locales (videos.items, same order). */
const V = (key, dir, name, cat) => ({ key, src: `videos/${dir}/${name}.mp4`, poster: `videos/${dir}/${name}.jpg`, cat });
export const VIDEOS = [
  V('mosque', 'mosque', 'mosque-prayer-hall-and-congregation', 'mosque'),
  V('orphanage', 'orphanage', 'volunteers-visit-children-and-students', 'orphan'),
  V('bader', 'bader', 'bader-mosque-project-and-ablution-fountain', 'about'),
  V('orphanAid', 'orphan-aid', 'orphan-aid-food-parcels-distribution', 'orphan'),
];
export const videoIndex = (key) => VIDEOS.findIndex((v) => v.key === key);
