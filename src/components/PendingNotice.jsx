import { useTranslation } from 'react-i18next';
import { Info } from 'lucide-react';

export default function PendingNotice() {
  const { t } = useTranslation();
  return (
    <div role="note" className="flex gap-3 rounded-lg border border-gold-500/50 bg-gold-500/10 p-4 text-sm text-ink">
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" aria-hidden="true" />
      <p><strong className="block">{t('demo.pendingTitle')}</strong>{t('demo.pendingText')}</p>
    </div>
  );
}
