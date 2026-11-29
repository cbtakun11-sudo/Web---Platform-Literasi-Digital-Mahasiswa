import { ArrowLeft, ArrowRight, Check, ExternalLink } from 'lucide-react';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { getArticles } from '../data/artikel';
import type { ArticleItem } from '../types/literacy';
import { getOtherArticles } from '../utils/articleRouting';
import IllustratedFrame from './IllustratedFrame';

interface ArticleDetailViewProps {
  article: ArticleItem;
  onBack: () => void;
  onSelectArticle: (articleId: string) => void;
}

export default function ArticleDetailView({
  article,
  onBack,
  onSelectArticle,
}: ArticleDetailViewProps) {
  const { language, t } = useAppPreferences();
  const localizedArticles = getArticles(language);
  const otherArticles = getOtherArticles(localizedArticles, article.id).slice(
    0,
    4
  );
  const articleNumber =
    localizedArticles.findIndex((item) => item.id === article.id) + 1;

  return (
    <div className="mx-auto max-w-3xl space-y-8 sm:space-y-10">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-blue-400 dark:hover:bg-blue-950/60 dark:hover:text-blue-300"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.articleDetail.backToList}</span>
        </button>
      </div>

      <article className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:p-10">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
            <span className="font-semibold text-blue-700 tabular-nums dark:text-blue-400">
              {language === 'en' ? 'Article' : 'Artikel'}{' '}
              {String(articleNumber).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {t.articleDetail.readTime(article.readMinutes)}
            </span>
          </div>

          <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-3xl lg:text-4xl [text-wrap:balance]">
            {article.title}
          </h1>

          <p className="indent-6 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:indent-8 sm:text-lg">
            {article.summary}
          </p>
        </header>

        <div className="mt-6 border-y border-slate-100 py-4 dark:border-slate-800 sm:mt-8 sm:py-6">
          <IllustratedFrame
            src={article.imageSrc}
            alt={article.imageAlt}
            aspectClass="h-44 sm:h-56"
            fallbackLabel={article.title}
            className="rounded-2xl border border-slate-100 dark:border-transparent"
            imgClassName="object-contain p-2 sm:p-3"
          />
        </div>

        <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:mt-8 sm:text-lg sm:leading-8">
          {article.paragraphs.map((paragraph, idx) => (
            <p key={idx} className="indent-6 sm:indent-8">
              {paragraph}
            </p>
          ))}
        </div>

        <section
          aria-labelledby="checklist-heading"
          className="mt-8 rounded-2xl bg-blue-50/70 p-5 dark:bg-blue-950/50 sm:mt-10 sm:p-6"
        >
          <h2
            id="checklist-heading"
            className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl"
          >
            {article.checklistTitle}
          </h2>
          <ul className="mt-4 space-y-3">
            {article.checklist.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-base leading-relaxed text-slate-800 dark:text-slate-200"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/80 dark:text-blue-300">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {article.sources.length > 0 && (
          <section
            aria-labelledby="sumber-referensi-heading"
            className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800 sm:mt-10 sm:pt-7"
          >
            <h2
              id="sumber-referensi-heading"
              className="text-base font-bold text-slate-900 dark:text-white sm:text-lg"
            >
              {t.articleDetail.sourcesTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.articleDetail.sourcesSubtitle}
            </p>
            <ul className="mt-4 space-y-3">
              {article.sources.map((source) => (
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

      {otherArticles.length > 0 && (
        <section
          aria-labelledby="artikel-lainnya-heading"
          className="space-y-4"
        >
          <div>
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
              {t.articleDetail.relatedEyebrow}
            </p>
            <h2
              id="artikel-lainnya-heading"
              className="mt-1 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl"
            >
              {t.articleDetail.relatedHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {otherArticles.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-800"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-blue-700 dark:text-blue-400">
                      {item.category}
                    </span>{' '}
                    · {t.articleDetail.readTime(item.readMinutes)}
                  </p>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                </div>

                <div className="mt-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(item.id)}
                    aria-label={`${t.articleDetail.readArticleBtn}: ${item.title}`}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-800 transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-950/70 dark:text-blue-200 dark:hover:bg-blue-900/70"
                  >
                    <span>{t.articleDetail.readArticleBtn}</span>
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
