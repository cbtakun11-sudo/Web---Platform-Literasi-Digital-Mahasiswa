import type {
  LeaderboardEntry,
  LeaderboardRecordStatus,
} from '../types/literacy';
import { sortLeaderboard } from './quizEngine';

export const HIGH_SCORE_STORAGE_KEY = 'pldm_quiz_high_score_v3';
export const LEADERBOARD_STORAGE_KEY = 'pldm_quiz_leaderboard_v2';
export const RECENT_QUESTIONS_STORAGE_KEY = 'pldm_quiz_recent_questions_v2';
export const PLAYER_NAME_STORAGE_KEY = 'pldm_quiz_last_player_name_v1';

const LEGACY_KEYS = ['pldm_quiz_high_score_v2', 'pldm_quiz_leaderboard_v1'];
const MAX_LEADERBOARD_ENTRIES = 20;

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

/**
 * Resets both the leaderboard and saved high score cleanly.
 */
export function resetLeaderboard(
  storage: StorageLike | null = getDefaultStorage()
): void {
  if (!storage) {
    return;
  }
  try {
    if (typeof storage.removeItem === 'function') {
      storage.removeItem(LEADERBOARD_STORAGE_KEY);
      storage.removeItem(HIGH_SCORE_STORAGE_KEY);
      for (const legacyKey of LEGACY_KEYS) {
        storage.removeItem(legacyKey);
      }
    } else {
      storage.setItem(LEADERBOARD_STORAGE_KEY, '[]');
      storage.setItem(HIGH_SCORE_STORAGE_KEY, '');
    }
  } catch {
    // Ignore storage errors gracefully
  }
}

function normalizeNameKey(name: string): string {
  return name.trim().replace(/\s+/g, ' ').toLowerCase();
}

/**
 * Reads the persisted highest quiz score from localStorage.
 * Returns null if no valid high score has been saved yet.
 */
export function loadHighScore(
  storage: Pick<StorageLike, 'getItem'> | null = getDefaultStorage()
): number | null {
  if (!storage) {
    return null;
  }
  try {
    const raw = storage.getItem(HIGH_SCORE_STORAGE_KEY);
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

// Menyimpan skor tertinggi ke localStorage jika skor baru mengalahkan rekor sebelumnya
export function saveHighScore(
  score: number,
  storage: StorageLike | null = getDefaultStorage()
): { highScore: number; isNewRecord: boolean } {
  const safeScore = Math.max(0, Math.floor(score));
  const previous = loadHighScore(storage);

  if (previous === null || safeScore > previous) {
    if (storage) {
      try {
        storage.setItem(HIGH_SCORE_STORAGE_KEY, String(safeScore));
      } catch {
        // Ignore quota or privacy-mode storage errors gracefully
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

/**
 * Loads and returns the sorted leaderboard from localStorage.
 */
export function loadLeaderboard(
  storage: Pick<StorageLike, 'getItem'> | null = getDefaultStorage()
): LeaderboardEntry[] {
  if (!storage) {
    return [];
  }
  try {
    const raw = storage.getItem(LEADERBOARD_STORAGE_KEY);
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

// Mencatat hasil kuis ke papan skor tanpa duplikasi nama/perangkat:
// jika peserta sudah tercatat dan skor baru tidak lebih tinggi, data lama tetap dipertahankan
export function recordLeaderboardEntry(
  input: Omit<LeaderboardEntry, 'id' | 'completedAt'>,
  storage: StorageLike | null = getDefaultStorage()
): {
  entries: LeaderboardEntry[];
  entry: LeaderboardEntry;
  rank: number | null;
  status: LeaderboardRecordStatus;
} {
  const cleanName = input.playerName.trim().replace(/\s+/g, ' ').slice(0, 40);
  const safeName = cleanName || 'Peserta';
  const normalizedTargetName = normalizeNameKey(safeName);
  const safeScore = Math.max(0, Math.floor(input.score));

  const existing = loadLeaderboard(storage);
  const existingIndex = existing.findIndex((item) => {
    const sameDevice =
      Boolean(input.deviceId) &&
      Boolean(item.deviceId) &&
      item.deviceId === input.deviceId;
    const sameName = normalizeNameKey(item.playerName) === normalizedTargetName;
    return sameDevice || sameName;
  });

  if (existingIndex >= 0) {
    const previousEntry = existing[existingIndex];
    if (safeScore <= previousEntry.score) {
      return {
        entries: existing,
        entry: previousEntry,
        rank: existingIndex + 1,
        status: 'not-improved',
      };
    }
  }

  const entry: LeaderboardEntry = {
    id: `lb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    deviceId: input.deviceId,
    playerName: safeName,
    score: safeScore,
    totalQuestions: Math.max(1, Math.floor(input.totalQuestions)),
    percentage: Math.max(0, Math.min(100, Math.round(input.percentage))),
    durationSeconds: Math.max(1, Math.floor(input.durationSeconds)),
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
      storage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  const foundIndex = updated.findIndex((item) => item.id === entry.id);

  return {
    entries: updated,
    entry,
    rank: foundIndex >= 0 ? foundIndex + 1 : null,
    status: existingIndex >= 0 ? 'improved' : 'created',
  };
}

/**
 * Loads recently served question IDs from localStorage to prevent repetitive quiz sessions.
 */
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

/**
 * Persists recently served question IDs to localStorage.
 */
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
    // Ignore storage quota errors gracefully
  }
}

/**
 * Loads the last player name entered in the quiz lobby.
 */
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

/**
 * Persists the last player name for convenience across sessions.
 */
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
    // Ignore storage quota errors gracefully
  }
}
