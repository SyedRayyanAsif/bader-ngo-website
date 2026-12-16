import { Volunteer } from './pages/Volunteer';
import { useEffect, useLayoutEffect } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LANGS, getStoredLang, storeLang } from './i18n';
import Header from './components/Header';
import Footer from './components/Footer';
import StickyDonate from './components/StickyDonate';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import { About, Vision, Mission, Board } from './pages/Static';
import Activities from './pages/Activities';
import Students from './pages/Students';
import StudentsSub from './pages/StudentsSub';
import CategoryPage, { DonateIndex } from './pages/Donate';
import { News, NewsDetail, GalleryPage, Videos, Faq } from './pages/Media';
import { BlogList, BlogPost } from './pages/Blog';
import { Contact, Bank } from './pages/Contact';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function LangLayout() {
  const { lang } = useParams();
  const { t, i18n } = useTranslation();
  const valid = LANGS.includes(lang);
  useLayoutEffect(() => {
    if (!valid) return;
    if (i18n.language !== lang) i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
    storeLang(lang);
  }, [lang, valid, i18n]);
  if (!valid) return <Navigate to={`/${getStoredLang()}`} replace />;
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[100] focus:rounded focus:bg-crimson-500 focus:px-4 focus:py-2 focus:font-semibold focus:text-white">{t('common.skip')}</a>
      <Header />
      <main id="main" className="flex-1"><Outlet /></main>
      <Footer />
      <StickyDonate />
      <WhatsAppButton />
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Navigate to={`/${getStoredLang()}`} replace />} />
        <Route path="/:lang" element={<LangLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="vision" element={<Vision />} />
          <Route path="mission" element={<Mission />} />
          <Route path="board" element={<Board />} />
          <Route path="activities" element={<Activities />} />
          <Route path="students" element={<Students />} />
          <Route path="students/guidance" element={<StudentsSub kind="guidance" />} />
          <Route path="students/events" element={<StudentsSub kind="events" />} />
          <Route path="students/apply" element={<StudentsSub kind="apply" />} />
          <Route path="donate" element={<DonateIndex />} />
          <Route path="donate/:slug" element={<CategoryPage />} />
          <Route path="news" element={<News type="news" />} />
          <Route path="news/:id" element={<NewsDetail />} />
          <Route path="announcements" element={<News type="announcement" />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="videos" element={<Videos />} />
          <Route path="blog" element={<BlogList />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="faq" element={<Faq />} />
          <Route path="volunteer" element={<Volunteer />} />
          <Route path="contact" element={<Contact />} />
          <Route path="bank-accounts" element={<Bank />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="*" element={<Navigate to={`/${getStoredLang()}`} replace />} />
      </Routes>
    </>
  );
}
