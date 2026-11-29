import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getHighScoreStorageKey,
  loadHighScore,
  loadLastPlayerName,
  loadLeaderboard,
  loadRecentQuestionIds,
  MAX_LEADERBOARD_ENTRIES,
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
  assert.equal(loadHighScore(20, storage), null);

  storage.setItem(getHighScoreStorageKey(20), 'bukan-angka');
  assert.equal(loadHighScore(20, storage), null);

  storage.setItem(getHighScoreStorageKey(20), '-2');
  assert.equal(loadHighScore(20, storage), null);
});

test('saveHighScore stores scores independently per quiz mode (10, 15, 20)', () => {
  const storage = createMemoryStorage();

  assert.deepEqual(saveHighScore(8, 10, storage), {
    highScore: 8,
    isNewRecord: true,
  });
  assert.deepEqual(saveHighScore(13, 15, storage), {
    highScore: 13,
    isNewRecord: true,
  });
  assert.deepEqual(saveHighScore(18, 20, storage), {
    highScore: 18,
    isNewRecord: true,
  });

  assert.equal(loadHighScore(10, storage), 8);
  assert.equal(loadHighScore(15, storage), 13);
  assert.equal(loadHighScore(20, storage), 18);

  // Lower or equal score does not overwrite high score
  assert.deepEqual(saveHighScore(6, 10, storage), {
    highScore: 8,
    isNewRecord: false,
  });
  assert.deepEqual(saveHighScore(8, 10, storage), {
    highScore: 8,
    isNewRecord: false,
  });
  assert.deepEqual(saveHighScore(10, 10, storage), {
    highScore: 10,
    isNewRecord: true,
  });
});

test('recordLeaderboardEntry persists and ranks players by highest score then fastest duration', () => {
  const storage = createMemoryStorage();
  assert.deepEqual(loadLeaderboard(10, storage), []);

  const first = recordLeaderboardEntry(
    {
      playerName: '  Rizky   Pratama  ',
      score: 7,
      totalQuestions: 10,
      percentage: 70,
      durationSeconds: 65,
    },
    10,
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
    10,
    storage
  );
  assert.equal(second.rank, 1);

  // Same score as Rizky (7/10) but faster (42s < 65s) -> ranks above Rizky
  const third = recordLeaderboardEntry(
    {
      playerName: 'Budi',
      score: 7,
      totalQuestions: 10,
      percentage: 70,
      durationSeconds: 42,
    },
    10,
    storage
  );
  assert.equal(third.rank, 2);

  const loaded = loadLeaderboard(10, storage);
  assert.deepEqual(
    loaded.map((e) => e.playerName),
    ['Nadia Putri', 'Budi', 'Rizky Pratama']
  );
});

test('recordLeaderboardEntry updates on higher score OR same score with faster duration without duplicates', () => {
  const storage = createMemoryStorage();

  const first = recordLeaderboardEntry(
    {
      deviceId: 'dev-1',
      playerName: 'Alya Rahma',
      score: 15,
      totalQuestions: 15,
      percentage: 100,
      durationSeconds: 50,
    },
    15,
    storage
  );
  assert.equal(first.status, 'created');
  assert.equal(first.entries.length, 1);

  // Lower score on same device -> ignored
  const lower = recordLeaderboardEntry(
    {
      deviceId: 'dev-1',
      playerName: 'Alya Rahma',
      score: 12,
      totalQuestions: 15,
      percentage: 80,
      durationSeconds: 20,
    },
    15,
    storage
  );
  assert.equal(lower.status, 'not-improved');
  assert.equal(lower.entries.length, 1);
  assert.equal(lower.entries[0].score, 15);

  // Equal score but slower duration -> ignored
  const equalSlower = recordLeaderboardEntry(
    {
      deviceId: 'dev-1',
      playerName: 'Alya Rahma',
      score: 15,
      totalQuestions: 15,
      percentage: 100,
      durationSeconds: 60,
    },
    15,
    storage
  );
  assert.equal(equalSlower.status, 'not-improved');
  assert.equal(equalSlower.entries[0].durationSeconds, 50);

  // Equal score with FASTER duration (38s < 50s) -> improved & replaced cleanly!
  const equalFaster = recordLeaderboardEntry(
    {
      deviceId: 'dev-1',
      playerName: 'Alya Rahma',
      score: 15,
      totalQuestions: 15,
      percentage: 100,
      durationSeconds: 38,
    },
    15,
    storage
  );
  assert.equal(equalFaster.status, 'improved');
  assert.equal(equalFaster.entries.length, 1);
  assert.equal(equalFaster.entries[0].durationSeconds, 38);
});

test('recordLeaderboardEntry enforces strict Top 10 cap and isolates modes 10, 15, and 20', () => {
  const storage = createMemoryStorage();

  for (let i = 1; i <= 14; i += 1) {
    recordLeaderboardEntry(
      {
        deviceId: `dev-${i}`,
        playerName: `Peserta ${i}`,
        score: Math.min(20, i + 6),
        totalQuestions: 20,
        percentage: Math.min(100, (i + 6) * 5),
        durationSeconds: 100 - i,
      },
      20,
      storage
    );
  }

  recordLeaderboardEntry(
    {
      deviceId: 'dev-ten',
      playerName: 'Khusus 10',
      score: 10,
      totalQuestions: 10,
      percentage: 100,
      durationSeconds: 25,
    },
    10,
    storage
  );

  assert.equal(loadLeaderboard(20, storage).length, MAX_LEADERBOARD_ENTRIES);
  assert.equal(loadLeaderboard(10, storage).length, 1);
  assert.equal(loadLeaderboard(15, storage).length, 0);

  // Resetting mode 20 does not touch mode 10
  resetLeaderboard(20, storage);
  assert.equal(loadLeaderboard(20, storage).length, 0);
  assert.equal(loadLeaderboard(10, storage).length, 1);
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
  assert.equal(loadHighScore(20, null), null);
  assert.deepEqual(saveHighScore(8, 20, null), {
    highScore: 8,
    isNewRecord: true,
  });
  assert.deepEqual(loadLeaderboard(20, null), []);

  const brokenStorage: StorageLike = {
    getItem: () => {
      throw new Error('blocked');
    },
    setItem: () => {
      throw new Error('blocked');
    },
  };
  assert.equal(loadHighScore(20, brokenStorage), null);
  assert.deepEqual(saveHighScore(8, 20, brokenStorage), {
    highScore: 8,
    isNewRecord: true,
  });
  assert.deepEqual(loadLeaderboard(20, brokenStorage), []);
  assert.deepEqual(loadRecentQuestionIds(brokenStorage), []);
  assert.equal(loadLastPlayerName(brokenStorage), '');
});
