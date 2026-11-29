import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { getArticles } from '../data/artikel';
import { getGlossaryTerms } from '../data/istilah';
import type { ArticlesTab } from '../types/literacy';
import { filterGlossaryTerms } from '../utils/glossaryFilter';
import IllustratedFrame from './IllustratedFrame';

interface ArticlesViewProps {
  initialTab?: ArticlesTab;
  onTabChange?: (tab: ArticlesTab) => void;
  onOpenArticle: (articleId: string) => void;
  onOpenTerm: (termId: string) => void;
}

const SMOOTH_EASE = [0.38, 0, 0.22, 1] as const;

export default function ArticlesView({
  initialTab = 'artikel',
  onTabChange,
  onOpenArticle,
  onOpenTerm,
}: ArticlesViewProps) {
  const { language, t } = useAppPreferences();
  const [activeTab, setActiveTab] = useState<ArticlesTab>(initialTab);
  const [direction, setDirection] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const articles = useMemo(() => getArticles(language), [language]);
  const glossaryTerms = useMemo(() => getGlossaryTerms(language), [language]);

  const articleTabs: { id: ArticlesTab; label: string }[] = [
    { id: 'artikel', label: t.articles.tabArticles },
    { id: 'istilah', label: t.articles.tabGlossary },
  ];

  const activeTabIndex = activeTab === 'artikel' ? 0 : 1;

  // Menyaring daftar kamus istilah secara langsung sesuai kata kunci pencarian
  const filteredTerms = useMemo(
    () => filterGlossaryTerms(glossaryTerms, searchQuery),
    [glossaryTerms, searchQuery]
  );

  // Berpindah antara tab Artikel dan tab Kamus beserta arah animasi gesernya
  const handleSelectTab = (nextTab: ArticlesTab) => {
    if (nextTab === activeTab) return;
    setDirection(nextTab === 'istilah' ? 1 : -1);
    setActiveTab(nextTab);
    onTabChange?.(nextTab);
  };

  const slideOffset = prefersReducedMotion ? 0 : 56;
  const headerOffset = prefersReducedMotion ? 0 : 24;

  const pillTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : { duration: 0.46, ease: SMOOTH_EASE };

  const headerVariants = {
    enter: (dir: number) => ({
      x: dir * headerOffset,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0.01 }
        : {
            x: { duration: 0.44, ease: SMOOTH_EASE },
            opacity: { duration: 0.32, delay: 0.08, ease: 'easeOut' as const },
          },
    },
    exit: (dir: number) => ({
      x: dir * -headerOffset,
      opacity: 0,
      transition: prefersReducedMotion
        ? { duration: 0.01 }
        : {
            x: { duration: 0.36, ease: SMOOTH_EASE },
            opacity: { duration: 0.2, ease: 'easeOut' as const },
          },
    }),
  };

  const panelVariants = {
    enter: (dir: number) => ({
      x: dir * slideOffset,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0.01 }
        : {
            x: { duration: 0.46, ease: SMOOTH_EASE },
            opacity: { duration: 0.34, delay: 0.08, ease: 'easeOut' as const },
          },
    },
    exit: (dir: number) => ({
      x: dir * -slideOffset,
      opacity: 0,
      transition: prefersReducedMotion
        ? { duration: 0.01 }
        : {
            x: { duration: 0.38, ease: SMOOTH_EASE },
            opacity: { duration: 0.2, ease: 'easeOut' as const },
          },
    }),
  };

  return (
    <div className="space-y-8 sm:space-y-10">
      <section aria-labelledby="artikel-heading" className="space-y-6">
        <div className="max-w-3xl overflow-x-clip">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
            {t.articles.eyebrow}
          </p>
          <div className="grid">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={`${activeTab}-${language}`}
                custom={direction}
                variants={headerVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="col-start-1 row-start-1 min-w-0"
              >
                <h1
                  id="artikel-heading"
                  className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl [text-wrap:balance]"
                >
                  {activeTab === 'artikel'
                    ? language === 'en'
                      ? 'Ten Practical Digital Literacy Guides'
                      : 'Sepuluh Panduan Praktis Literasi Digital'
                    : language === 'en'
                      ? 'Digital Literacy Glossary'
                      : 'Kamus Literasi Digital'}
                </h1>
                <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                  {activeTab === 'artikel'
                    ? language === 'en'
                      ? 'Ten trusted guides backed by official sources covering the 4 pillars, fact-checking, phishing, data privacy law, AI deepfakes, 2FA security, and copyright.'
                      : 'Kumpulan 10 bacaan terpercaya dari rujukan resmi seputar 4 pilar literasi digital, cek fakta, phishing, UU PDP, deepfake AI, keamanan 2FA, hingga hak cipta.'
                    : language === 'en'
                      ? 'Learn key terms in digital literacy and cybersecurity with real-world examples and practical prevention tips.'
                      : 'Pelajari istilah penting di dunia digital beserta contoh kasus nyata dan cara menyikapinya dengan bahasa yang mudah dipahami.'}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div
          role="tablist"
          aria-label={t.articles.eyebrow}
          className="relative inline-grid w-full max-w-sm grid-cols-2 rounded-2xl bg-slate-200/75 p-1.5 dark:bg-slate-800"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1.5 overflow-hidden rounded-xl"
          >
            <motion.div
              data-testid="articles-tab-indicator"
              initial={false}
              animate={{ x: `${activeTabIndex * 100}%` }}
              transition={pillTransition}
              className="h-full w-1/2 rounded-xl bg-blue-700 shadow-sm will-change-transform dark:bg-blue-600"
            />
          </div>

          {articleTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                onClick={() => handleSelectTab(tab.id)}
                className={`relative z-10 min-h-[48px] touch-manipulation rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:px-5 ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-700 hover:text-blue-800 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid overflow-x-clip">
        <AnimatePresence initial={false} custom={direction}>
          {activeTab === 'artikel' ? (
            <motion.div
              key="artikel"
              role="tabpanel"
              id="panel-artikel"
              aria-labelledby="tab-artikel"
              custom={direction}
              variants={panelVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="col-start-1 row-start-1 min-w-0 space-y-10 will-change-transform"
            >
              <section
                aria-label={t.articles.tabArticles}
                className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-3 lg:gap-6"
              >
                {articles.map((article, index) => (
                  <article
                    key={article.id}
                    className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-800"
                  >
                    <IllustratedFrame
                      src={article.imageSrc}
                      alt={article.imageAlt}
                      aspectClass="h-24 sm:h-36 lg:h-40"
                      fallbackLabel={article.title}
                      className="border-b border-slate-100 dark:border-slate-800"
                      imgClassName="object-contain p-2 sm:p-3"
                    />

                    <div className="flex flex-1 flex-col justify-between p-3 sm:p-5 lg:p-6">
                      <div className="min-w-0">
                        <div className="flex min-w-0 flex-wrap items-center gap-x-1 gap-y-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:gap-x-1.5 sm:text-xs">
                          <span className="truncate font-semibold text-blue-700 dark:text-blue-400">
                            {article.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="shrink-0 tabular-nums">
                            {t.articles.readMinutes(article.readMinutes)}
                          </span>
                        </div>

                        <h2 className="mt-2 text-sm font-bold leading-snug text-slate-900 dark:text-white sm:mt-3 sm:text-lg lg:text-xl">
                          <span className="mr-1 text-blue-700 tabular-nums dark:text-blue-400 sm:mr-1.5">
                            {String(index + 1).padStart(2, '0')}.
                          </span>
                          {article.title}
                        </h2>

                        <p className="mt-2 line-clamp-3 indent-5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:mt-3 sm:line-clamp-none sm:indent-6 sm:text-sm lg:text-base">
                          {article.summary}
                        </p>
                      </div>

                      <div className="mt-3.5 pt-1 sm:mt-6 sm:pt-2">
                        <button
                          type="button"
                          onClick={() => onOpenArticle(article.id)}
                          aria-label={`${t.articles.readArticleBtn}: ${article.title}`}
                          className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-2.5 py-2 text-xs font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:bg-blue-800 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 sm:min-h-[48px] sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
                        >
                          <span className="truncate">{t.articles.readArticleBtn}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </section>
            </motion.div>
          ) : (
            <motion.div
              key="istilah"
              role="tabpanel"
              id="panel-istilah"
              aria-labelledby="tab-istilah"
              custom={direction}
              variants={panelVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="col-start-1 row-start-1 min-w-0 space-y-6 will-change-transform"
            >
              <section
                aria-label={t.articles.searchAriaLabel}
                className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-6"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <label
                    htmlFor="cari-istilah"
                    className="text-sm font-semibold text-slate-900 dark:text-white"
                  >
                    {t.articles.searchAriaLabel}
                  </label>
                  <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                    {t.articles.termCount(
                      filteredTerms.length,
                      glossaryTerms.length
                    )}
                  </span>
                </div>

                <div className="relative mt-2.5">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                    aria-hidden="true"
                  />
                  <input
                    id="cari-istilah"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder={t.articles.searchPlaceholder}
                    className="min-h-[50px] w-full rounded-xl border border-slate-300 bg-slate-50/70 py-3 pr-12 pl-11 text-base text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-800"
                  />
                  {searchQuery.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label={t.articles.resetSearch}
                      className="absolute top-1/2 right-2 flex min-h-[40px] min-w-[40px] -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </section>

              {filteredTerms.length === 0 ? (
                <section
                  aria-live="polite"
                  className="rounded-2xl border border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900 sm:p-8"
                >
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {t.articles.noTermTitle}
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-base text-slate-600 dark:text-slate-300">
                    {t.articles.noTermDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-blue-700 px-6 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    {t.articles.resetSearch}
                  </button>
                </section>
              ) : (
                <section
                  aria-label={t.articles.tabGlossary}
                  className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-3 lg:gap-6"
                >
                  {filteredTerms.map((item) => {
                    const originalNumber =
                      glossaryTerms.findIndex((g) => g.id === item.id) + 1;
                    return (
                      <article
                        key={item.id}
                        className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3 transition-colors hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-800 sm:p-5 lg:p-6"
                      >
                        <div className="min-w-0">
                          <div className="flex min-w-0 flex-wrap items-center gap-x-1 gap-y-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:gap-x-1.5 sm:text-xs">
                            <span className="truncate font-semibold text-blue-700 dark:text-blue-400">
                              {item.category}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="shrink-0 tabular-nums">
                              {t.articles.readMinutes(item.readMinutes)}
                            </span>
                          </div>

                          <h2 className="mt-2 text-sm font-bold leading-snug text-slate-900 dark:text-white sm:mt-3 sm:text-lg lg:text-xl">
                            <span className="mr-1 text-blue-700 tabular-nums dark:text-blue-400 sm:mr-1.5">
                              {String(originalNumber).padStart(2, '0')}.
                            </span>
                            {item.term}
                          </h2>

                          <p className="mt-2 line-clamp-3 indent-5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:mt-3 sm:line-clamp-none sm:indent-6 sm:text-sm lg:text-base">
                            {item.definition}
                          </p>

                          <p className="mt-2.5 text-[11px] font-medium text-slate-500 tabular-nums dark:text-slate-400 sm:mt-4 sm:text-xs">
                            {t.articles.termMetaSummary(
                              item.variants.length,
                              item.sources.length
                            )}
                          </p>
                        </div>

                        <div className="mt-3.5 pt-1 sm:mt-6 sm:pt-2">
                          <button
                            type="button"
                            onClick={() => onOpenTerm(item.id)}
                            aria-label={`${t.articles.exploreTermBtn}: ${item.term}`}
                            className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-2.5 py-2 text-xs font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:bg-blue-800 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 sm:min-h-[48px] sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
                          >
                            <span className="truncate">{t.articles.exploreTermBtn}</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </section>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
