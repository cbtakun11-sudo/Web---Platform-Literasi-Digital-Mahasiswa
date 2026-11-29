import { useEffect, useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { usePWAInstall } from '../hooks/usePWAInstall';

export default function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { t } = useAppPreferences();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useEffect(() => {
    if (!showIOSGuide) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowIOSGuide(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showIOSGuide]);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        aria-label={t.pwa.installBtnAria}
        className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold whitespace-nowrap text-slate-800 transition-colors duration-150 hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-800 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:bg-slate-800 sm:px-3.5 sm:text-sm"
      >
        <Download
          className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400"
          aria-hidden="true"
        />
        <span className="hidden sm:inline">{t.pwa.installBtn}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          aria-label={t.pwa.installBtnAria}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold whitespace-nowrap text-slate-800 transition-colors duration-150 hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:bg-slate-800 sm:px-3.5 sm:text-sm"
        >
          <Download
            className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400"
            aria-hidden="true"
          />
          <span className="hidden sm:inline">{t.pwa.installBtn}</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setShowIOSGuide(false);
              }
            }}
          >
            <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2
                    id="ios-install-title"
                    className="text-lg font-bold text-slate-900 dark:text-white"
                  >
                    {t.pwa.modalTitle}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {t.pwa.modalSubtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={t.pwa.closeAria}
                  className="flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {t.pwa.iosSteps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="font-bold text-blue-700 tabular-nums dark:text-blue-400">
                      {idx + 1}.
                    </span>
                    <span className="inline-flex flex-wrap items-center gap-1">
                      {step}
                      {idx === 0 && (
                        <Share
                          className="inline h-3.5 w-3.5 text-blue-700 dark:text-blue-400"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </li>
                ))}
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 min-h-[48px] w-full rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                {t.pwa.gotItBtn}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
