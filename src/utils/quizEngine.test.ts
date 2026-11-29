import test from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTIONS } from '../data/kuis';
import { ARTICLES } from '../data/artikel';
import { GLOSSARY_TERMS } from '../data/istilah';
import {
  buildUpdatedRecentIds,
  computeRankScore,
  evaluateQuiz,
  formatDuration,
  getScoreFeedback,
  isBetterScore,
  isQuizComplete,
  QUIZ_MODE_OPTIONS,
  QUIZ_SESSION_LENGTH,
  selectRandomQuestions,
  shuffleItems,
  sortLeaderboard,
} from './quizEngine';
import type { LeaderboardEntry } from '../types/literacy';

function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

test('ARTICLES exports 10 trustworthy articles each with valid https reference sources', () => {
  assert.equal(ARTICLES.length, 10);
  const articleIds = new Set(ARTICLES.map((a) => a.id));
  assert.equal(articleIds.size, 10);

  for (const article of ARTICLES) {
    assert.ok(!article.title.includes('CONTOH'));
    assert.ok(!article.summary.includes('CONTOH'));
    assert.ok(article.paragraphs.length >= 3);
    assert.ok(article.sources.length >= 2);
    for (const source of article.sources) {
      assert.ok(source.url.startsWith('https://'), `Invalid URL: ${source.url}`);
      assert.ok(source.title.trim().length > 0);
      assert.ok(source.publisher.trim().length > 0);
    }
  }
});

test('QUIZ_QUESTIONS draws 40 article, 30 glossary, and 20 ethics questions for 90 total', () => {
  assert.equal(QUIZ_SESSION_LENGTH, 20);
  assert.equal(QUIZ_QUESTIONS.length, 90);

  const ids = new Set(QUIZ_QUESTIONS.map((q) => q.id));
  assert.equal(ids.size, 90);

  const articleIds = new Set(ARTICLES.map((a) => a.id));
  const glossaryIds = new Set(GLOSSARY_TERMS.map((g) => g.id));
  const validEthicsIds = new Set([
    'sila-1',
    'sila-2',
    'sila-3',
    'sila-4',
    'sila-5',
    'hak-1',
    'hak-2',
    'hak-3',
    'kewajiban-1',
    'kewajiban-2',
    'kewajiban-3',
  ]);

  const perArticleCounts = new Map<string, number>();
  const perGlossaryCounts = new Map<string, number>();
  const perEthicsCounts = new Map<string, number>();

  for (const q of QUIZ_QUESTIONS) {
    assert.ok(!q.question.includes('CONTOH'));
    assert.ok(!q.explanation.includes('CONTOH'));
    assert.ok(
      q.options.some((opt) => opt.id === q.correctOptionId),
      `Missing correct option for ${q.id}`
    );
    if (q.type === 'true-false') {
      assert.deepEqual(
        q.options.map((opt) => opt.label),
        ['Benar', 'Salah'],
        `True/false options for ${q.id} should be strictly Benar and Salah`
      );
    }

    if (q.sourceKind === 'artikel') {
      assert.ok(articleIds.has(q.sourceId), `Unknown article sourceId: ${q.sourceId}`);
      perArticleCounts.set(q.sourceId, (perArticleCounts.get(q.sourceId) ?? 0) + 1);
    } else if (q.sourceKind === 'istilah') {
      assert.ok(glossaryIds.has(q.sourceId), `Unknown glossary sourceId: ${q.sourceId}`);
      perGlossaryCounts.set(q.sourceId, (perGlossaryCounts.get(q.sourceId) ?? 0) + 1);
    } else {
      assert.equal(q.sourceKind, 'etika');
      assert.ok(validEthicsIds.has(q.sourceId), `Unknown ethics sourceId: ${q.sourceId}`);
      perEthicsCounts.set(q.sourceId, (perEthicsCounts.get(q.sourceId) ?? 0) + 1);
    }
  }

  // Every single one of the 10 articles has 4 questions
  for (const article of ARTICLES) {
    assert.equal(
      perArticleCounts.get(article.id),
      4,
      `Expected 4 questions for article ${article.id}`
    );
  }

  // Every single one of the 10 glossary terms has 3 questions
  for (const term of GLOSSARY_TERMS) {
    assert.equal(
      perGlossaryCounts.get(term.id),
      3,
      `Expected 3 questions for glossary term ${term.id}`
    );
  }

  // Every Sila, Right, and Duty from Etika Digital & Pancasila is covered (20 total)
  const ethicsTotal = [...perEthicsCounts.values()].reduce((acc, n) => acc + n, 0);
  assert.equal(ethicsTotal, 20);
  for (const ethicsId of validEthicsIds) {
    assert.ok(
      (perEthicsCounts.get(ethicsId) ?? 0) >= 1,
      `Expected at least 1 question for ethics item ${ethicsId}`
    );
  }
});

