import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import {
  firebaseDb,
  formatFirestoreError,
  isFirebaseConfigured,
  OperationType,
} from '../lib/firebase';
import {
  QUIZ_MODES,
  type LeaderboardEntry,
  type LeaderboardRecordStatus,
  type LeaderboardSyncMode,
  type QuizMode,
} from '../types/literacy';
import {
  computeRankScore,
  isBetterScore,
  sortLeaderboard,
} from '../utils/quizEngine';
import {
  loadLeaderboard,
  MAX_LEADERBOARD_ENTRIES,
  normalizeNameKey,
  recordLeaderboardEntry,
  renameLeaderboardEntriesByClientId,
  resetLeaderboard,
  saveLeaderboardCache,
} from '../utils/quizStorage';

// Event lokal agar tampilan papan skor langsung diperbarui saat nama berubah dalam mode lokal
export const LOCAL_LEADERBOARDS_UPDATED_EVENT = 'pldm:local-leaderboards-updated';

// Peta nama koleksi Firestore untuk 3 papan skor terpisah (10, 15, dan 20 soal)
const COLLECTION_BY_MODE: Record<QuizMode, string> = {
  10: 'leaderboard_10',
  15: 'leaderboard_15',
  20: 'leaderboard_20',
};

export function getLeaderboardCollectionName(mode: QuizMode): string {
  return COLLECTION_BY_MODE[mode];
}

// Membuat ID dokumen deterministik per clientId perangkat agar 1 perangkat tidak membuat data ganda/spam
export function buildLeaderboardDocId(
  clientId: string | undefined,
  playerName: string
): string {
  const raw =
    clientId && clientId.trim().length >= 4
      ? clientId.trim().toLowerCase()
      : `name_${normalizeNameKey(playerName)}`;
  const sanitized = raw.replace(/[^a-z0-9_-]/g, '_').slice(0, 64);
  return sanitized.length >= 2 ? sanitized : 'peserta_default';
}

export type LeaderboardsByMode = Record<QuizMode, LeaderboardEntry[]>;

export interface LeaderboardSubscriptionPayload {
  boards: LeaderboardsByMode;
  syncMode: LeaderboardSyncMode;
  loading: boolean;
}

// Memuat ketiga papan skor dari cache lokal (digunakan sebagai state awal & fallback offline)
export function loadLocalLeaderboards(): LeaderboardsByMode {
  return {
    10: loadLeaderboard(10),
    15: loadLeaderboard(15),
    20: loadLeaderboard(20),
  };
}

function notifyLocalLeaderboardsUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(LOCAL_LEADERBOARDS_UPDATED_EVENT));
  }
}

function parseFirestoreDoc(
  id: string,
  data: Record<string, unknown>,
  mode: QuizMode
): LeaderboardEntry | null {
  // Mendukung skema terbaru (name, time, clientId, createdAt) sekaligus kompatibel dengan data lama
  const rawName =
    typeof data.name === 'string'
      ? data.name
      : typeof data.playerName === 'string'
        ? data.playerName
        : '';
  const playerName = rawName.trim();
  const score = typeof data.score === 'number' ? data.score : Number.NaN;
  const durationSeconds =
    typeof data.time === 'number'
      ? data.time
      : typeof data.durationSeconds === 'number'
        ? data.durationSeconds
        : Number.NaN;

  if (
    !playerName ||
    !Number.isFinite(score) ||
    !Number.isFinite(durationSeconds)
  ) {
    return null;
  }

  const safeScore = Math.max(0, Math.min(mode, Math.floor(score)));
  const safeDuration = Math.max(1, Math.floor(durationSeconds));
  const totalQuestions =
    typeof data.totalQuestions === 'number' && data.totalQuestions === mode
      ? data.totalQuestions
      : mode;
  const percentage =
    typeof data.percentage === 'number' && Number.isFinite(data.percentage)
      ? Math.max(0, Math.min(100, Math.round(data.percentage)))
      : Math.round((safeScore / mode) * 100);
  const completedAt =
    typeof data.createdAt === 'string'
      ? data.createdAt
      : typeof data.completedAt === 'string'
        ? data.completedAt
        : new Date().toISOString();
  const rankScore =
    typeof data.rankScore === 'number' && Number.isFinite(data.rankScore)
      ? data.rankScore
      : computeRankScore(safeScore, safeDuration);
  const clientId =
    typeof data.clientId === 'string' && data.clientId.trim().length > 0
      ? data.clientId.trim()
      : typeof data.deviceId === 'string' && data.deviceId.trim().length > 0
        ? data.deviceId.trim()
        : undefined;

  return {
    id,
    clientId,
    deviceId: clientId,
    playerName,
    score: safeScore,
    totalQuestions,
    percentage,
    durationSeconds: safeDuration,
    rankScore,
    mode,
    completedAt,
  };
}

