import Art from './Art';
import { PHOTOS } from '../data/photos';

/** Image slot: shows a real photo when mapped in data/photos.js, otherwise original illustrated artwork. */
export default function Img({ slot, scene = 'hero', seed = 0, alt = '', className = '' }) {
  const file = slot ? PHOTOS[slot] : null;
  if (file) {
    return <img src={`${import.meta.env.BASE_URL}${file}`} alt={alt} loading="lazy" className={`h-full w-full object-cover ${className}`} />;
  }
  return <Art scene={scene} seed={seed} label={alt} className={`h-full w-full ${className}`} />;
}
