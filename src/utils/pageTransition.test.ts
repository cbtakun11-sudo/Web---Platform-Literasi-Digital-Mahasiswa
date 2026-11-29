import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computePageTransition,
  getPageIndex,
  getRouteTransitionKey,
  isDetailRoute,
  type RouteState,
} from './pageTransition';

const homeRoute: RouteState = {
  page: 'beranda',
  articleId: null,
  termId: null,
  articlesTab: 'artikel',
};

const articlesListRoute: RouteState = {
  page: 'artikel',
  articleId: null,
  termId: null,
  articlesTab: 'artikel',
};

const glossaryListRoute: RouteState = {
  page: 'artikel',
  articleId: null,
  termId: null,
  articlesTab: 'istilah',
};

const articleDetailOne: RouteState = {
  page: 'artikel',
  articleId: 'empat-pilar-literasi-digital',
  termId: null,
  articlesTab: 'artikel',
};

const articleDetailTwo: RouteState = {
  page: 'artikel',
  articleId: 'cek-fakta-saring-sebelum-sharing',
  termId: null,
  articlesTab: 'artikel',
};

const glossaryDetailOne: RouteState = {
  page: 'artikel',
  articleId: null,
  termId: 'phishing',
  articlesTab: 'istilah',
};

const glossaryDetailTwo: RouteState = {
  page: 'artikel',
  articleId: null,
  termId: 'doxing',
  articlesTab: 'istilah',
};

const ethicsRoute: RouteState = {
  page: 'etika',
  articleId: null,
  termId: null,
  articlesTab: 'artikel',
};

const quizRoute: RouteState = {
  page: 'kuis',
  articleId: null,
  termId: null,
  articlesTab: 'artikel',
};

test('getPageIndex follows canonical nav order', () => {
  assert.equal(getPageIndex('beranda'), 0);
  assert.equal(getPageIndex('artikel'), 1);
  assert.equal(getPageIndex('etika'), 2);
  assert.equal(getPageIndex('kuis'), 3);
});

test('getRouteTransitionKey keeps list tabs shared while isolating detail views', () => {
  assert.equal(getRouteTransitionKey(homeRoute), 'beranda');
  assert.equal(getRouteTransitionKey(articlesListRoute), 'artikel-list');
  assert.equal(getRouteTransitionKey(glossaryListRoute), 'artikel-list');
  assert.equal(
    getRouteTransitionKey(articleDetailOne),
    'artikel-detail:empat-pilar-literasi-digital'
  );
  assert.equal(
    getRouteTransitionKey(glossaryDetailOne),
    'istilah-detail:phishing'
  );
  assert.equal(getRouteTransitionKey(ethicsRoute), 'etika');
  assert.equal(getRouteTransitionKey(quizRoute), 'kuis');
});

test('isDetailRoute distinguishes article and glossary detail pages', () => {
  assert.equal(isDetailRoute(homeRoute), false);
  assert.equal(isDetailRoute(articlesListRoute), false);
  assert.equal(isDetailRoute(glossaryListRoute), false);
  assert.equal(isDetailRoute(articleDetailOne), true);
  assert.equal(isDetailRoute(glossaryDetailOne), true);
});

test('computePageTransition computes directional lateral moves between top-level pages', () => {
  assert.deepEqual(computePageTransition(homeRoute, articlesListRoute), {
    kind: 'lateral',
    direction: 1,
  });
  assert.deepEqual(computePageTransition(homeRoute, quizRoute), {
    kind: 'lateral',
    direction: 1,
  });
  assert.deepEqual(computePageTransition(quizRoute, ethicsRoute), {
    kind: 'lateral',
    direction: -1,
  });
  assert.deepEqual(computePageTransition(ethicsRoute, homeRoute), {
    kind: 'lateral',
    direction: -1,
  });
});

test('computePageTransition returns none when switching tabs inside ArticlesView', () => {
  assert.deepEqual(computePageTransition(articlesListRoute, glossaryListRoute), {
    kind: 'none',
    direction: 0,
  });
});

test('computePageTransition handles drill-in, drill-out, and cross-detail transitions', () => {
  assert.deepEqual(computePageTransition(articlesListRoute, articleDetailOne), {
    kind: 'drill-in',
    direction: 1,
  });
  assert.deepEqual(computePageTransition(glossaryListRoute, glossaryDetailOne), {
    kind: 'drill-in',
    direction: 1,
  });
  assert.deepEqual(computePageTransition(articleDetailOne, articlesListRoute), {
    kind: 'drill-out',
    direction: -1,
  });
  assert.deepEqual(computePageTransition(glossaryDetailOne, glossaryListRoute), {
    kind: 'drill-out',
    direction: -1,
  });
  assert.deepEqual(computePageTransition(articleDetailOne, articleDetailTwo), {
    kind: 'cross-detail',
    direction: 1,
  });
  assert.deepEqual(computePageTransition(glossaryDetailOne, glossaryDetailTwo), {
    kind: 'cross-detail',
    direction: 1,
  });
});

test('computePageTransition handles jumping from a detail page to another main section', () => {
  assert.deepEqual(computePageTransition(articleDetailOne, homeRoute), {
    kind: 'lateral',
    direction: -1,
  });
  assert.deepEqual(computePageTransition(articleDetailOne, ethicsRoute), {
    kind: 'lateral',
    direction: 1,
  });
});
