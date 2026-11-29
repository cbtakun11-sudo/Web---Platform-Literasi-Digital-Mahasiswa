/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import ArticleDetailView from './components/ArticleDetailView';
import ArticlesView from './components/ArticlesView';
import EthicsView from './components/EthicsView';
import GlossaryDetailView from './components/GlossaryDetailView';
import HomeView from './components/HomeView';
import NameOnboardingGate from './components/NameOnboardingGate';
import OfflineIndicator from './components/OfflineIndicator';
import QuizView from './components/QuizView';
import TopNav from './components/TopNav';
import { AdminAuthProvider } from './context/AdminAuthContext';
import {
  AppPreferencesProvider,
  useAppPreferences,
} from './context/AppPreferencesContext';
import { ARTICLES, getArticles } from './data/artikel';
import { GLOSSARY_TERMS, getGlossaryTerms } from './data/istilah';
import type { ArticlesTab, PageId } from './types/literacy';
import {
  findArticleById,
  findGlossaryTermById,
} from './utils/articleRouting';
import {
  computePageTransition,
  getRouteTransitionKey,
  type PageTransitionMeta,
  type RouteState,
} from './utils/pageTransition';

const ENTER_EASE = [0.22, 1, 0.36, 1] as const;
const EXIT_EASE = [0.4, 0, 1, 1] as const;

// Membaca status halaman aktif dari parameter URL (?page=..., ?id=..., ?term=...)
function readRouteFromUrl(): RouteState {
  if (typeof window === 'undefined') {
    return {
      page: 'beranda',
      articleId: null,
      termId: null,
      articlesTab: 'artikel',
    };
  }
  const params = new URLSearchParams(window.location.search);
  const requestedPage = params.get('page');
  const requestedArticleId = params.get('id');
  const requestedTermId = params.get('term');
  const requestedTab: ArticlesTab =
    params.get('tab') === 'istilah' ? 'istilah' : 'artikel';

  if (requestedPage === 'artikel') {
    const validArticle = findArticleById(ARTICLES, requestedArticleId);
    if (validArticle) {
      return {
        page: 'artikel',
        articleId: validArticle.id,
        termId: null,
        articlesTab: 'artikel',
      };
    }

    const validTerm = findGlossaryTermById(GLOSSARY_TERMS, requestedTermId);
    if (validTerm) {
      return {
        page: 'artikel',
        articleId: null,
        termId: validTerm.id,
        articlesTab: 'istilah',
      };
    }

    return {
      page: 'artikel',
      articleId: null,
      termId: null,
      articlesTab: requestedTab,
    };
  }

  if (
    requestedPage === 'beranda' ||
    requestedPage === 'etika' ||
    requestedPage === 'kuis'
  ) {
    return {
      page: requestedPage,
      articleId: null,
      termId: null,
      articlesTab: 'artikel',
    };
  }

  if (params.get('autostart') === '1') {
    return {
      page: 'beranda',
      articleId: null,
      termId: null,
      articlesTab: 'artikel',
    };
  }

  return {
    page: 'beranda',
    articleId: null,
    termId: null,
    articlesTab: 'artikel',
  };
}

function syncUrl(route: RouteState) {
  if (typeof window === 'undefined') {
    return;
  }
  const url = new URL(window.location.href);
  url.searchParams.delete('autostart');
  if (route.page === 'beranda' && !route.articleId && !route.termId) {
    url.searchParams.delete('page');
    url.searchParams.delete('id');
    url.searchParams.delete('term');
    url.searchParams.delete('tab');
  } else {
    url.searchParams.set('page', route.page);
    if (route.page === 'artikel' && route.articleId) {
      url.searchParams.set('id', route.articleId);
      url.searchParams.delete('term');
      url.searchParams.delete('tab');
    } else if (route.page === 'artikel' && route.termId) {
      url.searchParams.delete('id');
      url.searchParams.set('term', route.termId);
      url.searchParams.delete('tab');
    } else if (route.page === 'artikel' && route.articlesTab === 'istilah') {
      url.searchParams.delete('id');
      url.searchParams.delete('term');
      url.searchParams.set('tab', 'istilah');
    } else {
      url.searchParams.delete('id');
      url.searchParams.delete('term');
      url.searchParams.delete('tab');
    }
  }
  window.history.pushState(route, '', url.toString());
}

