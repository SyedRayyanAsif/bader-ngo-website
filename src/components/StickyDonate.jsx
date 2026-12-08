import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Heart } from 'lucide-react';
import { useLp } from '../lib/lp';

/** Always visible Donate button on phones. Hidden on the donation pages themselves. */
export default function StickyDonate() {
  const { t } = useTranslation();
  const lp = useLp();
  const { pathname } = useLocation();
  if (/\/donate(\/|$)/.test(pathname)) return null;
  return (
    <>
    <div className="h-20 bg-pine-950 lg:hidden" aria-hidden="true" />
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-sand-200 bg-white/95 p-3 backdrop-blur lg:hidden">
      <Link to={lp('/donate')} className="btn btn-donate w-full justify-center !py-3.5 !text-lg"><Heart className="h-5 w-5" aria-hidden="true" />{t('common.donateNow')}</Link>
    </div>
    </>
  );
}
