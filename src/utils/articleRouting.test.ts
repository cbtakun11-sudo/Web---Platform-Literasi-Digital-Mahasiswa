import test from 'node:test';
import assert from 'node:assert/strict';
import { ARTICLES } from '../data/artikel';
import { GLOSSARY_TERMS } from '../data/istilah';
import {
  findArticleById,
  findGlossaryTermById,
  getOtherArticles,
  getOtherGlossaryTerms,
} from './articleRouting';

test('findArticleById resolves every article and returns null for unknown ids', () => {
  for (const article of ARTICLES) {
    const found = findArticleById(ARTICLES, article.id);
    assert.ok(found);
    assert.equal(found.id, article.id);
  }

  assert.equal(findArticleById(ARTICLES, 'tidak-ada'), null);
  assert.equal(findArticleById(ARTICLES, null), null);
});

test('getOtherArticles excludes the currently opened article', () => {
  const current = ARTICLES[0];
  const others = getOtherArticles(ARTICLES, current.id);
  assert.equal(others.length, ARTICLES.length - 1);
  assert.ok(others.every((item) => item.id !== current.id));
});

test('findGlossaryTermById resolves every glossary term and returns null for unknown ids', () => {
  for (const term of GLOSSARY_TERMS) {
    const found = findGlossaryTermById(GLOSSARY_TERMS, term.id);
    assert.ok(found);
    assert.equal(found.id, term.id);
  }

  assert.equal(findGlossaryTermById(GLOSSARY_TERMS, 'istilah-tidak-ada'), null);
  assert.equal(findGlossaryTermById(GLOSSARY_TERMS, null), null);
});

test('getOtherGlossaryTerms excludes the currently opened glossary term', () => {
  const current = GLOSSARY_TERMS[0];
  const others = getOtherGlossaryTerms(GLOSSARY_TERMS, current.id);
  assert.equal(others.length, GLOSSARY_TERMS.length - 1);
  assert.ok(others.every((item) => item.id !== current.id));
});
