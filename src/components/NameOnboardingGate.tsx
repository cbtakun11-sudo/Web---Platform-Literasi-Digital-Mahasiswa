import { useState, type FormEvent } from 'react';
import { ArrowRight, Globe, Lock, Moon, Sun, User } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { normalizePlayerName } from '../utils/userPreferences';

export default function NameOnboardingGate() {
  const { registerUser, language, setLanguage, theme, toggleTheme, t } =
    useAppPreferences();
  const prefersReducedMotion = useReducedMotion();
  const [nameInput, setNameInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = normalizePlayerName(nameInput);
    if (!cleaned) {
      setErrorMsg(t.onboarding.errorEmpty);
      return;
    }
    if (cleaned.length < 2) {
      setErrorMsg(t.onboarding.errorTooShort);
      return;
    }
    const created = registerUser(cleaned);
    if (!created) {
      setErrorMsg(t.onboarding.errorTooShort);
      return;
    }
    setErrorMsg('');
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-slate-50 px-4 py-6 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100 sm:px-6 sm:py-10">
      <div className="mx-auto flex w-full max-w-md items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <img
            src="/icon.svg"
            alt={t.brandShort}
            loading="lazy"
            className="h-9 w-9 rounded-lg object-contain"
          />
          <span className="font-[var(--font-display)] text-base font-bold tracking-tight text-blue-900 dark:text-blue-200">
            {t.brandShort}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={t.onboarding.languageLabel}
            className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            {(['id', 'en'] as const).map((code) => {
              const active = language === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLanguage(code)}
                  aria-pressed={active}
                  className={`relative rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="onboarding-lang-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 rounded-lg bg-blue-700 dark:bg-blue-600"
                    />
                  )}
                  <span className="relative z-10">{code.toUpperCase()}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.menu.toggleThemeAria}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-300"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <main className="mx-auto my-8 flex w-full max-w-md flex-1 items-center justify-center">
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.01 }
              : { duration: 0.36, ease: [0.22, 1, 0.36, 1] }
          }
          className="w-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 p-2 dark:border-blue-900/60 dark:bg-blue-950/60">
            <img
              src="/icon.svg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-10 w-10 object-contain"
            />
          </div>

          <p className="mt-5 text-xs font-semibold tracking-wide text-blue-700 dark:text-blue-400">
            {t.onboarding.eyebrow}
          </p>
          <h1 className="mt-2 font-[var(--font-display)] text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {t.onboarding.heading}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {t.onboarding.description}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label
                htmlFor="onboarding-name-input"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-200"
              >
                {t.onboarding.nameLabel}
              </label>
              <div className="relative">
                <User
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                  aria-hidden="true"
                />
                <input
                  id="onboarding-name-input"
                  type="text"
                  autoComplete="name"
                  autoFocus
                  maxLength={40}
                  value={nameInput}
                  onChange={(e) => {
                    setNameInput(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder={t.onboarding.namePlaceholder}
                  aria-invalid={Boolean(errorMsg)}
                  className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pr-4 pl-10 text-sm font-medium text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-800"
                />
              </div>
              {errorMsg && (
                <p
                  role="alert"
                  className="mt-2 text-xs font-semibold text-red-600 dark:text-red-400"
                >
                  {errorMsg}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-blue-800 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <span>{t.onboarding.submitButton}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
            <Lock
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-700 dark:text-blue-400"
              aria-hidden="true"
            />
            <span>{t.onboarding.deviceNote}</span>
          </div>
        </motion.section>
      </main>

      <footer className="mx-auto flex w-full max-w-md items-center justify-center gap-2 text-center text-xs text-slate-500 dark:text-slate-400">
        <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{t.footer.subtitle}</span>
      </footer>
    </div>
  );
}
