import type {
  LeaderboardEntry,
  QuizEvaluation,
  QuizMode,
  QuizQuestion,
  QuizReviewItem,
  ScoreFeedback,
} from '../types/literacy';

// Pilihan jumlah soal kuis yang tersedia (10, 15, atau 20 soal)
export const QUIZ_MODE_OPTIONS: readonly QuizMode[] = [10, 15, 20] as const;

// Jumlah soal bawaan per sesi kuis
export const QUIZ_SESSION_LENGTH: QuizMode = 20;

// Batas maksimum durasi detik untuk perhitungan skor peringkat tunggal
const MAX_RANK_DURATION_SECONDS = 99_999;

// Menghitung nilai peringkat tunggal: skor benar lebih tinggi selalu unggul,
// dan jika skor seri, waktu pengerjaan lebih cepat menghasilkan nilai lebih tinggi
export function computeRankScore(
  score: number,
  durationSeconds: number
): number {
  const safeScore = Math.max(0, Math.floor(score));
  const safeDuration = Math.min(
    MAX_RANK_DURATION_SECONDS,
    Math.max(1, Math.floor(durationSeconds))
  );
  return safeScore * 100_000 - safeDuration;
}

// Mengecek apakah hasil kuis baru lebih baik dari rekor sebelumnya
// (jawaban benar lebih banyak, ATAU jawaban benar sama tetapi waktu lebih cepat)
export function isBetterScore(
  next: { score: number; durationSeconds: number },
  prev: { score: number; durationSeconds: number }
): boolean {
  if (next.score !== prev.score) {
    return next.score > prev.score;
  }
  return next.durationSeconds < prev.durationSeconds;
}

