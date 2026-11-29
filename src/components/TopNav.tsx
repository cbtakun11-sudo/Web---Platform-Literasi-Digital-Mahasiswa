import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Globe,
  Home,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Scale,
  Shield,
  ShieldCheck,
  Sun,
  User,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useAppPreferences } from '../context/AppPreferencesContext';
import type { PageId } from '../types/literacy';
import PWAInstallButton from './PWAInstallButton';

const NAV_EASE = [0.22, 1, 0.36, 1] as const;

interface TopNavProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

function MobileTabIcon({ id, active }: { id: PageId; active: boolean }) {
  const strokeWidth = active ? 2.25 : 1.75;
  switch (id) {
    case 'beranda':
      return (
        <Home className="h-5 w-5" strokeWidth={strokeWidth} aria-hidden="true" />
      );
    case 'artikel':
      return (
        <BookOpen
          className="h-5 w-5"
          strokeWidth={strokeWidth}
          aria-hidden="true"
        />
      );
    case 'etika':
      return (
        <Scale
          className="h-5 w-5"
          strokeWidth={strokeWidth}
          aria-hidden="true"
        />
      );
    case 'kuis':
      return (
        <CheckCircle2
          className="h-5 w-5"
          strokeWidth={strokeWidth}
          aria-hidden="true"
        />
      );
  }
}