function AppShell() {
  const { user, language, t } = useAppPreferences();
  const prefersReducedMotion = useReducedMotion();
  const [route, setRoute] = useState<RouteState>(readRouteFromUrl);
  const [transitionMeta, setTransitionMeta] = useState<PageTransitionMeta>({
    kind: 'mount',
    direction: 0,
  });
  const [quizSessionSeed, setQuizSessionSeed] = useState(1);

  const routeRef = useRef<RouteState>(route);
  const pendingScrollTopRef = useRef(false);

  useEffect(() => {
    routeRef.current = route;
  }, [route]);

  // Mengelola perpindahan halaman sekaligus menentukan arah animasi transisi
  const applyRouteChange = useCallback(
    (
      nextRoute: RouteState,
      options?: { pushUrl?: boolean; scrollTop?: boolean }
    ) => {
      const prevRoute = routeRef.current;
      const computed = computePageTransition(prevRoute, nextRoute);
      const shouldPushUrl = options?.pushUrl ?? true;
      const shouldScrollTop = options?.scrollTop ?? true;

      if (computed.kind === 'none') {
        setRoute(nextRoute);
        routeRef.current = nextRoute;
        if (shouldPushUrl) {
          syncUrl(nextRoute);
        }
        if (shouldScrollTop) {
          window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
          });
        }
        return;
      }

      pendingScrollTopRef.current = shouldScrollTop;
      setTransitionMeta(computed);
      setRoute(nextRoute);
      routeRef.current = nextRoute;
      if (shouldPushUrl) {
        syncUrl(nextRoute);
      }
    },
    [prefersReducedMotion]
  );

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = readRouteFromUrl();
      applyRouteChange(nextRoute, { pushUrl: false, scrollTop: true });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [applyRouteChange]);

  const handleShellExitComplete = useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  const handlePageExitComplete = useCallback(() => {
    if (pendingScrollTopRef.current) {
      pendingScrollTopRef.current = false;
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, []);

  const localizedArticles = getArticles(language);
  const localizedTerms = getGlossaryTerms(language);

  // Berpindah ke menu utama (Beranda, Artikel, Etika, atau Kuis)
  const navigateTo = (page: PageId) => {
    applyRouteChange({
      page,
      articleId: null,
      termId: null,
      articlesTab: 'artikel',
    });
  };

  // Membuka halaman Artikel langsung pada tab Kamus Istilah
  const handleOpenGlossary = () => {
    applyRouteChange({
      page: 'artikel',
      articleId: null,
      termId: null,
      articlesTab: 'istilah',
    });
  };

  const handleArticlesTabChange = (tab: ArticlesTab) => {
    const nextRoute: RouteState = {
      page: 'artikel',
      articleId: null,
      termId: null,
      articlesTab: tab,
    };
    setRoute(nextRoute);
    routeRef.current = nextRoute;
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('page', 'artikel');
      url.searchParams.delete('id');
      url.searchParams.delete('term');
      if (tab === 'istilah') {
        url.searchParams.set('tab', 'istilah');
      } else {
        url.searchParams.delete('tab');
      }
      window.history.replaceState(nextRoute, '', url.toString());
    }
  };

  const handleOpenArticle = (articleId: string) => {
    const validArticle = findArticleById(localizedArticles, articleId);
    if (!validArticle) return;
    applyRouteChange({
      page: 'artikel',
      articleId: validArticle.id,
      termId: null,
      articlesTab: 'artikel',
    });
  };

  const handleOpenTerm = (termId: string) => {
    const validTerm = findGlossaryTermById(localizedTerms, termId);
    if (!validTerm) return;
    applyRouteChange({
      page: 'artikel',
      articleId: null,
      termId: validTerm.id,
      articlesTab: 'istilah',
    });
  };

  const handleStartQuiz = () => {
    if (route.page !== 'kuis') {
      setQuizSessionSeed((prev) => prev + 1);
      applyRouteChange({
        page: 'kuis',
        articleId: null,
        termId: null,
        articlesTab: 'artikel',
      });
      return;
    }
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const activeArticle =
    route.page === 'artikel'
      ? findArticleById(localizedArticles, route.articleId)
      : null;

  const activeTerm =
    route.page === 'artikel' && !activeArticle
      ? findGlossaryTermById(localizedTerms, route.termId)
      : null;

  const routeKey = getRouteTransitionKey(route);

  const pageVariants = {
    enter: (meta: PageTransitionMeta) => {
      if (prefersReducedMotion) {
        return { opacity: 0, x: 0, y: 0, scale: 1 };
      }
      if (meta.kind === 'mount') {
        return { opacity: 0, x: 0, y: 20, scale: 0.988 };
      }
      if (meta.kind === 'drill-in') {
        return { opacity: 0, x: 24, y: 10, scale: 0.988 };
      }
      if (meta.kind === 'drill-out') {
        return { opacity: 0, x: -24, y: -4, scale: 0.992 };
      }
      if (meta.kind === 'cross-detail') {
        return { opacity: 0, x: 22, y: 8, scale: 0.992 };
      }
      return {
        opacity: 0,
        x: meta.direction * 26,
        y: 6,
        scale: 0.994,
      };
    },
    center: (meta: PageTransitionMeta) => ({
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: prefersReducedMotion
        ? { duration: 0.01 }
        : {
            duration: meta.kind === 'mount' ? 0.44 : 0.34,
            ease: ENTER_EASE,
          },
    }),
    exit: (meta: PageTransitionMeta) => {
      if (prefersReducedMotion) {
        return { opacity: 0, transition: { duration: 0.01 } };
      }
      if (meta.kind === 'drill-in') {
        return {
          opacity: 0,
          x: -16,
          y: -6,
          scale: 0.99,
          transition: { duration: 0.2, ease: EXIT_EASE },
        };
      }
      if (meta.kind === 'drill-out') {
        return {
          opacity: 0,
          x: 24,
          y: 8,
          scale: 0.99,
          transition: { duration: 0.2, ease: EXIT_EASE },
        };
      }
      if (meta.kind === 'cross-detail') {
        return {
          opacity: 0,
          x: -20,
          y: -4,
          scale: 0.992,
          transition: { duration: 0.2, ease: EXIT_EASE },
        };
      }
      return {
        opacity: 0,
        x: meta.direction * -22,
        y: -4,
        scale: 0.994,
        transition: { duration: 0.2, ease: EXIT_EASE },
      };
    },
  };

  return (
    <>
      <AnimatePresence mode="wait" onExitComplete={handleShellExitComplete}>
        {!user ? (
          <motion.div
            key="onboarding-gate"
            data-testid="screen-onboarding"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: 0.01 } }
                : {
                    opacity: 0,
                    y: -18,
                    scale: 0.975,
                    transition: { duration: 0.28, ease: EXIT_EASE },
                  }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.01 }
                : { duration: 0.36, ease: ENTER_EASE }
            }
            className="min-h-screen will-change-transform"
          >
            <NameOnboardingGate />
          </motion.div>
        ) : (
          <motion.div
            key="main-app-shell"
            data-testid="screen-main-app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.01 }
                : { duration: 0.24, ease: ENTER_EASE }
            }
            className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100"
          >
            <TopNav activePage={route.page} onNavigate={navigateTo} />

            <main className="mx-auto w-full max-w-6xl flex-1 overflow-x-clip px-4 py-7 pb-28 sm:px-6 sm:py-12 md:pb-16 lg:px-8">
              <AnimatePresence
                mode="wait"
                custom={transitionMeta}
                onExitComplete={handlePageExitComplete}
              >
                <motion.div
                  key={routeKey}
                  data-testid={`page-transition-${routeKey}`}
                  custom={transitionMeta}
                  variants={pageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="min-w-0 will-change-transform"
                >
                  {route.page === 'beranda' && (
                    <HomeView
                      onStartQuiz={handleStartQuiz}
                      onNavigate={navigateTo}
                      onOpenGlossary={handleOpenGlossary}
                    />
                  )}
                  {route.page === 'artikel' &&
                    (activeArticle ? (
                      <ArticleDetailView
                        article={activeArticle}
                        onBack={() => navigateTo('artikel')}
                        onSelectArticle={handleOpenArticle}
                      />
                    ) : activeTerm ? (
                      <GlossaryDetailView
                        term={activeTerm}
                        onBack={handleOpenGlossary}
                        onSelectTerm={handleOpenTerm}
                      />
                    ) : (
                      <ArticlesView
                        initialTab={route.articlesTab}
                        onTabChange={handleArticlesTabChange}
                        onOpenArticle={handleOpenArticle}
                        onOpenTerm={handleOpenTerm}
                      />
                    ))}
                  {route.page === 'etika' && <EthicsView />}
                  {route.page === 'kuis' && <QuizView key={quizSessionSeed} />}
                </motion.div>
              </AnimatePresence>
            </main>

            <motion.footer
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.01 }
                  : { duration: 0.4, delay: 0.08, ease: ENTER_EASE }
              }
              className="border-t border-slate-200 bg-white pb-20 transition-colors duration-200 dark:border-slate-800 dark:bg-slate-950 md:pb-0"
            >
              <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-6 text-sm text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:px-6 lg:px-8">
                <p>
                  <strong className="font-semibold text-slate-700 dark:text-slate-200">
                    {t.footer.brand}
                  </strong>{' '}
                  · {t.footer.subtitle}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <button
                    type="button"
                    onClick={() => navigateTo('beranda')}
                    className="min-h-[36px] font-medium text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400"
                  >
                    {t.nav.home}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('artikel')}
                    className="min-h-[36px] font-medium text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400"
                  >
                    {t.nav.articles}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('etika')}
                    className="min-h-[36px] font-medium text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400"
                  >
                    {t.nav.ethics}
                  </button>
                  <button
                    type="button"
                    onClick={handleStartQuiz}
                    className="min-h-[36px] font-medium text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400"
                  >
                    {t.nav.quiz}
                  </button>
                </div>
              </div>
            </motion.footer>
          </motion.div>
        )}
      </AnimatePresence>
      <OfflineIndicator />
    </>
  );
}

export default function App() {
  return (
    <AppPreferencesProvider>
      <AdminAuthProvider>
        <AppShell />
      </AdminAuthProvider>
    </AppPreferencesProvider>
  );
}