// Berlangganan real-time ke Top 10 ketiga papan skor (dibatasi limit(10) agar hemat kuota)
// Jika Firebase belum dikonfigurasi atau jaringan bermasalah, otomatis fallback ke cache lokal
export function subscribeAllLeaderboards(
  onUpdate: (payload: LeaderboardSubscriptionPayload) => void
): () => void {
  const currentBoards: LeaderboardsByMode = loadLocalLeaderboards();

  const handleLocalRefresh = () => {
    const fresh = loadLocalLeaderboards();
    currentBoards[10] = fresh[10];
    currentBoards[15] = fresh[15];
    currentBoards[20] = fresh[20];
    onUpdate({
      boards: {
        10: [...currentBoards[10]],
        15: [...currentBoards[15]],
        20: [...currentBoards[20]],
      },
      syncMode: isFirebaseConfigured && firebaseDb ? 'cloud' : 'local',
      loading: false,
    });
  };

  if (typeof window !== 'undefined') {
    window.addEventListener(LOCAL_LEADERBOARDS_UPDATED_EVENT, handleLocalRefresh);
  }

  if (!isFirebaseConfigured || !firebaseDb) {
    onUpdate({
      boards: { ...currentBoards },
      syncMode: 'local',
      loading: false,
    });
    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener(
          LOCAL_LEADERBOARDS_UPDATED_EVENT,
          handleLocalRefresh
        );
      }
    };
  }

  onUpdate({
    boards: { ...currentBoards },
    syncMode: 'cloud',
    loading: true,
  });

  const unsubscribes: Unsubscribe[] = [];
  const loadedModes = new Set<QuizMode>();
  let fallbackActive = false;

  for (const mode of QUIZ_MODES) {
    const colName = getLeaderboardCollectionName(mode);
    // Hanya ambil Top 10 skor tertinggi + tercepat agar pembacaan database hemat kuota
    const topTenQuery = query(
      collection(firebaseDb, colName),
      orderBy('rankScore', 'desc'),
      limit(MAX_LEADERBOARD_ENTRIES)
    );

    const unsub = onSnapshot(
      topTenQuery,
      (snapshot) => {
        const parsed: LeaderboardEntry[] = [];
        snapshot.forEach((docSnap) => {
          const entry = parseFirestoreDoc(
            docSnap.id,
            docSnap.data() as Record<string, unknown>,
            mode
          );
          if (entry) {
            parsed.push(entry);
          }
        });

        const sorted = sortLeaderboard(parsed).slice(0, MAX_LEADERBOARD_ENTRIES);
        currentBoards[mode] = sorted;
        saveLeaderboardCache(sorted, mode);
        loadedModes.add(mode);

        onUpdate({
          boards: {
            10: [...currentBoards[10]],
            15: [...currentBoards[15]],
            20: [...currentBoards[20]],
          },
          syncMode: fallbackActive ? 'local' : 'cloud',
          loading: loadedModes.size < QUIZ_MODES.length,
        });
      },
      (error) => {
        // Fallback halus ke data lokal jika internet lambat atau aturan Firestore belum terpasang
        console.warn(
          'Leaderboard cloud sync fallback to local:',
          formatFirestoreError(error, OperationType.LIST, colName)
        );
        fallbackActive = true;
        loadedModes.add(mode);
        onUpdate({
          boards: {
            10: [...currentBoards[10]],
            15: [...currentBoards[15]],
            20: [...currentBoards[20]],
          },
          syncMode: 'local',
          loading: false,
        });
      }
    );

    unsubscribes.push(unsub);
  }

  return () => {
    if (typeof window !== 'undefined') {
      window.removeEventListener(
        LOCAL_LEADERBOARDS_UPDATED_EVENT,
        handleLocalRefresh
      );
    }
    for (const unsub of unsubscribes) {
      unsub();
    }
  };
}

export interface SubmitQuizScoreInput {
  clientId?: string;
  deviceId?: string;
  playerName: string;
  score: number;
  durationSeconds: number;
}

export interface SubmitQuizScoreResult {
  entries: LeaderboardEntry[];
  entry: LeaderboardEntry;
  rank: number | null;
  status: LeaderboardRecordStatus;
  syncMode: LeaderboardSyncMode;
  previousBestScore: number | null;
  previousBestDuration: number | null;
}