test('selectRandomQuestions + buildUpdatedRecentIds serves 4 consecutive 20-question sessions with zero repeats', () => {
  const rng = createSeededRng(2026);
  let recentIds: string[] = [];
  const allSeen = new Set<string>();

  for (let session = 0; session < 4; session += 1) {
    const drawn = selectRandomQuestions(
      QUIZ_QUESTIONS,
      QUIZ_SESSION_LENGTH,
      rng,
      recentIds
    );
    assert.equal(drawn.length, 20);

    for (const q of drawn) {
      assert.equal(
        allSeen.has(q.id),
        false,
        `Question ${q.id} repeated prematurely on session ${session + 1}`
      );
      allSeen.add(q.id);
    }

    recentIds = buildUpdatedRecentIds(
      recentIds,
      drawn.map((q) => q.id),
      QUIZ_QUESTIONS.length
    );
  }

  assert.equal(allSeen.size, 80);
});

test('different RNG seeds produce randomized question orders without mutating source pool', () => {
  const originalIds = QUIZ_QUESTIONS.map((q) => q.id);
  const firstRun = selectRandomQuestions(
    QUIZ_QUESTIONS,
    20,
    createSeededRng(7)
  ).map((q) => q.id);
  const secondRun = selectRandomQuestions(
    QUIZ_QUESTIONS,
    20,
    createSeededRng(99)
  ).map((q) => q.id);

  assert.notDeepEqual(firstRun, secondRun);
  assert.deepEqual(
    QUIZ_QUESTIONS.map((q) => q.id),
    originalIds
  );
});

test('shuffleItems handles empty and single-element arrays safely', () => {
  assert.deepEqual(shuffleItems([]), []);
  assert.deepEqual(shuffleItems(['tunggal']), ['tunggal']);
});

test('evaluateQuiz computes exact score, percentage, labels, and per-question review for 20 questions', () => {
  const questions = QUIZ_QUESTIONS.slice(0, 20);
  const answers: Record<string, string> = {};
  questions.forEach((q, idx) => {
    const wrongOption = q.options.find((opt) => opt.id !== q.correctOptionId)!;
    answers[q.id] = idx < 16 ? q.correctOptionId : wrongOption.id;
  });

  const result = evaluateQuiz(questions, answers);
  assert.equal(result.correctCount, 16);
  assert.equal(result.totalCount, 20);
  assert.equal(result.percentage, 80);
  assert.equal(result.reviews.length, 20);
  assert.equal(result.reviews[0].isCorrect, true);
  assert.equal(result.reviews[19].isCorrect, false);
  assert.ok(result.reviews[19].userOptionLabel !== result.reviews[19].correctOptionLabel);
  assert.equal(result.feedback.title, 'Hebat! Sangat Siap di Ruang Digital');
});

test('isQuizComplete returns false until all 20 questions are answered', () => {
  const questions = QUIZ_QUESTIONS.slice(0, 20);
  const partial: Record<string, string> = {
    [questions[0].id]: questions[0].correctOptionId,
  };
  assert.equal(isQuizComplete(questions, partial), false);

  const complete: Record<string, string> = {};
  for (const q of questions) {
    complete[q.id] = q.correctOptionId;
  }
  assert.equal(isQuizComplete(questions, complete), true);
});

test('sortLeaderboard ranks by highest score first then fastest completion time', () => {
  const unsorted: LeaderboardEntry[] = [
    {
      id: 'a',
      playerName: 'Andi',
      score: 16,
      totalQuestions: 20,
      percentage: 80,
      durationSeconds: 70,
      completedAt: '2026-11-28T10:00:00.000Z',
    },
    {
      id: 'b',
      playerName: 'Citra',
      score: 20,
      totalQuestions: 20,
      percentage: 100,
      durationSeconds: 90,
      completedAt: '2026-11-28T10:01:00.000Z',
    },
    {
      id: 'c',
      playerName: 'Budi',
      score: 16,
      totalQuestions: 20,
      percentage: 80,
      durationSeconds: 50,
      completedAt: '2026-11-28T10:02:00.000Z',
    },
  ];

  const sorted = sortLeaderboard(unsorted);
  assert.deepEqual(
    sorted.map((entry) => entry.playerName),
    ['Citra', 'Budi', 'Andi']
  );
});

