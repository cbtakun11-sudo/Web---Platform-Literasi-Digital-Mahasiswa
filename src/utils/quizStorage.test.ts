import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HIGH_SCORE_STORAGE_KEY,
  loadHighScore,
  loadLastPlayerName,
  loadLeaderboard,
  loadRecentQuestionIds,
  recordLeaderboardEntry,
  resetLeaderboard,
  saveHighScore,
  saveLastPlayerName,
  saveRecentQuestionIds,
  type StorageLike,
} from './quizStorage';

function createMemoryStorage(): StorageLike {
  const store = new Map<string, string>();
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
  };
}

test('loadHighScore returns null when storage is empty or invalid', () => {
  const storage = createMemoryStorage();
  assert.equal(loadHighScore(storage), null);

  storage.setItem(HIGH_SCORE_STORAGE_KEY, 'bukan-angka');
  assert.equal(loadHighScore(storage), null);

  storage.setItem(HIGH_SCORE_STORAGE_KEY, '-2');
  assert.equal(loadHighScore(storage), null);
});

test('saveHighScore stores first score and updates only when beaten', () => {
  const storage = createMemoryStorage();

  const first = saveHighScore(6, storage);
  assert.deepEqual(first, { highScore: 6, isNewRecord: true });
  assert.equal(loadHighScore(storage), 6);

  const lower = saveHighScore(4, storage);
  assert.deepEqual(lower, { highScore: 6, isNewRecord: false });
  assert.equal(loadHighScore(storage), 6);

  const equal = saveHighScore(6, storage);
  assert.deepEqual(equal, { highScore: 6, isNewRecord: false });

  const higher = saveHighScore(9, storage);
  assert.deepEqual(higher, { highScore: 9, isNewRecord: true });
  assert.equal(loadHighScore(storage), 9);
});

test('recordLeaderboardEntry persists and ranks players by score then duration', () => {
  const storage = createMemoryStorage();
  assert.deepEqual(loadLeaderboard(storage), []);

  const first = recordLeaderboardEntry(
    {
      playerName: '  Rizky   Pratama  ',
      score: 7,
      totalQuestions: 10,
      percentage: 70,
      durationSeconds: 65,
    },
    storage
  );
  assert.equal(first.rank, 1);
  assert.equal(first.entry.playerName, 'Rizky Pratama');

  const second = recordLeaderboardEntry(
    {
      playerName: 'Nadia Putri',
      score: 10,
      totalQuestions: 10,
      percentage: 100,
      durationSeconds: 58,
    },
    storage
  );
  assert.equal(second.rank, 1);

  const third = recordLeaderboardEntry(
    {
      playerName: 'Budi',
      score: 7,
      totalQuestions: 10,
      percentage: 70,
      durationSeconds: 42,
    },
    storage
  );
  assert.equal(third.rank, 2);

  const loaded = loadLeaderboard(storage);
  assert.deepEqual(
    loaded.map((e) => e.playerName),
    ['Nadia Putri', 'Budi', 'Rizky Pratama']
  );
});

test('recordLeaderboardEntry ignores lower or equal scores for same name or device and only updates when strictly higher', () => {
  const storage = createMemoryStorage();

  const first = recordLeaderboardEntry(
    {
      deviceId: 'dev-1',
      playerName: 'Alya Rahma',
      score: 7,
      totalQuestions: 10,
      percentage: 70,
      durationSeconds: 50,
    },
    storage
  );
  assert.equal(first.status, 'created');
  assert.equal(first.entries.length, 1);

  // Lower score on same device -> ignored, no duplicate
  const lowerSameDevice = recordLeaderboardEntry(
    {
      deviceId: 'dev-1',
      playerName: 'Alya Rahma',
      score: 5,
      totalQuestions: 10,
      percentage: 50,
      durationSeconds: 30,
    },
    storage
  );
  assert.equal(lowerSameDevice.status, 'not-improved');
  assert.equal(lowerSameDevice.entries.length, 1);
  assert.equal(lowerSameDevice.entries[0].score, 7);

  // Equal score with different casing/spacing -> ignored, no duplicate
  const equalSameName = recordLeaderboardEntry(
    {
      deviceId: 'dev-other',
      playerName: '  alya   rahma ',
      score: 7,
      totalQuestions: 10,
      percentage: 70,
      durationSeconds: 20,
    },
    storage
  );
  assert.equal(equalSameName.status, 'not-improved');
  assert.equal(equalSameName.entries.length, 1);
  assert.equal(equalSameName.entries[0].score, 7);

  // Strictly higher score -> replaces older entry cleanly without duplicating
  const higher = recordLeaderboardEntry(
    {
      deviceId: 'dev-1',
      playerName: 'Alya Rahma',
      score: 9,
      totalQuestions: 10,
      percentage: 90,
      durationSeconds: 45,
    },
    storage
  );
  assert.equal(higher.status, 'improved');
  assert.equal(higher.entries.length, 1);
  assert.equal(higher.entries[0].score, 9);
  assert.equal(loadLeaderboard(storage).length, 1);
});

test('recent question IDs and player name persist cleanly', () => {
  const storage = createMemoryStorage();
  assert.deepEqual(loadRecentQuestionIds(storage), []);
  assert.equal(loadLastPlayerName(storage), '');

  saveRecentQuestionIds(['q-art01-1', 'q-term-phishing'], storage);
  saveLastPlayerName('  Siti Rahma  ', storage);

  assert.deepEqual(loadRecentQuestionIds(storage), [
    'q-art01-1',
    'q-term-phishing',
  ]);
  assert.equal(loadLastPlayerName(storage), 'Siti Rahma');
});

test('storage helpers tolerate null or throwing storage', () => {
  assert.equal(loadHighScore(null), null);
  assert.deepEqual(saveHighScore(8, null), { highScore: 8, isNewRecord: true });
  assert.deepEqual(loadLeaderboard(null), []);

  const brokenStorage: StorageLike = {
    getItem: () => {
      throw new Error('blocked');
    },
    setItem: () => {
      throw new Error('blocked');
    },
  };
  assert.equal(loadHighScore(brokenStorage), null);
  assert.deepEqual(saveHighScore(8, brokenStorage), {
    highScore: 8,
    isNewRecord: true,
  });
  assert.deepEqual(loadLeaderboard(brokenStorage), []);
  assert.deepEqual(loadRecentQuestionIds(brokenStorage), []);
  assert.equal(loadLastPlayerName(brokenStorage), '');
});

test('resetLeaderboard wipes leaderboard entries, high score, and legacy keys', () => {
  const storage = createMemoryStorage();
  saveHighScore(9, storage);
  recordLeaderboardEntry(
    {
      deviceId: 'dev-reset',
      playerName: 'Nadia',
      score: 9,
      totalQuestions: 10,
      percentage: 90,
      durationSeconds: 40,
    },
    storage
  );
  assert.equal(loadHighScore(storage), 9);
  assert.equal(loadLeaderboard(storage).length, 1);

  resetLeaderboard(storage);
  assert.equal(loadHighScore(storage), null);
  assert.deepEqual(loadLeaderboard(storage), []);
});