// Menyimpan skor akhir kuis ke Firestore (jika tersedia) dan localStorage sebagai fallback aman
// Skor hanya diperbarui bila jawaban benar lebih banyak ATAU skor sama dengan waktu lebih cepat
export async function submitQuizScore(
  mode: QuizMode,
  input: SubmitQuizScoreInput
): Promise<SubmitQuizScoreResult> {
  const cleanName =
    input.playerName.trim().replace(/\s+/g, ' ').slice(0, 40) || 'Peserta';
  const resolvedClientId = (input.clientId ?? input.deviceId)?.trim() || undefined;
  const safeScore = Math.max(0, Math.min(mode, Math.floor(input.score)));
  const safeDuration = Math.max(1, Math.min(7200, Math.floor(input.durationSeconds)));
  const percentage = Math.max(0, Math.min(100, Math.round((safeScore / mode) * 100)));
  const rankScore = computeRankScore(safeScore, safeDuration);

  // 1. Catat dulu ke penyimpanan lokal agar selalu responsif meski jaringan terputus
  const localRecorded = recordLeaderboardEntry(
    {
      clientId: resolvedClientId,
      deviceId: resolvedClientId,
      playerName: cleanName,
      score: safeScore,
      totalQuestions: mode,
      percentage,
      durationSeconds: safeDuration,
    },
    mode
  );

  if (!isFirebaseConfigured || !firebaseDb) {
    return {
      entries: localRecorded.entries,
      entry: localRecorded.entry,
      rank: localRecorded.rank,
      status: localRecorded.status,
      syncMode: 'local',
      previousBestScore: localRecorded.previousEntry?.score ?? null,
      previousBestDuration: localRecorded.previousEntry?.durationSeconds ?? null,
    };
  }

  const colName = getLeaderboardCollectionName(mode);
  const docId = buildLeaderboardDocId(resolvedClientId, cleanName);
  const docRef = doc(firebaseDb, colName, docId);

  try {
    const existingSnap = await getDoc(docRef);
    let previousCloud: LeaderboardEntry | null = null;

    if (existingSnap.exists()) {
      previousCloud = parseFirestoreDoc(
        existingSnap.id,
        existingSnap.data() as Record<string, unknown>,
        mode
      );
    }

    // Jika sudah ada rekor cloud dan hasil baru tidak lebih baik (skor + waktu),
    // pertahankan skor lama (namun sinkronkan field name jika user baru mengganti nama)
    if (
      previousCloud &&
      !isBetterScore(
        { score: safeScore, durationSeconds: safeDuration },
        {
          score: previousCloud.score,
          durationSeconds: previousCloud.durationSeconds,
        }
      )
    ) {
      if (previousCloud.playerName !== cleanName) {
        try {
          await updateDoc(docRef, { name: cleanName });
        } catch {
          // Abaikan bila gagal menyinkronkan nama saat jaringan lemah
        }
      }
      const currentTop = loadLeaderboard(mode);
      const existingRankIndex = currentTop.findIndex((item) => item.id === docId);
      return {
        entries: currentTop,
        entry: { ...previousCloud, playerName: cleanName },
        rank: existingRankIndex >= 0 ? existingRankIndex + 1 : localRecorded.rank,
        status: 'not-improved',
        syncMode: 'cloud',
        previousBestScore: previousCloud.score,
        previousBestDuration: previousCloud.durationSeconds,
      };
    }

    const createdAt = new Date().toISOString();
    const persistedClientId = (resolvedClientId ?? docId).slice(0, 64);
    const payload = {
      clientId: persistedClientId,
      name: cleanName,
      score: safeScore,
      totalQuestions: mode,
      percentage,
      time: safeDuration,
      rankScore,
      mode,
      createdAt,
    };

    await setDoc(docRef, payload);

    const cloudEntry: LeaderboardEntry = {
      id: docId,
      clientId: persistedClientId,
      deviceId: persistedClientId,
      playerName: cleanName,
      score: safeScore,
      totalQuestions: mode,
      percentage,
      durationSeconds: safeDuration,
      rankScore,
      mode,
      completedAt: createdAt,
    };

    const merged = sortLeaderboard([
      ...loadLeaderboard(mode).filter(
        (item) =>
          item.id !== docId &&
          item.id !== localRecorded.entry.id &&
          (item.clientId ?? item.deviceId) !== persistedClientId
      ),
      cloudEntry,
    ]).slice(0, MAX_LEADERBOARD_ENTRIES);

    saveLeaderboardCache(merged, mode);
    const rankIndex = merged.findIndex((item) => item.id === docId);

    return {
      entries: merged,
      entry: cloudEntry,
      rank: rankIndex >= 0 ? rankIndex + 1 : null,
      status: previousCloud ? 'improved' : 'created',
      syncMode: 'cloud',
      previousBestScore: previousCloud?.score ?? null,
      previousBestDuration: previousCloud?.durationSeconds ?? null,
    };
  } catch (error) {
    // Fallback mulus: skor tetap aman tercatat lokal tanpa membuat aplikasi crash
    console.warn(
      'Failed to sync score to Firestore, kept local fallback:',
      formatFirestoreError(error, OperationType.WRITE, `${colName}/${docId}`)
    );
    return {
      entries: localRecorded.entries,
      entry: localRecorded.entry,
      rank: localRecorded.rank,
      status: localRecorded.status,
      syncMode: 'local',
      previousBestScore: localRecorded.previousEntry?.score ?? null,
      previousBestDuration: localRecorded.previousEntry?.durationSeconds ?? null,
    };
  }
}

