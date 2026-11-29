import type { ArticleItem, GlossaryTerm } from '../types/literacy';

/**
 * Finds an article by its unique ID, returning null if not found.
 */
export function findArticleById(
  articles: readonly ArticleItem[],
  articleId: string | null | undefined
): ArticleItem | null {
  if (!articleId) {
    return null;
  }
  return articles.find((item) => item.id === articleId) ?? null;
}

/**
 * Returns the remaining articles excluding the currently opened article.
 */
export function getOtherArticles(
  articles: readonly ArticleItem[],
  currentArticleId: string
): ArticleItem[] {
  return articles.filter((item) => item.id !== currentArticleId);
}

/**
 * Finds a glossary term by its unique ID, returning null if not found.
 */
export function findGlossaryTermById(
  terms: readonly GlossaryTerm[],
  termId: string | null | undefined
): GlossaryTerm | null {
  if (!termId) {
    return null;
  }
  return terms.find((item) => item.id === termId) ?? null;
}

/**
 * Returns the remaining glossary terms excluding the currently opened term.
 */
export function getOtherGlossaryTerms(
  terms: readonly GlossaryTerm[],
  currentTermId: string
): GlossaryTerm[] {
  return terms.filter((item) => item.id !== currentTermId);
}
