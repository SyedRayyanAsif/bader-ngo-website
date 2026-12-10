import { LOGO_FILE } from '../data/photos';

export function LogoMark({ className = 'h-10 w-10' }) {
  if (LOGO_FILE) return <img src={`${import.meta.env.BASE_URL}${LOGO_FILE}`} alt="" className={`${className} rounded-full bg-white object-contain`} />;
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#0f4c45" />
      <path d="M32 11c7 9 12 15 12 22a12 12 0 0 1-24 0c0-7 5-13 12-22z" fill="#e9b44c" />
      <path d="M26 36a6 6 0 0 0 12 0" stroke="#0f4c45" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M14 50h36" stroke="#e9b44c" strokeWidth="3" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}
