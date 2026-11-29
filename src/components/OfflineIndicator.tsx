import { WifiOff } from 'lucide-react';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export default function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const { t } = useAppPreferences();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-4 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 shadow-md dark:border-amber-700/60 dark:bg-amber-950/90 dark:text-amber-100 md:bottom-4"
    >
      <WifiOff
        className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300"
        aria-hidden="true"
      />
      <span>{t.offline.bannerText}</span>
    </div>
  );
}