export default function TopNav({ activePage, onNavigate }: TopNavProps) {
  const { user, logoutUser, theme, toggleTheme, language, setLanguage, t } =
    useAppPreferences();
  const {
    adminUser,
    isAdmin,
    authLoading,
    authError,
    loginAdmin,
    logoutAdmin,
    clearAuthError,
  } = useAdminAuth();
  const prefersReducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  // Daftar 4 menu navigasi utama (digunakan pada bilah atas desktop & bilah bawah mobile)
  const navItems: { id: PageId; label: string }[] = [
    { id: 'beranda', label: t.nav.home },
    { id: 'artikel', label: t.nav.articles },
    { id: 'etika', label: t.nav.ethics },
    { id: 'kuis', label: t.nav.quiz },
  ];

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (
        menuContainerRef.current &&
        target &&
        !menuContainerRef.current.contains(target)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, {
      passive: true,
    });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const isDark = theme === 'dark';

  return (
    <>
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          prefersReducedMotion
            ? { duration: 0.01 }
            : { duration: 0.36, ease: NAV_EASE }
        }
        className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm transition-colors duration-200 dark:border-slate-800 dark:bg-slate-950/95"
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-6 sm:px-6 md:gap-8 lg:px-8">
          {/* Unified top-left brand button: icon.svg on left + Literasi Digital on right */}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onNavigate('beranda');
            }}
            aria-label={t.brandAriaLabel}
            className="group flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-xl pr-2 text-left transition-opacity hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <img
              src="/icon.svg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-9 w-9 shrink-0 rounded-lg object-contain transition-transform duration-150 group-hover:scale-105 sm:h-10 sm:w-10"
            />
            <span className="whitespace-nowrap font-[var(--font-display)] text-base font-bold tracking-tight text-blue-900 transition-colors group-hover:text-blue-700 dark:text-blue-100 dark:group-hover:text-blue-300 sm:text-lg">
              {t.brandShort}
            </span>
          </button>

          {/* Desktop center navigation */}
          <nav
            aria-label={t.nav.mainNavAria}
            className="hidden items-center gap-6 md:flex lg:gap-7"
          >
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative shrink-0 py-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                    isActive
                      ? 'text-blue-700 dark:text-blue-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-underline"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.01 }
                          : { duration: 0.36, ease: NAV_EASE }
                      }
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-blue-700 dark:bg-blue-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Top-right controls: PWA install + 3-line settings menu popover */}
          <div
            ref={menuContainerRef}
            className="relative flex shrink-0 items-center justify-end gap-2"
          >
            <PWAInstallButton />

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-controls="top-right-settings-popover"
              aria-label={
                menuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria
              }
              className={`flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                menuOpen
                  ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/70 dark:text-blue-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-slate-50 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800'
              }`}
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  id="top-right-settings-popover"
                  role="dialog"
                  aria-label={t.menu.panelAriaLabel}
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.97 }}
                  transition={{
                    duration: 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ transformOrigin: 'top right' }}
                  className="absolute top-[calc(100%+0.625rem)] right-0 z-50 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40"
                >
                  {/* 1. Nama User + Tombol Ikon Kecil Ganti Nama / Log Out */}
                  <div className="flex items-center gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/80 dark:text-blue-300">
                      <User className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                        {t.menu.registeredUserLabel}
                      </p>
                      <div className="mt-0.5 flex items-center justify-between gap-2">
                        <p
                          data-testid="menu-user-name"
                          className="truncate text-sm font-bold text-slate-900 dark:text-white"
                        >
                          {user?.name ?? '—'}
                        </p>
                        <button
                          type="button"
                          data-testid="user-logout-btn"
                          onClick={() => {
                            setMenuOpen(false);
                            logoutUser();
                          }}
                          title={t.menu.switchUserAria}
                          aria-label={t.menu.switchUserAria}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:border-rose-800 dark:hover:bg-rose-950/60 dark:hover:text-rose-300"
                        >
                          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 2. Dark / Light Theme Toggle with animated circular sliding switch */}
                  <div className="flex items-center justify-between gap-3 border-b border-slate-100 py-3.5 dark:border-slate-800">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-amber-300">
                        {isDark ? (
                          <Moon className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Sun className="h-4 w-4" aria-hidden="true" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          {t.menu.appearanceLabel}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {isDark ? t.menu.darkMode : t.menu.lightMode}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={isDark}
                      aria-label={t.menu.toggleThemeAria}
                      onClick={toggleTheme}
                      className={`relative inline-flex h-7 w-13 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                        isDark ? 'bg-blue-600' : 'bg-slate-300'
                      }`}
                    >
                      <motion.span
                        layout
                        transition={{
                          type: 'spring',
                          stiffness: 520,
                          damping: 32,
                        }}
                        animate={{ x: isDark ? 24 : 0 }}
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm"
                      >
                        {isDark ? (
                          <Moon
                            className="h-3.5 w-3.5 text-blue-700"
                            aria-hidden="true"
                          />
                        ) : (
                          <Sun
                            className="h-3.5 w-3.5 text-amber-500"
                            aria-hidden="true"
                          />
                        )}
                      </motion.span>
                    </button>
                  </div>

                  {/* 3. Language Switcher (Indonesia / English) */}
                  <div className="border-b border-slate-100 py-3.5 dark:border-slate-800">
                    <div className="mb-2 flex items-center gap-2">
                      <Globe
                        className="h-4 w-4 text-slate-500 dark:text-slate-400"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-semibold text-slate-900 dark:text-white">
                        {t.menu.languageLabel}
                      </span>
                    </div>

                    <div
                      role="group"
                      aria-label={t.menu.languageLabel}
                      className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800"
                    >
                      {(
                        [
                          { code: 'id', label: t.menu.langId },
                          { code: 'en', label: t.menu.langEn },
                        ] as const
                      ).map((opt) => {
                        const active = language === opt.code;
                        return (
                          <button
                            key={opt.code}
                            type="button"
                            onClick={() => setLanguage(opt.code)}
                            aria-pressed={active}
                            className={`relative min-h-[36px] rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                              active
                                ? 'text-white'
                                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="menu-language-pill"
                                transition={{
                                  type: 'spring',
                                  stiffness: 420,
                                  damping: 32,
                                }}
                                className="absolute inset-0 rounded-lg bg-blue-700 shadow-xs dark:bg-blue-600"
                              />
                            )}
                            <span className="relative z-10">{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 4. Akses Admin (Login Google & Logout Admin) */}
                  <div className="pt-3.5">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {isAdmin ? (
                          <ShieldCheck
                            className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                        ) : (
                          <Shield
                            className="h-4 w-4 text-slate-500 dark:text-slate-400"
                            aria-hidden="true"
                          />
                        )}
                        <span className="text-xs font-semibold text-slate-900 dark:text-white">
                          {t.menu.adminSectionLabel}
                        </span>
                      </div>
                      {isAdmin && (
                        <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300">
                          {t.menu.adminActiveBadge}
                        </span>
                      )}
                    </div>

                    {isAdmin && adminUser ? (
                      <div className="space-y-2.5">
                        <p className="truncate rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800/80 dark:text-slate-300">
                          {adminUser.email}
                        </p>
                        <button
                          type="button"
                          data-testid="admin-logout-btn"
                          disabled={authLoading}
                          onClick={() => void logoutAdmin()}
                          className="inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 dark:border-rose-900/70 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-950"
                        >
                          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.menu.adminLogoutBtn}</span>
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        data-testid="admin-login-btn"
                        disabled={authLoading}
                        onClick={() => {
                          clearAuthError();
                          void loginAdmin();
                        }}
                        className="inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-600 dark:hover:bg-blue-950/50 dark:hover:text-blue-200"
                      >
                        <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {authLoading
                            ? t.menu.adminLoggingIn
                            : t.menu.adminLoginBtn}
                        </span>
                      </button>
                    )}

                    <AnimatePresence>
                      {authError && (
                        <motion.p
                          key={authError}
                          role="alert"
                          data-testid="admin-auth-error"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2 }}
                          className="mt-2 rounded-lg bg-amber-50 px-2.5 py-2 text-[11px] font-medium leading-relaxed text-amber-900 dark:bg-amber-950/60 dark:text-amber-200"
                        >
                          {authError === 'not-configured' &&
                            t.menu.adminErrorNotConfigured}
                          {authError === 'not-authorized' &&
                            t.menu.adminErrorNotAuthorized}
                          {authError === 'popup-closed' &&
                            t.menu.adminErrorPopupClosed}
                          {authError === 'network-error' &&
                            t.menu.adminErrorNetwork}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.header>

      {/* Mobile bottom navigation */}
      <motion.nav
        aria-label={t.nav.mobileNavAria}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          prefersReducedMotion
            ? { duration: 0.01 }
            : { duration: 0.38, ease: NAV_EASE }
        }
        className="fixed right-0 bottom-0 left-0 z-40 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md transition-colors duration-200 dark:border-slate-800 dark:bg-slate-950/95 md:hidden"
      >
        <div className="mx-auto grid h-16 max-w-md grid-cols-4 items-center px-1 sm:px-2">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={item.label}
                className={`relative flex min-h-[48px] min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:px-2 ${
                  isActive
                    ? 'text-blue-700 dark:text-blue-400'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <>
                    <motion.span
                      layoutId="mobile-nav-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.01 }
                          : { duration: 0.34, ease: NAV_EASE }
                      }
                      aria-hidden="true"
                      className="absolute inset-x-1.5 inset-y-1 rounded-xl bg-blue-50/90 dark:bg-blue-950/60"
                    />
                    <motion.span
                      layoutId="mobile-nav-indicator"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.01 }
                          : { duration: 0.34, ease: NAV_EASE }
                      }
                      aria-hidden="true"
                      className="absolute top-0 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-blue-700 dark:bg-blue-400"
                    />
                  </>
                )}
                <span className="relative z-10">
                  <MobileTabIcon id={item.id} active={isActive} />
                </span>
                <span className="relative z-10 truncate text-[11px] font-semibold leading-none">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </motion.nav>
    </>
  );
}