test('getScoreFeedback covers all score bands in ID and EN and formatDuration formats mm:ss', () => {
  assert.equal(getScoreFeedback(20, 20, 'id').title, 'Sempurna & Sangat Teliti!');
  assert.ok(getScoreFeedback(20, 20, 'id').summary.includes('20'));
  assert.equal(getScoreFeedback(16, 20, 'id').title, 'Hebat! Sangat Siap di Ruang Digital');
  assert.equal(getScoreFeedback(12, 20, 'id').title, 'Cukup Baik, Terus Berlatih');
  assert.equal(getScoreFeedback(6, 20, 'id').title, 'Ayo Pelajari Lagi Bersama');
  assert.equal(getScoreFeedback(20, 20, 'en').title, 'Perfect & Sharp!');
  assert.ok(getScoreFeedback(20, 20, 'en').summary.includes('20'));
  assert.equal(getScoreFeedback(16, 20, 'en').title, 'Great Job! Digital-Ready');
  assert.equal(formatDuration(0), '00:00');
  assert.equal(formatDuration(75), '01:15');
});

test('computeRankScore and isBetterScore break tied scores by fastest completion time', () => {
  assert.deepEqual(QUIZ_MODE_OPTIONS, [10, 15, 20]);

  // Higher score always produces higher rankScore regardless of time
  assert.ok(computeRankScore(15, 300) > computeRankScore(14, 10));

  // Same score: faster duration produces strictly higher rankScore
  assert.ok(computeRankScore(20, 45) > computeRankScore(20, 62));

  // isBetterScore checks score first, then strictly faster time
  assert.equal(
    isBetterScore({ score: 15, durationSeconds: 90 }, { score: 14, durationSeconds: 20 }),
    true
  );
  assert.equal(
    isBetterScore({ score: 15, durationSeconds: 40 }, { score: 15, durationSeconds: 55 }),
    true
  );
  assert.equal(
    isBetterScore({ score: 15, durationSeconds: 55 }, { score: 15, durationSeconds: 55 }),
    false
  );
  assert.equal(
    isBetterScore({ score: 15, durationSeconds: 70 }, { score: 15, durationSeconds: 55 }),
    false
  );
});

test('selectRandomQuestions draws exact counts for 10, 15, and 20 question modes', () => {
  for (const mode of QUIZ_MODE_OPTIONS) {
    const drawn = selectRandomQuestions(QUIZ_QUESTIONS, mode, createSeededRng(mode));
    assert.equal(drawn.length, mode);
    assert.equal(new Set(drawn.map((q) => q.id)).size, mode);
  }
});

test('English datasets mirror Indonesian IDs and counts across articles, glossary, ethics, and quiz', async () => {
  const { ARTICLES_EN } = await import('../data/i18n/artikelEn');
  const { GLOSSARY_TERMS_EN } = await import('../data/i18n/istilahEn');
  const {
    PANCASILA_PRINCIPLES_EN,
    CITIZEN_RIGHTS_EN,
    CITIZEN_DUTIES_EN,
  } = await import('../data/i18n/etikaEn');
  const { QUIZ_QUESTIONS_EN } = await import('../data/i18n/kuisEn');

  assert.deepEqual(
    ARTICLES_EN.map((a) => a.id),
    ARTICLES.map((a) => a.id)
  );
  assert.deepEqual(
    GLOSSARY_TERMS_EN.map((g) => g.id),
    GLOSSARY_TERMS.map((g) => g.id)
  );
  assert.equal(PANCASILA_PRINCIPLES_EN.length, 5);
  assert.equal(CITIZEN_RIGHTS_EN.length, 3);
  assert.equal(CITIZEN_DUTIES_EN.length, 3);
  assert.deepEqual(
    QUIZ_QUESTIONS_EN.map((q) => q.id),
    QUIZ_QUESTIONS.map((q) => q.id)
  );

  for (const q of QUIZ_QUESTIONS_EN) {
    if (q.type === 'true-false') {
      assert.deepEqual(
        q.options.map((opt) => opt.label),
        ['True', 'False'],
        `English true/false labels for ${q.id} should be strictly True and False`
      );
    }
  }

  for (const term of [...GLOSSARY_TERMS, ...GLOSSARY_TERMS_EN]) {
    assert.ok(term.overview.length >= 2, `Expected rich overview for ${term.id}`);
    assert.ok(term.variants.length >= 2, `Expected variants for ${term.id}`);
    assert.ok(term.realCases.length >= 2, `Expected realCases for ${term.id}`);
    assert.ok(term.sources.length >= 2, `Expected >=2 official sources for ${term.id}`);
    for (const source of term.sources) {
      assert.ok(source.url.startsWith('https://'), `Invalid glossary URL: ${source.url}`);
    }
  }
});