// Mengacak urutan elemen array menggunakan algoritma Fisher-Yates tanpa mengubah array asli
export function shuffleItems<T>(
  items: readonly T[],
  rng: () => number = Math.random
): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const raw = rng();
    const clamped = Number.isFinite(raw)
      ? Math.min(Math.max(raw, 0), 0.9999999)
      : 0;
    const j = Math.floor(clamped * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Mengacak posisi pilihan jawaban (A/B/C/D) pada soal pilihan ganda agar tidak mudah dihafal
export function randomizeQuestionOptions(
  question: QuizQuestion,
  rng: () => number = Math.random
): QuizQuestion {
  if (question.type !== 'multiple-choice' || question.options.length <= 2) {
    return question;
  }
  return {
    ...question,
    options: shuffleItems(question.options, rng),
  };
}

// Acak urutan soal dari bank soal, hindari soal yang baru muncul, lalu ambil sejumlah soal sesuai mode (10/15/20)
export function selectRandomQuestions(
  pool: readonly QuizQuestion[],
  count: number = QUIZ_SESSION_LENGTH,
  rng: () => number = Math.random,
  recentQuestionIds: readonly string[] = []
): QuizQuestion[] {
  if (count <= 0 || pool.length === 0) {
    return [];
  }

  const safeCount = Math.min(count, pool.length);
  const recentSet = new Set(recentQuestionIds);

  // Pisahkan soal yang belum pernah muncul agar diprioritaskan pada sesi ini
  const unseen = pool.filter((q) => !recentSet.has(q.id));
  const seen = pool.filter((q) => recentSet.has(q.id));

  let selected: QuizQuestion[];

  if (unseen.length >= safeCount) {
    // Jika soal baru mencukupi, acak lalu ambil sejumlah soal sesuai mode
    selected = shuffleItems(unseen, rng).slice(0, safeCount);
  } else {
    // Jika soal baru kurang, lengkapi kekurangannya dari soal terlama yang pernah muncul
    const recentOrder = new Map<string, number>();
    recentQuestionIds.forEach((id, index) => {
      recentOrder.set(id, index);
    });

    const sortedSeen = [...seen].sort(
      (a, b) => (recentOrder.get(a.id) ?? 0) - (recentOrder.get(b.id) ?? 0)
    );

    const needed = safeCount - unseen.length;
    const candidateLimit = Math.min(
      sortedSeen.length,
      Math.max(needed, sortedSeen.length - safeCount)
    );
    const oldestSlice = sortedSeen.slice(0, candidateLimit);
    const backfill =
      oldestSlice.length >= needed
        ? shuffleItems(oldestSlice, rng).slice(0, needed)
        : [
            ...shuffleItems(oldestSlice, rng),
            ...shuffleItems(sortedSeen.slice(candidateLimit), rng).slice(
              0,
              needed - oldestSlice.length
            ),
          ];

    selected = shuffleItems([...unseen, ...backfill], rng);
  }

  return selected.map((question) => randomizeQuestionOptions(question, rng));
}

// Memperbarui daftar riwayat ID soal agar sesi kuis berikutnya tidak berulang terus-menerus
export function buildUpdatedRecentIds(
  previousRecentIds: readonly string[],
  newSessionIds: readonly string[],
  poolSize: number,
  sessionLength: number = QUIZ_SESSION_LENGTH
): string[] {
  const safeSessionLength = Math.max(1, sessionLength);
  const maxHistory = Math.max(0, poolSize - safeSessionLength);
  if (maxHistory === 0) {
    return [];
  }

  const newSet = new Set(newSessionIds);
  const dedupedPrev = previousRecentIds.filter((id) => !newSet.has(id));
  const combined = [...dedupedPrev, ...newSessionIds];

  if (combined.length <= maxHistory) {
    return combined;
  }
  return combined.slice(combined.length - maxHistory);
}

// Mengembalikan umpan balik akhir kuis sesuai persentase skor benar (Bahasa Indonesia / Inggris)
export function getScoreFeedback(
  correctCount: number,
  totalCount: number,
  language: 'id' | 'en' = 'id'
): ScoreFeedback {
  if (totalCount <= 0) {
    return language === 'en'
      ? {
          title: 'Quiz Not Started',
          summary: 'Start the quiz to test your digital literacy skills.',
        }
      : {
          title: 'Kuis Belum Dimulai',
          summary: 'Mulai kuis untuk menguji pemahaman literasi digitalmu.',
        };
  }

  const ratio = correctCount / totalCount;

  if (language === 'en') {
    if (ratio === 1) {
      return {
        title: 'Perfect & Sharp!',
        summary: `You answered all ${totalCount} questions correctly. Your grasp of digital literacy articles, glossary terms, and Pancasila digital ethics is outstanding.`,
      };
    }
    if (ratio >= 0.8) {
      return {
        title: 'Great Job! Digital-Ready',
        summary:
          'Your awareness of hoaxes, account security, digital terms, and Pancasila ethics is strong. Review the few missed explanations below.',
      };
    }
    if (ratio >= 0.6) {
      return {
        title: 'Good Progress, Keep Practicing',
        summary:
          'You have a solid digital literacy foundation. Study the explanations below and try again to climb the leaderboard.',
      };
    }
    return {
      title: 'Let’s Keep Learning Together',
      summary:
        'It is totally fine to miss a few. Read the explanations for each question below and retry anytime with fresh questions.',
    };
  }

  if (ratio === 1) {
    return {
      title: 'Sempurna & Sangat Teliti!',
      summary: `Seluruh ${totalCount} soal berhasil dijawab tepat. Pemahamanmu terhadap artikel, kamus istilah, dan etika digital Pancasila sudah luar biasa.`,
    };
  }

  if (ratio >= 0.8) {
    return {
      title: 'Hebat! Sangat Siap di Ruang Digital',
      summary:
        'Penguasaan materi anti-hoaks, keamanan akun, istilah digital, dan etika Pancasila sudah kuat. Cek kembali pembahasan soal yang terlewat di bawah.',
    };
  }

  if (ratio >= 0.6) {
    return {
      title: 'Cukup Baik, Terus Berlatih',
      summary:
        'Dasar literasi digitalmu sudah baik. Pelajari pembahasan soal yang salah di bawah lalu coba lagi untuk menaikkan peringkatmu.',
    };
  }

  return {
    title: 'Ayo Pelajari Lagi Bersama',
    summary:
      'Tidak apa-apa jika masih ada yang keliru. Baca pembahasan setiap soal dan materi artikel terkait, lalu ulangi kuis dengan soal baru.',
  };
}

// Memeriksa apakah seluruh soal pada sesi kuis sudah dijawab peserta
export function isQuizComplete(
  questions: readonly QuizQuestion[],
  answers: Readonly<Record<string, string>>
): boolean {
  if (questions.length === 0) {
    return false;
  }
  return questions.every((question) => answers[question.id] !== undefined);
}

// Mengecek setiap jawaban peserta, menghitung total skor benar, persentase, dan ulasan pembahasan
export function evaluateQuiz(
  questions: readonly QuizQuestion[],
  answers: Readonly<Record<string, string>>,
  language: 'id' | 'en' = 'id'
): QuizEvaluation {
  const reviews: QuizReviewItem[] = questions.map((question) => {
    const userOptionId = answers[question.id] ?? null;
    const userOption = question.options.find((opt) => opt.id === userOptionId);
    const correctOption = question.options.find(
      (opt) => opt.id === question.correctOptionId
    );
    // Bandingkan pilihan peserta dengan kunci jawaban soal
    const isCorrect = userOptionId === question.correctOptionId;

    return {
      question,
      userOptionId,
      userOptionLabel: userOption ? userOption.label : null,
      correctOptionLabel: correctOption ? correctOption.label : '-',
      isCorrect,
    };
  });

  // Jika jawaban benar, hitung ke dalam total skor akhir
  const correctCount = reviews.filter((item) => item.isCorrect).length;
  const totalCount = questions.length;
  const percentage =
    totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  return {
    correctCount,
    totalCount,
    percentage,
    feedback: getScoreFeedback(correctCount, totalCount, language),
    reviews,
  };
}

// Mengurutkan papan skor: skor benar tertinggi di atas, jika seri utamakan waktu tercepat
export function sortLeaderboard(
  entries: readonly LeaderboardEntry[]
): LeaderboardEntry[] {
  return [...entries].sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    if (a.durationSeconds !== b.durationSeconds) {
      return a.durationSeconds - b.durationSeconds;
    }
    return b.completedAt.localeCompare(a.completedAt);
  });
}

// Memformat durasi detik menjadi format menit:detik (mm:ss)
export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
