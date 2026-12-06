import Art from './Art';
import { PHOTOS } from '../data/photos';

export const photoUrl = (p) => `${import.meta.env.BASE_URL}${p.src}`;

/** Image slot: shows a real photo when mapped in data/photos.js, otherwise original illustrated artwork. */
export default function Img({ slot, scene = 'hero', seed = 0, alt = '', className = '', eager = false }) {
  const p = slot ? PHOTOS[slot] : null;
  if (p) {
    return <img src={photoUrl(p)} width={p.w} height={p.h} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" style={{ objectPosition: p.pos }} className={`h-full w-full object-cover ${className}`} />;
  }
  return <Art scene={scene} seed={seed} label={alt} className={`h-full w-full ${className}`} />;
}