// Memperbarui field `name` pada seluruh entri skor milik clientId tersebut
// di semua papan skor (mode 10, 15, dan 20 soal), baik lokal maupun Firestore
export async function renameUserAcrossLeaderboards(
  clientId: string,
  newName: string
): Promise<void> {
  const safeClientId = clientId.trim();
  const cleanName = newName.trim().replace(/\s+/g, ' ').slice(0, 40);
  if (safeClientId.length < 2 || cleanName.length < 2) {
    return;
  }

  // 1. Segera perbarui cache lokal di semua mode agar antarmuka langsung menyesuaikan
  renameLeaderboardEntriesByClientId(safeClientId, cleanName);
  notifyLocalLeaderboardsUpdated();

  if (!isFirebaseConfigured || !firebaseDb) {
    return;
  }

  // 2. Perbarui HANYA field `name` di Firestore pada semua dokumen milik clientId ini
  const docId = buildLeaderboardDocId(safeClientId, cleanName);

  await Promise.all(
    QUIZ_MODES.map(async (mode) => {
      const colName = getLeaderboardCollectionName(mode);
      if (!firebaseDb) return;

      try {
        const updatedIds = new Set<string>();
        const matchingQuery = query(
          collection(firebaseDb, colName),
          where('clientId', '==', safeClientId)
        );
        const snap = await getDocs(matchingQuery);

        for (const docSnap of snap.docs) {
          updatedIds.add(docSnap.id);
          const currentName = docSnap.data()?.name;
          if (currentName !== cleanName) {
            await updateDoc(docSnap.ref, { name: cleanName });
          }
        }

        // Cek juga dokumen langsung berdasarkan docId jika belum tertangkap oleh query
        if (!updatedIds.has(docId)) {
          const directRef = doc(firebaseDb, colName, docId);
          const directSnap = await getDoc(directRef);
          if (directSnap.exists()) {
            const data = directSnap.data();
            if (
              (data?.clientId === safeClientId || data?.deviceId === safeClientId) &&
              data?.name !== cleanName
            ) {
              await updateDoc(directRef, { name: cleanName });
            }
          }
        }
      } catch (error) {
        console.warn(
          'Failed to rename leaderboard entry in Firestore, local cache updated:',
          formatFirestoreError(error, OperationType.UPDATE, colName)
        );
      }
    })
  );
}

// Mereset seluruh skor pada satu mode papan skor (hanya boleh dipanggil oleh Admin terverifikasi)
export async function resetModeLeaderboard(
  mode: QuizMode,
  isAdmin: boolean
): Promise<{ success: boolean; error?: string }> {
  if (!isAdmin) {
    return {
      success: false,
      error: 'Akses ditolak: hanya Admin terverifikasi yang dapat mereset papan skor.',
    };
  }

  // Bersihkan cache lokal terlebih dahulu
  resetLeaderboard(mode);
  notifyLocalLeaderboardsUpdated();

  if (!isFirebaseConfigured || !firebaseDb) {
    return { success: true };
  }

  const colName = getLeaderboardCollectionName(mode);
  try {
    const snap = await getDocs(collection(firebaseDb, colName));
    const docs = snap.docs;
    const chunkSize = 400;

    for (let i = 0; i < docs.length; i += chunkSize) {
      const batch = writeBatch(firebaseDb);
      const slice = docs.slice(i, i + chunkSize);
      for (const docSnap of slice) {
        batch.delete(docSnap.ref);
      }
      await batch.commit();
    }

    return { success: true };
  } catch (error) {
    console.warn(
      'Failed to reset Firestore leaderboard:',
      formatFirestoreError(error, OperationType.DELETE, colName)
    );
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : 'Gagal mereset papan skor di database.',
    };
  }
}
