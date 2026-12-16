import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronDown, Menu, X, Phone, Mail, Heart } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useLp, useLang } from '../lib/lp';
import { storeLang } from '../i18n';
import CatIcon from './CatIcon';
import { LogoMark } from './Logo';

export function LangSwitch({ className = '' }) {
  const lang = useLang();
  const loc = useLocation();
  const nav = useNavigate();
  const { t } = useTranslation();
  const go = (l) => {
    if (l === lang) return;
    storeLang(l);
    nav(loc.pathname.replace(/^\/(en|tr)/, `/${l}`) + loc.search, { replace: false });
  };
  const btn = (l, label) => (
    <button
      type="button"
      lang={l}
      onClick={() => go(l)}
      aria-pressed={lang === l}
      className={`rounded-sm px-3 py-1 text-sm font-semibold transition-colors ${lang === l ? 'bg-crimson-500 text-white' : 'text-ink-soft hover:text-pine-900'}`}
    >
      {label}
    </button>
  );
  return (
    <div role="group" aria-label={t('common.language')} className={`inline-flex items-center rounded-sm p-0.5 ring-1 ring-sand-200 ${className}`}>
      {btn('en', 'English')}
      {btn('tr', 'Türkçe')}
    </div>
  );
}

function Dropdown({ id, label, open, setOpen, children, align = 'left', panelClass = '' }) {
  const ref = useRef(null);
  const isOpen = open === id;
  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => window.matchMedia('(hover: hover)').matches && setOpen(id)}
      onMouseLeave={() => window.matchMedia('(hover: hover)').matches && setOpen(null)}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={() => setOpen(isOpen ? null : id)}
        className="flex items-center gap-1 rounded px-3 py-2 font-medium text-pine-900 hover:text-pine-600"
      >
        {label}
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {isOpen && (
        <div className={`absolute top-full z-50 pt-2 ${align === 'right' ? 'right-0' : 'left-0'}`}>
          <div className={`rounded-xl border border-sand-200 bg-white p-3 shadow-2xl ${panelClass}`}>{children}</div>
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const { t } = useTranslation();
  const lp = useLp();
  const loc = useLocation();
  const [open, setOpen] = useState(null);
  const [mobile, setMobile] = useState(false);
  const [mDonate, setMDonate] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const wrap = useRef(null);

  useEffect(() => { setOpen(null); setMobile(false); }, [loc.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(null); setMobile(false); } };
    const onDown = (e) => { if (wrap.current && !wrap.current.contains(e.target)) setOpen(null); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDown); };
  }, []);
  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobile]);

  const link = ({ isActive }) => `rounded px-3 py-2 font-medium transition-colors ${isActive ? 'text-pine-600' : 'text-pine-900 hover:text-pine-600'}`;
  const sub = 'block rounded-md px-3 py-2 text-sm text-ink hover:bg-pine-50 hover:text-pine-800';

  return (
    <header ref={wrap} className={`sticky top-0 z-40 bg-sand-50 ${scrolled ? 'border-b border-sand-200' : 'border-b border-transparent'}`}>
      <div className="border-b border-sand-200 text-sm text-ink-soft">
        <div className="container-x flex items-center justify-between gap-4 py-1.5">
          <div className="hidden items-center gap-5 md:flex">
            <a href="tel:+905399441387" className="flex items-center gap-1.5 hover:text-pine-900"><Phone className="h-3.5 w-3.5" aria-hidden="true" />+90 539 944 13 87</a>
            <a href="mailto:info@bader.org.tr" className="flex items-center gap-1.5 hover:text-pine-900"><Mail className="h-3.5 w-3.5" aria-hidden="true" />info@bader.org.tr</a>
          </div>
          <div className="ms-auto"><LangSwitch /></div>
        </div>
      </div>

      <div className="container-x flex items-center justify-between py-4">
        <Link to={lp('')} className="flex items-center gap-3" aria-label="BADER">
          <LogoMark className="h-12 w-12" />
          <span className="leading-tight">
            <span className="block font-display text-xl font-semibold tracking-[0.12em] text-pine-900">BADER</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          <NavLink to={lp('')} end className={link}>{t('nav.home')}</NavLink>
          <Dropdown id="about" label={t('nav.about')} open={open} setOpen={setOpen}>
            <div className="w-56">
              <Link to={lp('/board')} className={sub}>{t('nav.board')}</Link>
              <Link to={lp('/about')} className={sub}>{t('nav.about')}</Link>
              <Link to={lp('/vision')} className={sub}>{t('nav.vision')}</Link>
              <Link to={lp('/mission')} className={sub}>{t('nav.mission')}</Link>
            </div>
          </Dropdown>
          <NavLink to={lp('/activities')} className={link}>{t('nav.activities')}</NavLink>
          <NavLink to={lp('/students')} className={link}>{t('nav.students')}</NavLink>
          <NavLink to={lp('/volunteer')} className={link}>{t('nav.volunteer')}</NavLink>
          <Dropdown id="donate" label={t('nav.donate')} open={open} setOpen={setOpen} panelClass="w-[640px]">
            <p className="px-3 pb-2 pt-1 text-xs font-semibold uppercase tracking-wider text-crimson-700">{t('nav.allCategories')}</p>
            <div className="grid grid-cols-2 gap-x-2">
              {CATEGORIES.map((c) => (
                <Link key={c.key} to={lp(`/donate/${c.slug}`)} className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-pine-50">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-pine-100 text-pine-800"><CatIcon name={c.icon} className="h-4 w-4" /></span>
                  <span className="font-medium text-ink">{t(`cats.${c.key}.name`)}</span>
                </Link>
              ))}
            </div>
            <Link to={lp('/bank-accounts')} className="mt-2 block rounded-md bg-pine-50 px-3 py-2 text-sm font-semibold text-pine-800 hover:bg-pine-100">{t('nav.bank')} →</Link>
          </Dropdown>
          <Dropdown id="news" label={t('nav.news')} open={open} setOpen={setOpen}>
            <div className="w-52">
              <Link to={lp('/news')} className={sub}>{t('nav.news')}</Link>
              <Link to={lp('/announcements')} className={sub}>{t('nav.announcements')}</Link>
              <Link to={lp('/gallery')} className={sub}>{t('nav.gallery')}</Link>
              <Link to={lp('/videos')} className={sub}>{t('nav.videos')}</Link>
              <Link to={lp('/blog')} className={sub}>{t('nav.blog')}</Link>
            </div>
          </Dropdown>
          <NavLink to={lp('/contact')} className={link}>{t('nav.contact')}</NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <Link to={lp('/donate')} className="btn btn-red !px-4 !py-2.5 text-sm md:text-base"><Heart className="h-4 w-4" aria-hidden="true" />{t('common.donate')}</Link>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-md text-pine-900 hover:bg-pine-50 xl:hidden" aria-expanded={mobile} aria-controls="mobile-nav" aria-label={mobile ? t('common.closeMenu') : t('common.openMenu')} onClick={() => setMobile((v) => !v)}>
            {mobile ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobile && (
        <nav id="mobile-nav" aria-label="Mobile" className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-sand-200 bg-white px-5 pb-10 pt-4 shadow-2xl xl:hidden">
          <ul className="space-y-1 text-lg">
            <li><Link to={lp('')} className="block rounded px-3 py-3 font-medium text-pine-900">{t('nav.home')}</Link></li>
            <li><Link to={lp('/about')} className="block rounded px-3 py-3 font-medium text-pine-900">{t('nav.about')}</Link></li>
            <li className="ps-4 text-base text-ink-soft">
              <Link to={lp('/board')} className="block px-3 py-2">{t('nav.board')}</Link>
              <Link to={lp('/vision')} className="block px-3 py-2">{t('nav.vision')}</Link>
              <Link to={lp('/mission')} className="block px-3 py-2">{t('nav.mission')}</Link>
            </li>
            <li><Link to={lp('/activities')} className="block rounded px-3 py-3 font-medium text-pine-900">{t('nav.activities')}</Link></li>
            <li><Link to={lp('/students')} className="block rounded px-3 py-3 font-medium text-pine-900">{t('nav.students')}</Link></li>
            <li><Link to={lp('/volunteer')} className="block rounded px-3 py-3 font-medium text-pine-900">{t('nav.volunteer')}</Link></li>
            <li>
              <button type="button" aria-expanded={mDonate} onClick={() => setMDonate((v) => !v)} className="flex w-full items-center justify-between rounded px-3 py-3 font-medium text-pine-900">
                {t('nav.donate')}<ChevronDown className={`h-5 w-5 transition-transform ${mDonate ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {mDonate && (
                <div className="grid grid-cols-1 gap-1 ps-2 sm:grid-cols-2">
                  {CATEGORIES.map((c) => (
                    <Link key={c.key} to={lp(`/donate/${c.slug}`)} className="flex items-center gap-3 rounded-md px-3 py-2.5 text-base hover:bg-pine-50">
                      <span className="grid h-8 w-8 place-items-center rounded-md bg-pine-100 text-pine-800"><CatIcon name={c.icon} className="h-4 w-4" /></span>
                      {t(`cats.${c.key}.name`)}
                    </Link>
                  ))}
                </div>
              )}
            </li>
            <li><Link to={lp('/news')} className="block rounded px-3 py-3 font-medium text-pine-900">{t('nav.news')}</Link></li>
            <li className="ps-4 text-base text-ink-soft">
              <Link to={lp('/announcements')} className="block px-3 py-2">{t('nav.announcements')}</Link>
              <Link to={lp('/gallery')} className="block px-3 py-2">{t('nav.gallery')}</Link>
              <Link to={lp('/videos')} className="block px-3 py-2">{t('nav.videos')}</Link>
              <Link to={lp('/blog')} className="block px-3 py-2">{t('nav.blog')}</Link>
              <Link to={lp('/faq')} className="block px-3 py-2">{t('nav.faq')}</Link>
              <Link to={lp('/bank-accounts')} className="block px-3 py-2">{t('nav.bank')}</Link>
            </li>
            <li><Link to={lp('/contact')} className="block rounded px-3 py-3 font-medium text-pine-900">{t('nav.contact')}</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
