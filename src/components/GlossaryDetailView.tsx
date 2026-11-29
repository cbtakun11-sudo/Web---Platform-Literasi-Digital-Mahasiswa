import { ArrowLeft, ArrowRight, Check, ExternalLink } from 'lucide-react';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { getGlossaryTerms } from '../data/istilah';
import type { GlossaryTerm } from '../types/literacy';
import { getOtherGlossaryTerms } from '../utils/articleRouting';

interface GlossaryDetailViewProps {
  term: GlossaryTerm;
  onBack: () => void;
  onSelectTerm: (termId: string) => void;
}

export default function GlossaryDetailView({
  term,
  onBack,
  onSelectTerm,
}: GlossaryDetailViewProps) {
  const { language, t } = useAppPreferences();
  const localizedTerms = getGlossaryTerms(language);
  const otherTerms = getOtherGlossaryTerms(localizedTerms, term.id).slice(0, 4);
  const termNumber =
    localizedTerms.findIndex((item) => item.id === term.id) + 1;

  return (
    <div className="mx-auto max-w-3xl space-y-8 sm:space-y-10">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-blue-400 dark:hover:bg-blue-950/60 dark:hover:text-blue-300"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.glossaryDetail.backToGlossary}</span>
        </button>
      </div>

      <article className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:p-10">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
            <span className="font-semibold text-blue-700 tabular-nums dark:text-blue-400">
              {language === 'en' ? 'Term' : 'Istilah'}{' '}
              {String(termNumber).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{term.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {t.glossaryDetail.readTime(term.readMinutes)}
            </span>
          </div>

          <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-3xl lg:text-4xl [text-wrap:balance]">
            {term.term}
          </h1>

          <p className="indent-6 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:indent-8 sm:text-lg">
            {term.definition}
          </p>
        </header>

        <section
          aria-labelledby="overview-heading"
          className="mt-6 space-y-4 border-t border-slate-100 pt-6 text-base leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300 sm:mt-8 sm:pt-8 sm:text-lg sm:leading-8"
        >
          <h2
            id="overview-heading"
            className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl"
          >
            {t.glossaryDetail.overviewHeading}
          </h2>
          {term.overview.map((paragraph, idx) => (
            <p key={idx} className="indent-6 sm:indent-8">
              {paragraph}
            </p>
          ))}
        </section>

        {term.variants.length > 0 && (
          <section
            aria-labelledby="variants-heading"
            className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800 sm:mt-10 sm:pt-8"
          >
            <h2
              id="variants-heading"
              className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl"
            >
              {term.variantsTitle}
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:gap-4">
              {term.variants.map((variant, idx) => (
                <div
                  key={variant.name}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/60 sm:p-5"
                >
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    <span className="mr-2 text-blue-700 tabular-nums dark:text-blue-400">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    {variant.name}
                  </h3>
                  <p className="mt-1.5 indent-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:indent-8 sm:text-base">
                    {variant.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {term.realCases.length > 0 && (
          <section
            aria-labelledby="real-cases-heading"
            className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/50 sm:mt-10 sm:p-6"
          >
            <h2
              id="real-cases-heading"
              className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl"
            >
              {term.realCasesTitle}
            </h2>
            <ul className="mt-4 space-y-3.5">
              {term.realCases.map((realCase, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200 sm:text-base"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-xs font-bold text-blue-800 tabular-nums dark:bg-blue-950 dark:text-blue-300">
                    {idx + 1}
                  </span>
                  <span>{realCase}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section
          aria-labelledby="prevention-heading"
          className="mt-8 rounded-2xl bg-blue-50/70 p-5 dark:bg-blue-950/50 sm:mt-10 sm:p-6"
        >
          <h2
            id="prevention-heading"
            className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl"
          >
            {t.glossaryDetail.preventionHeading}
          </h2>
          <ul className="mt-4 space-y-3">
            {term.preventionTips.map((tip, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-base leading-relaxed text-slate-800 dark:text-slate-200"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/80 dark:text-blue-300">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        {term.sources.length > 0 && (
          <section
            aria-labelledby="glossary-sources-heading"
            className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800 sm:mt-10 sm:pt-7"
          >
            <h2
              id="glossary-sources-heading"
              className="text-base font-bold text-slate-900 dark:text-white sm:text-lg"
            >
              {t.glossaryDetail.sourcesTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.glossaryDetail.sourcesSubtitle}
            </p>
            <ul className="mt-4 space-y-3">
              {term.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition-colors hover:border-blue-300 hover:bg-blue-50/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-800 dark:bg-slate-800/60 dark:hover:border-blue-700 dark:hover:bg-blue-950/40"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 transition-colors group-hover:text-blue-800 dark:text-white dark:group-hover:text-blue-300 sm:text-base">
                        {source.title}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-400 sm:text-sm">
                        {source.publisher}
                      </p>
                      <p className="mt-1 truncate text-xs text-blue-700 dark:text-blue-400">
                        {source.url}
                      </p>
                    </div>
                    <ExternalLink
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-blue-400"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>

      {otherTerms.length > 0 && (
        <section
          aria-labelledby="istilah-lainnya-heading"
          className="space-y-4"
        >
          <div>
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
              {t.glossaryDetail.relatedEyebrow}
            </p>
            <h2
              id="istilah-lainnya-heading"
              className="mt-1 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl"
            >
              {t.glossaryDetail.relatedHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {otherTerms.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-800"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-blue-700 dark:text-blue-400">
                      {item.category}
                    </span>{' '}
                    · {t.glossaryDetail.readTime(item.readMinutes)}
                  </p>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900 dark:text-white">
                    {item.term}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.definition}
                  </p>
                </div>

                <div className="mt-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectTerm(item.id)}
                    aria-label={`${t.glossaryDetail.exploreTermBtn}: ${item.term}`}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-800 transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-950/70 dark:text-blue-200 dark:hover:bg-blue-900/70"
                  >
                    <span>{t.glossaryDetail.exploreTermBtn}</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
