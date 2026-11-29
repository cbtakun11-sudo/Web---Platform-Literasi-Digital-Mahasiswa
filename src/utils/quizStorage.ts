import type {
  LeaderboardEntry,
  LeaderboardRecordStatus,
  QuizMode,
} from '../types/literacy';
import {
  computeRankScore,
  isBetterScore,
  QUIZ_SESSION_LENGTH,
  sortLeaderboard,
} from './quizEngine';

export const RECENT_QUESTIONS_STORAGE_KEY = 'pldm_quiz_recent_questions_v2';
export const PLAYER_NAME_STORAGE_KEY = 'pldm_quiz_last_player_name_v1';

// Batas maksimum data yang disimpan & ditampilkan di setiap papan skor (Top 10)
export const MAX_LEADERBOARD_ENTRIES = 10;

// Kunci penyimpanan per mode kuis (10, 15, atau 20 soal)
export function getLeaderboardStorageKey(mode: QuizMode = QUIZ_SESSION_LENGTH): string {
  return `pldm_quiz_leaderboard_v3_${mode}`;
}

export function getHighScoreStorageKey(mode: QuizMode = QUIZ_SESSION_LENGTH): string {
  return `pldm_quiz_high_score_v4_${mode}`;
}

// Ekspor konstanta default (mode 20 soal) untuk kompatibilitas
export const HIGH_SCORE_STORAGE_KEY = getHighScoreStorageKey(QUIZ_SESSION_LENGTH);
export const LEADERBOARD_STORAGE_KEY = getLeaderboardStorageKey(QUIZ_SESSION_LENGTH);

const LEGACY_KEYS = [
  'pldm_quiz_high_score_v2',
  'pldm_quiz_high_score_v3',
  'pldm_quiz_leaderboard_v1',
  'pldm_quiz_leaderboard_v2',
];

export interface StorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem?: (key: string) => void;
}

