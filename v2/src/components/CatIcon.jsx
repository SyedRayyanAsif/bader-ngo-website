import { HeartHandshake, Beef, Coins, Sprout, Droplets, Landmark, Baby, HandHeart, BookOpen, MoonStar, Wheat, Siren, GraduationCap, Stethoscope, Globe } from 'lucide-react';

const MAP = { HeartHandshake, Beef, Coins, Sprout, Droplets, Landmark, Baby, HandHeart, BookOpen, MoonStar, Wheat, Siren, GraduationCap, Stethoscope, Globe2: Globe, Globe };
export default function CatIcon({ name, className = 'h-5 w-5', ...rest }) {
  const I = MAP[name] || HeartHandshake;
  return <I className={className} aria-hidden="true" {...rest} />;
}