function getDefaultStorage(): StorageLike | null {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function normalizeNameKey(name: string): string {
  return name.trim().replace(/\s+/g, ' ').toLowerCase();
}

// Menghapus papan skor dan skor tertinggi untuk mode kuis tertentu di penyimpanan lokal
export function resetLeaderboard(
  mode: QuizMode = QUIZ_SESSION_LENGTH,
  storage: StorageLike | null = getDefaultStorage()
): void {
  if (!storage) {
    return;
  }
  const lbKey = getLeaderboardStorageKey(mode);
  const hsKey = getHighScoreStorageKey(mode);
  try {
    if (typeof storage.removeItem === 'function') {
      storage.removeItem(lbKey);
      storage.removeItem(hsKey);
      if (mode === QUIZ_SESSION_LENGTH) {
        for (const legacyKey of LEGACY_KEYS) {
          storage.removeItem(legacyKey);
        }
      }
    } else {
      storage.setItem(lbKey, '[]');
      storage.setItem(hsKey, '');
    }
  } catch {
    // Abaikan error penyimpanan dengan aman
  }
}

// Membaca skor tertinggi untuk mode kuis tertentu dari localStorage
export function loadHighScore(
  mode: QuizMode = QUIZ_SESSION_LENGTH,
  storage: Pick<StorageLike, 'getItem'> | null = getDefaultStorage()
): number | null {
  if (!storage) {
    return null;
  }
  try {
    const raw = storage.getItem(getHighScoreStorageKey(mode));
    if (raw === null) {
      return null;
    }
    const parsed = Number.parseInt(raw, 10);
    if (!Number.isFinite(parsed) || parsed < 0) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

// Menyimpan skor tertinggi per mode ke localStorage jika skor baru mengalahkan rekor sebelumnya
export function saveHighScore(
  score: number,
  mode: QuizMode = QUIZ_SESSION_LENGTH,
  storage: StorageLike | null = getDefaultStorage()
): { highScore: number; isNewRecord: boolean } {
  const safeScore = Math.max(0, Math.floor(score));
  const previous = loadHighScore(mode, storage);

  if (previous === null || safeScore > previous) {
    if (storage) {
      try {
        storage.setItem(getHighScoreStorageKey(mode), String(safeScore));
      } catch {
        // Abaikan error kuota atau mode privat browser
      }
    }
    return {
      highScore: safeScore,
      isNewRecord: true,
    };
  }

  return {
    highScore: previous,
    isNewRecord: false,
  };
}

function isValidLeaderboardEntry(value: unknown): value is LeaderboardEntry {
  if (!value || typeof value !== 'object') {
    return false;
  }
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === 'string' &&
    typeof item.playerName === 'string' &&
    item.playerName.trim().length > 0 &&
    typeof item.score === 'number' &&
    Number.isFinite(item.score) &&
    typeof item.totalQuestions === 'number' &&
    Number.isFinite(item.totalQuestions) &&
    item.totalQuestions > 0 &&
    typeof item.percentage === 'number' &&
    Number.isFinite(item.percentage) &&
    typeof item.durationSeconds === 'number' &&
    Number.isFinite(item.durationSeconds) &&
    typeof item.completedAt === 'string'
  );
}

// Memuat Top 10 papan skor terurut untuk mode kuis tertentu dari localStorage
export function loadLeaderboard(
  mode: QuizMode = QUIZ_SESSION_LENGTH,
  storage: Pick<StorageLike, 'getItem'> | null = getDefaultStorage()
): LeaderboardEntry[] {
  if (!storage) {
    return [];
  }
  try {
    const raw = storage.getItem(getLeaderboardStorageKey(mode));
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return sortLeaderboard(parsed.filter(isValidLeaderboardEntry)).slice(
      0,
      MAX_LEADERBOARD_ENTRIES
    );
  } catch {
    return [];
  }
}

// Menyimpan salinan Top 10 papan skor (misalnya hasil sinkronisasi cloud) ke cache lokal
export function saveLeaderboardCache(
  entries: readonly LeaderboardEntry[],
  mode: QuizMode = QUIZ_SESSION_LENGTH,
  storage: StorageLike | null = getDefaultStorage()
): void {
  if (!storage) {
    return;
  }
  try {
    const trimmed = sortLeaderboard(entries).slice(0, MAX_LEADERBOARD_ENTRIES);
    storage.setItem(getLeaderboardStorageKey(mode), JSON.stringify(trimmed));
  } catch {
    // Abaikan error penyimpanan lokal
  }
}

// Mencatat hasil kuis ke papan skor per mode tanpa duplikasi nama/perangkat:
// data diperbarui jika skor lebih tinggi ATAU skor sama dengan waktu lebih cepat
export function recordLeaderboardEntry(
  input: Omit<LeaderboardEntry, 'id' | 'completedAt' | 'rankScore' | 'mode'>,
  mode: QuizMode = QUIZ_SESSION_LENGTH,
  storage: StorageLike | null = getDefaultStorage()
): {
  entries: LeaderboardEntry[];
  entry: LeaderboardEntry;
  rank: number | null;
  status: LeaderboardRecordStatus;
  previousEntry: LeaderboardEntry | null;
} {
  const cleanName = input.playerName.trim().replace(/\s+/g, ' ').slice(0, 40);
  const safeName = cleanName || 'Peserta';
  const normalizedTargetName = normalizeNameKey(safeName);
  const safeScore = Math.max(0, Math.min(mode, Math.floor(input.score)));
  const safeDuration = Math.max(1, Math.floor(input.durationSeconds));

  const existing = loadLeaderboard(mode, storage);
  const existingIndex = existing.findIndex((item) => {
    const sameDevice =
      Boolean(input.deviceId) &&
      Boolean(item.deviceId) &&
      item.deviceId === input.deviceId;
    const sameName = normalizeNameKey(item.playerName) === normalizedTargetName;
    return sameDevice || sameName;
  });

  const previousEntry = existingIndex >= 0 ? existing[existingIndex] : null;

  if (
    previousEntry &&
    !isBetterScore(
      { score: safeScore, durationSeconds: safeDuration },
      {
        score: previousEntry.score,
        durationSeconds: previousEntry.durationSeconds,
      }
    )
  ) {
    return {
      entries: existing,
      entry: previousEntry,
      rank: existingIndex + 1,
      status: 'not-improved',
      previousEntry,
    };
  }

  const entry: LeaderboardEntry = {
    id:
      previousEntry?.id ??
      `lb-${mode}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    deviceId: input.deviceId,
    playerName: safeName,
    score: safeScore,
    totalQuestions: mode,
    percentage: Math.max(0, Math.min(100, Math.round((safeScore / mode) * 100))),
    durationSeconds: safeDuration,
    rankScore: computeRankScore(safeScore, safeDuration),
    mode,
    completedAt: new Date().toISOString(),
  };

  const withoutPrevious =
    existingIndex >= 0
      ? existing.filter((_, idx) => idx !== existingIndex)
      : existing;

  const updated = sortLeaderboard([...withoutPrevious, entry]).slice(
    0,
    MAX_LEADERBOARD_ENTRIES
  );

  if (storage) {
    try {
      storage.setItem(getLeaderboardStorageKey(mode), JSON.stringify(updated));
    } catch {
      // Abaikan error kuota penyimpanan
    }
  }

  const foundIndex = updated.findIndex((item) => item.id === entry.id);

  return {
    entries: updated,
    entry,
    rank: foundIndex >= 0 ? foundIndex + 1 : null,
    status: previousEntry ? 'improved' : 'created',
    previousEntry,
  };
}

// Memuat riwayat ID soal yang baru muncul agar tidak berulang berturut-turut
export function loadRecentQuestionIds(
  storage: Pick<StorageLike, 'getItem'> | null = getDefaultStorage()
): string[] {
  if (!storage) {
    return [];
  }
  try {
    const raw = storage.getItem(RECENT_QUESTIONS_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}

// Menyimpan riwayat ID soal ke localStorage
export function saveRecentQuestionIds(
  ids: readonly string[],
  storage: StorageLike | null = getDefaultStorage()
): void {
  if (!storage) {
    return;
  }
  try {
    storage.setItem(RECENT_QUESTIONS_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Abaikan error kuota penyimpanan
  }
}

// Membaca nama peserta terakhir
export function loadLastPlayerName(
  storage: Pick<StorageLike, 'getItem'> | null = getDefaultStorage()
): string {
  if (!storage) {
    return '';
  }
  try {
    const raw = storage.getItem(PLAYER_NAME_STORAGE_KEY);
    return typeof raw === 'string' ? raw.trim() : '';
  } catch {
    return '';
  }
}

// Menyimpan nama peserta terakhir
export function saveLastPlayerName(
  name: string,
  storage: StorageLike | null = getDefaultStorage()
): void {
  if (!storage) {
    return;
  }
  try {
    storage.setItem(PLAYER_NAME_STORAGE_KEY, name.trim().slice(0, 40));
  } catch {
    // Abaikan error kuota penyimpanan
  }
}
