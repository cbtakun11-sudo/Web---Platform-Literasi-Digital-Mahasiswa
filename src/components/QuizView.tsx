import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Info,
  Lock,
  RotateCcw,
  ShieldCheck,
  Trophy,
  User,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { getQuizQuestions } from '../data/kuis';
import {
  loadLocalLeaderboards,
  resetModeLeaderboard,
  submitQuizScore,
  subscribeAllLeaderboards,
  type LeaderboardsByMode,
} from '../services/leaderboardService';
import type {
  LeaderboardEntry,
  LeaderboardRecordStatus,
  LeaderboardSyncMode,
  QuizMode,
  QuizQuestion,
} from '../types/literacy';
import {
  buildUpdatedRecentIds,
  evaluateQuiz,
  formatDuration,
  isBetterScore,
  QUIZ_MODE_OPTIONS,
  QUIZ_SESSION_LENGTH,
  selectRandomQuestions,
} from '../utils/quizEngine';
import {
  loadRecentQuestionIds,
  saveHighScore,
  saveRecentQuestionIds,
} from '../utils/quizStorage';
import QuizLeaderboard from './QuizLeaderboard';

type QuizPhase = 'setup' | 'playing' | 'results';
type ReviewFilter = 'all' | 'wrong' | 'correct';

interface DrawnQuestionOrder {
  id: string;
  optionIds: string[];
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const FAST_EASE = [0.22, 1, 0.36, 1] as const;
const EXIT_EASE = [0.4, 0, 1, 1] as const;

export default function QuizView() {
  const { user, language, t } = useAppPreferences();
  const { isAdmin } = useAdminAuth();
  const prefersReducedMotion = useReducedMotion();

  const lockedPlayerName = user?.name ?? 'Peserta';
  const lockedDeviceId = user?.deviceId;

  const [selectedMode, setSelectedMode] = useState<QuizMode>(QUIZ_SESSION_LENGTH);
  const [phase, setPhase] = useState<QuizPhase>('setup');
  const [drawnOrder, setDrawnOrder] = useState<DrawnQuestionOrder[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isAdvancing, setIsAdvancing] = useState(false);
  const [isSubmittingScore, setIsSubmittingScore] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // State ketiga papan skor (10, 15, dan 20 soal) beserta mode sinkronisasi (cloud / lokal)
  const [boards, setBoards] = useState<LeaderboardsByMode>(() =>
    loadLocalLeaderboards()
  );
  const [syncMode, setSyncMode] = useState<LeaderboardSyncMode>('local');
  const [boardsLoading, setBoardsLoading] = useState(false);

  const [isNewRecord, setIsNewRecord] = useState(false);
  const [latestEntryId, setLatestEntryId] = useState<string | null>(null);
  const [latestRank, setLatestRank] = useState<number | null>(null);
  const [recordStatus, setRecordStatus] =
    useState<LeaderboardRecordStatus | null>(null);
  const [previousBestForPlayer, setPreviousBestForPlayer] = useState<{
    score: number;
    durationSeconds: number;
  } | null>(null);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [phaseTransitionKey, setPhaseTransitionKey] = useState(0);

  const advanceTimerRef = useRef<number | null>(null);
  const pendingPhaseScrollRef = useRef(false);
  // Pengaman anti-spam agar 1 sesi kuis hanya dapat mengirim skor satu kali
  const submittedSessionRef = useRef(false);

  // Berlangganan real-time ke Top 10 ketiga leaderboard (otomatis fallback lokal bila offline)
  useEffect(() => {
    const unsubscribe = subscribeAllLeaderboards((payload) => {
      setBoards(payload.boards);
      setSyncMode(payload.syncMode);
      setBoardsLoading(payload.loading);
    });
    return () => unsubscribe();
  }, []);

  const bankForLanguage = useMemo(() => getQuizQuestions(language), [language]);

  const currentModeBoard: LeaderboardEntry[] = boards[selectedMode];
  const topEntryForMode = currentModeBoard[0] ?? null;

  // Memetakan soal sesi aktif sesuai bahasa terpilih tanpa mengubah urutan opsi acaknya
  const questions = useMemo<QuizQuestion[]>(() => {
    if (drawnOrder.length === 0) return [];
    const lookup = new Map(bankForLanguage.map((q) => [q.id, q]));
    const mapped: QuizQuestion[] = [];
    for (const item of drawnOrder) {
      const found = lookup.get(item.id);
      if (!found) continue;
      const optionById = new Map(found.options.map((opt) => [opt.id, opt]));
      const orderedOptions = item.optionIds
        .map((id) => optionById.get(id))
        .filter((opt): opt is NonNullable<typeof opt> => Boolean(opt));
      mapped.push({
        ...found,
        options:
          orderedOptions.length === found.options.length
            ? orderedOptions
            : found.options,
      });
    }
    return mapped;
  }, [bankForLanguage, drawnOrder]);

  const currentQuestion = questions[currentIndex];
  const selectedOptionId = currentQuestion
    ? answers[currentQuestion.id]
    : undefined;

  const evaluation = useMemo(
    () => evaluateQuiz(questions, answers, language),
    [questions, answers, language]
  );

  const clearAdvanceTimer = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearAdvanceTimer();
  }, [clearAdvanceTimer]);

  // Penghitung waktu pengerjaan kuis secara langsung (detik)
  useEffect(() => {
    if (phase !== 'playing') return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [phase]);

  // Memulai sesi kuis baru sesuai mode terpilih (10, 15, atau 20 soal acak dari bank 90 soal)
  const startFreshSession = useCallback(
    (modeOverride?: QuizMode) => {
      const activeMode = modeOverride ?? selectedMode;
      if (modeOverride) {
        setSelectedMode(modeOverride);
      }

      clearAdvanceTimer();
      submittedSessionRef.current = false;

      const recentIds = loadRecentQuestionIds();
      const drawnQuestions = selectRandomQuestions(
        bankForLanguage,
        activeMode,
        Math.random,
        recentIds
      );
      // Simpan riwayat ID soal agar sesi berikutnya tidak mengulang soal yang baru muncul
      const nextRecentIds = buildUpdatedRecentIds(
        recentIds,
        drawnQuestions.map((q) => q.id),
        bankForLanguage.length,
        activeMode
      );
      saveRecentQuestionIds(nextRecentIds);

      setDrawnOrder(
        drawnQuestions.map((q) => ({
          id: q.id,
          optionIds: q.options.map((o) => o.id),
        }))
      );
      setCurrentIndex(0);
      setAnswers({});
      setIsAdvancing(false);
      setIsSubmittingScore(false);
      setElapsedSeconds(0);
      setIsNewRecord(false);
      setLatestEntryId(null);
      setLatestRank(null);
      setRecordStatus(null);
      setPreviousBestForPlayer(null);
      setReviewFilter('all');
      pendingPhaseScrollRef.current = true;
      setPhaseTransitionKey((prev) => prev + 1);
      setPhase('playing');
    },
    [bankForLanguage, clearAdvanceTimer, selectedMode]
  );

  // Mereset papan skor untuk satu mode (hanya dapat dijalankan Admin yang sudah login)
  const handleResetModeLeaderboard = useCallback(
    async (mode: QuizMode) => {
      if (!isAdmin) return;
      const result = await resetModeLeaderboard(mode, isAdmin);
      if (result.success) {
        setBoards((prev) => ({
          ...prev,
          [mode]: [],
        }));
        if (mode === selectedMode) {
          setIsNewRecord(false);
          setLatestEntryId(null);
          setLatestRank(null);
          setRecordStatus(null);
          setPreviousBestForPlayer(null);
        }
      }
    },
    [isAdmin, selectedMode]
  );

  // Mengevaluasi hasil akhir kuis, mengunci pengiriman anti-spam, lalu mencatat ke cloud/lokal
  const finalizeSession = useCallback(
    async (finalAnswers: Record<string, string>) => {
      // Cegah pengiriman skor ganda dalam 1 sesi selesai
      if (submittedSessionRef.current) return;
      submittedSessionRef.current = true;

      const activeMode = selectedMode;
      const finalDuration = Math.max(1, elapsedSeconds);
      const finalEval = evaluateQuiz(questions, finalAnswers, language);

      const priorTop = boards[activeMode][0] ?? null;
      const beatsTopOfBoard =
        priorTop === null ||
        isBetterScore(
          { score: finalEval.correctCount, durationSeconds: finalDuration },
          { score: priorTop.score, durationSeconds: priorTop.durationSeconds }
        );

      saveHighScore(finalEval.correctCount, activeMode);
      setIsNewRecord(beatsTopOfBoard);
      setIsAdvancing(false);
      setIsSubmittingScore(true);
      pendingPhaseScrollRef.current = true;
      setPhase('results');

      try {
        const recorded = await submitQuizScore(activeMode, {
          deviceId: lockedDeviceId,
          playerName: lockedPlayerName,
          score: finalEval.correctCount,
          durationSeconds: finalDuration,
        });

        setBoards((prev) => ({
          ...prev,
          [activeMode]: recorded.entries,
        }));
        setSyncMode(recorded.syncMode);
        setLatestEntryId(recorded.entry.id);
        setLatestRank(recorded.rank);
        setRecordStatus(recorded.status);
        setPreviousBestForPlayer(
          recorded.previousBestScore !== null &&
            recorded.previousBestDuration !== null
            ? {
                score: recorded.previousBestScore,
                durationSeconds: recorded.previousBestDuration,
              }
            : null
        );
      } finally {
        setIsSubmittingScore(false);
      }
    },
    [
      boards,
      elapsedSeconds,
      language,
      lockedDeviceId,
      lockedPlayerName,
      questions,
      selectedMode,
    ]
  );

  const handleSelectOption = useCallback(
    (optionId: string) => {
      if (!currentQuestion || isAdvancing) return;

      const updatedAnswers = {
        ...answers,
        [currentQuestion.id]: optionId,
      };
      setAnswers(updatedAnswers);
      setIsAdvancing(true);

      const isLastQuestion = currentIndex + 1 >= questions.length;
      const delayMs = prefersReducedMotion ? 40 : 200;

      clearAdvanceTimer();
      advanceTimerRef.current = window.setTimeout(() => {
        advanceTimerRef.current = null;
        if (isLastQuestion) {
          void finalizeSession(updatedAnswers);
        } else {
          setCurrentIndex((prev) => prev + 1);
          setIsAdvancing(false);
        }
      }, delayMs);
    },
    [
      answers,
      clearAdvanceTimer,
      currentIndex,
      currentQuestion,
      finalizeSession,
      isAdvancing,
      prefersReducedMotion,
      questions.length,
    ]
  );

  // Pintasan keyboard 1–4 saat menjawab soal
  useEffect(() => {
    if (phase !== 'playing' || !currentQuestion || isAdvancing) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      const keyNum = Number.parseInt(event.key, 10);
      if (
        Number.isInteger(keyNum) &&
        keyNum >= 1 &&
        keyNum <= currentQuestion.options.length
      ) {
        event.preventDefault();
        handleSelectOption(currentQuestion.options[keyNum - 1].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentQuestion, handleSelectOption, isAdvancing, phase]);

  const filteredReviews = useMemo(() => {
    if (reviewFilter === 'wrong') {
      return evaluation.reviews.filter((item) => !item.isCorrect);
    }
    if (reviewFilter === 'correct') {
      return evaluation.reviews.filter((item) => item.isCorrect);
    }
    return evaluation.reviews;
  }, [evaluation.reviews, reviewFilter]);

  const wrongCount = evaluation.totalCount - evaluation.correctCount;

  const handleBackToLobby = () => {
    pendingPhaseScrollRef.current = true;
    setPhase('setup');
  };

  const handlePhaseExitComplete = useCallback(() => {
    if (pendingPhaseScrollRef.current) {
      pendingPhaseScrollRef.current = false;
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, []);

  const phaseVariants = {
    enter: prefersReducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: 18, scale: 0.988 },
    center: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: prefersReducedMotion
        ? { duration: 0.01 }
        : { duration: 0.34, ease: FAST_EASE },
    },
    exit: prefersReducedMotion
      ? { opacity: 0, transition: { duration: 0.01 } }
      : {
          opacity: 0,
          y: -14,
          scale: 0.99,
          transition: { duration: 0.2, ease: EXIT_EASE },
        },
  };

  // Kelas kolom progress bar dinamis sesuai mode 10, 15, atau 20 soal
  const progressGridClass =
    questions.length === 10
      ? 'grid-cols-10'
      : questions.length === 15
        ? 'grid-cols-[repeat(15,minmax(0,1fr))]'
        : 'grid-cols-[repeat(20,minmax(0,1fr))]';

  return (
    <div className="space-y-6 sm:space-y-8">
      <section aria-labelledby="kuis-heading" className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span className="font-semibold text-blue-700 dark:text-blue-400">
            {t.quiz.eyebrow(selectedMode)}
          </span>
          {topEntryForMode && phase !== 'results' && (
            <>
              <span
                className="text-slate-300 dark:text-slate-700"
                aria-hidden="true"
              >
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-600 tabular-nums dark:text-slate-300">
                <Trophy
                  className="h-4 w-4 text-blue-700 dark:text-blue-400"
                  aria-hidden="true"
                />
                {t.quiz.statBestScore}:{' '}
                <strong className="font-semibold text-slate-900 dark:text-white">
                  {topEntryForMode.score}/{selectedMode} (
                  {formatDuration(topEntryForMode.durationSeconds)})
                </strong>
              </span>
            </>
          )}
        </div>

        <h1
          id="kuis-heading"
          className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl [text-wrap:balance]"
        >
          {t.quiz.heading}
        </h1>
        <AnimatePresence mode="wait">
          <motion.p
            key={`${phase}-${language}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: 0.01 } }
                : {
                    opacity: 0,
                    y: -4,
                    transition: { duration: 0.16, ease: EXIT_EASE },
                  }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.01 }
                : { duration: 0.26, ease: FAST_EASE }
            }
            className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base"
          >
            {phase === 'setup'
              ? t.quiz.subtitle
              : phase === 'playing'
                ? t.quiz.autoAdvanceHint
                : t.quiz.reviewSubtitle}
          </motion.p>
        </AnimatePresence>
      </section>

      <AnimatePresence mode="wait" onExitComplete={handlePhaseExitComplete}>
        {phase === 'setup' && (
          <motion.div
            key="quiz-phase-setup"
            variants={phaseVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="space-y-8 will-change-transform sm:space-y-10"
          >
            {/* Kartu Pengaturan Kuis: Identitas Peserta + Pilihan Mode 10 / 15 / 20 Soal */}
            <section
              aria-label={t.quiz.readyCardTitle}
              className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-8"
            >
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                {t.quiz.readyCardEyebrow}
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                {t.quiz.readyCardTitle}
              </h2>

              {/* Identitas Peserta Terkunci */}
              <div className="mt-5 rounded-2xl border border-blue-200/80 bg-blue-50/70 p-4 dark:border-blue-900/70 dark:bg-blue-950/40">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white dark:bg-blue-600">
                      <User className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                        {t.quiz.activePlayerLabel}
                      </p>
                      <p
                        data-testid="locked-quiz-player-name"
                        className="truncate text-base font-extrabold text-slate-900 dark:text-white sm:text-lg"
                      >
                        {lockedPlayerName}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/80 text-blue-700 dark:bg-slate-900/80 dark:text-blue-400"
                  >
                    <Lock className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.quiz.lockedPlayerNote}
                </p>
              </div>

              {/* Pemilih 3 Mode Kuis: 10 Soal, 15 Soal, dan 20 Soal */}
              <div className="mt-5">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 sm:text-sm">
                  {t.quiz.modeSelectLabel}
                </p>
                <div
                  role="radiogroup"
                  aria-label={t.quiz.modeSelectLabel}
                  className="mt-2.5 grid grid-cols-3 gap-2.5 sm:gap-3"
                >
                  {QUIZ_MODE_OPTIONS.map((mode) => {
                    const active = selectedMode === mode;
                    const modeBest = boards[mode][0] ?? null;
                    return (
                      <button
                        key={mode}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        data-testid={`quiz-mode-btn-${mode}`}
                        onClick={() => setSelectedMode(mode)}
                        className={`relative flex min-h-[76px] flex-col items-center justify-center rounded-2xl border-2 px-2 py-3 text-center transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-h-[86px] sm:px-4 ${
                          active
                            ? 'border-blue-700 bg-blue-50 text-blue-900 shadow-xs dark:border-blue-500 dark:bg-blue-950/60 dark:text-white'
                            : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-blue-300 hover:bg-white dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:border-slate-700'
                        }`}
                      >
                        <span className="font-[var(--font-display)] text-base font-extrabold tabular-nums sm:text-xl">
                          {t.quiz.modeOptionLabel(mode)}
                        </span>
                        <span className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:text-xs">
                          {t.quiz.modeOptionDesc(mode)}
                        </span>
                        {modeBest && (
                          <span className="mt-1 text-[10px] font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                            #1: {modeBest.score}/{mode} ·{' '}
                            {formatDuration(modeBest.durationSeconds)}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl bg-slate-50 p-3.5 text-center tabular-nums dark:bg-slate-800/70 sm:p-4">
                <div>
                  <p className="text-base font-extrabold text-blue-800 dark:text-blue-400 sm:text-xl">
                    {selectedMode}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-400 sm:text-xs">
                    {t.quiz.statQuestions}
                  </p>
                </div>
                <div className="border-x border-slate-200 px-2 dark:border-slate-700">
                  <p className="text-base font-extrabold text-slate-900 dark:text-white sm:text-xl">
                    {bankForLanguage.length}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-400 sm:text-xs">
                    {language === 'en' ? 'Question Bank' : 'Bank Soal'}
                  </p>
                </div>
                <div>
                  <p className="text-base font-extrabold text-slate-900 dark:text-white sm:text-xl">
                    {topEntryForMode
                      ? `${topEntryForMode.score}/${selectedMode}`
                      : '-'}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-400 sm:text-xs">
                    {topEntryForMode
                      ? formatDuration(topEntryForMode.durationSeconds)
                      : t.quiz.statBestScore}
                  </p>
                </div>
              </div>

              <button
                type="button"
                data-testid="quiz-start-btn"
                onClick={() => startFreshSession()}
                className="mt-6 inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-blue-700 px-6 py-3.5 text-base font-semibold whitespace-nowrap text-white shadow-sm transition-colors hover:bg-blue-800 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <span>{t.quiz.startButton(selectedMode)}</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </button>
            </section>

            {/* 3 Papan Skor ditampilkan di bawah sebelum kuis dimulai:
                Kiri atas: 20 Soal | Kanan atas: 15 Soal | Bawah tengah: 10 Soal */}
            <section
              aria-labelledby="all-leaderboards-heading"
              className="space-y-4 sm:space-y-6"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 sm:text-sm">
                    {t.quiz.leaderboardsEyebrow}
                  </p>
                  <h2
                    id="all-leaderboards-heading"
                    className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl"
                  >
                    {t.quiz.leaderboardsHeading}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                    {t.quiz.leaderboardsSubtitle}
                  </p>
                </div>

                {isAdmin && (
                  <span className="inline-flex items-center gap-1.5 self-start rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300 sm:self-auto">
                    <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.quiz.adminActiveNotice}</span>
                  </span>
                )}
              </div>

              <div
                data-testid="all-leaderboards-grid"
                className="grid grid-cols-2 items-start gap-2.5 sm:gap-5 lg:gap-6"
              >
                {/* Kiri Atas: Leaderboard 20 Soal */}
                <div data-testid="leaderboard-slot-20" className="min-w-0">
                  <QuizLeaderboard
                    mode={20}
                    entries={boards[20]}
                    maxRows={10}
                    compact
                    isAdmin={isAdmin}
                    isLoading={boardsLoading}
                    syncMode={syncMode}
                    onReset={() => handleResetModeLeaderboard(20)}
                  />
                </div>

                {/* Kanan Atas: Leaderboard 15 Soal */}
                <div data-testid="leaderboard-slot-15" className="min-w-0">
                  <QuizLeaderboard
                    mode={15}
                    entries={boards[15]}
                    maxRows={10}
                    compact
                    isAdmin={isAdmin}
                    isLoading={boardsLoading}
                    syncMode={syncMode}
                    onReset={() => handleResetModeLeaderboard(15)}
                  />
                </div>

                {/* Bawah Tengah: Leaderboard 10 Soal (lebar seragam & tepat di tengah di semua device) */}
                <div
                  data-testid="leaderboard-slot-10"
                  className="col-span-2 mx-auto w-[calc(50%-0.3125rem)] min-w-0 sm:w-[calc(50%-0.625rem)] lg:w-[calc(50%-0.75rem)]"
                >
                  <QuizLeaderboard
                    mode={10}
                    entries={boards[10]}
                    maxRows={10}
                    compact
                    isAdmin={isAdmin}
                    isLoading={boardsLoading}
                    syncMode={syncMode}
                    onReset={() => handleResetModeLeaderboard(10)}
                  />
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {phase === 'playing' && currentQuestion && (
          <motion.section
            key={`quiz-phase-playing-${phaseTransitionKey}`}
            variants={phaseVariants}
            initial="enter"
            animate="center"
            exit="exit"
            aria-label={t.quiz.heading}
            className="mx-auto max-w-3xl overflow-x-clip rounded-3xl border border-slate-200 bg-white p-5 will-change-transform dark:border-slate-800 dark:bg-slate-900 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 text-xs dark:border-slate-800 sm:text-sm">
              <div className="flex min-w-0 items-center gap-2 text-slate-700 dark:text-slate-300">
                <User
                  className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400"
                  aria-hidden="true"
                />
                <span className="truncate font-semibold text-slate-900 dark:text-white">
                  {lockedPlayerName}
                </span>
                <span
                  className="text-slate-300 dark:text-slate-700"
                  aria-hidden="true"
                >
                  ·
                </span>
                <span className="shrink-0 font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                  {t.quiz.questionCounter(currentIndex + 1, questions.length)}
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-600 tabular-nums dark:text-slate-300">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {formatDuration(elapsedSeconds)}
              </span>
            </div>

            {/* Bilah progres netral dinamis sesuai mode 10, 15, atau 20 soal */}
            <div
              className={`mt-4 grid gap-1 sm:gap-1.5 ${progressGridClass}`}
              role="progressbar"
              aria-valuenow={currentIndex + (selectedOptionId ? 1 : 0)}
              aria-valuemin={0}
              aria-valuemax={questions.length}
              aria-label={t.quiz.questionCounter(
                currentIndex + 1,
                questions.length
              )}
            >
              {questions.map((q, idx) => {
                const isAnswered = answers[q.id] !== undefined;
                const isCurrent = idx === currentIndex;
                const barColor = isAnswered
                  ? 'bg-blue-700 dark:bg-blue-500'
                  : isCurrent
                    ? 'bg-blue-300 dark:bg-blue-800'
                    : 'bg-slate-200 dark:bg-slate-800';
                return (
                  <div
                    key={q.id}
                    className={`h-2 rounded-full transition-colors duration-200 ${barColor}`}
                  />
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : {
                        opacity: 0,
                        x: -24,
                        transition: { duration: 0.18, ease: EXIT_EASE },
                      }
                }
                transition={{ duration: 0.26, ease: FAST_EASE }}
                className="mt-6 will-change-transform"
              >
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {currentQuestion.sourceLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {currentQuestion.type === 'multiple-choice'
                      ? t.quiz.typeMultipleChoice
                      : t.quiz.typeTrueFalse}
                  </span>
                </div>

                <div className="mt-3 rounded-2xl bg-blue-50/60 p-4 dark:bg-blue-950/40 sm:p-6">
                  <h2 className="text-lg font-bold leading-relaxed text-slate-900 dark:text-white sm:text-xl">
                    {currentQuestion.question}
                  </h2>
                </div>

                {currentQuestion.type === 'true-false' ? (
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4">
                    {currentQuestion.options.map((option, optIdx) => {
                      const isSelected = selectedOptionId === option.id;
                      const stateClasses = isSelected
                        ? 'border-blue-700 bg-blue-50 text-blue-950 dark:border-blue-500 dark:bg-blue-950/70 dark:text-blue-100'
                        : 'border-slate-200 bg-white text-slate-900 hover:border-blue-600 hover:bg-blue-50/50 active:scale-[0.99] dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:bg-blue-950/40';

                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleSelectOption(option.id)}
                          disabled={isAdvancing}
                          aria-pressed={isSelected}
                          className={`inline-flex min-h-[60px] w-full items-center justify-center rounded-2xl border-2 px-5 py-4 text-base font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:text-lg ${stateClasses}`}
                        >
                          <span>{option.label}</span>
                          <span className="sr-only">({optIdx + 1})</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-5 space-y-3 sm:mt-6">
                    {currentQuestion.options.map((option, optIdx) => {
                      const isSelected = selectedOptionId === option.id;
                      const letter = OPTION_LETTERS[optIdx] ?? String(optIdx + 1);

                      const cardClasses = isSelected
                        ? 'border-blue-700 bg-blue-50 text-blue-950 dark:border-blue-500 dark:bg-blue-950/70 dark:text-blue-100'
                        : 'border-slate-200 bg-white text-slate-900 hover:border-blue-500 hover:bg-blue-50/40 active:scale-[0.995] dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:bg-blue-950/40';

                      const badgeClasses = isSelected
                        ? 'bg-blue-700 text-white dark:bg-blue-600'
                        : 'bg-slate-100 text-slate-700 group-hover:bg-blue-100 group-hover:text-blue-800 dark:bg-slate-700 dark:text-slate-200 dark:group-hover:bg-blue-900 dark:group-hover:text-blue-200';

                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleSelectOption(option.id)}
                          disabled={isAdvancing}
                          aria-pressed={isSelected}
                          className={`group flex min-h-[58px] w-full items-start gap-3.5 rounded-2xl border-2 px-4 py-3.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:items-center sm:px-5 ${cardClasses}`}
                        >
                          <span
                            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors sm:mt-0 ${badgeClasses}`}
                          >
                            {letter}
                          </span>
                          <span className="flex-1 text-sm font-medium leading-relaxed sm:text-base">
                            {option.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.section>
        )}

        {phase === 'results' && (
          <motion.div
            key="quiz-phase-results"
            variants={phaseVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="space-y-8 will-change-transform"
          >
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
              <section
                aria-label={t.quiz.resultEyebrow}
                className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:col-span-7"
              >
                <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
                  {t.quiz.resultEyebrow} · {t.quiz.modeOptionLabel(selectedMode)} ·{' '}
                  {lockedPlayerName}
                </p>

                <h2 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
                  {evaluation.feedback.title}
                </h2>
                <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {evaluation.feedback.summary}
                </p>

                {isSubmittingScore ? (
                  <div
                    role="status"
                    className="mt-4 flex items-center gap-2.5 rounded-2xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs font-medium text-blue-900 dark:border-blue-800/60 dark:bg-blue-950/40 dark:text-blue-200 sm:text-sm"
                  >
                    <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.quiz.savingScore}</span>
                  </div>
                ) : (
                  recordStatus && (
                    <div
                      role="status"
                      className={`mt-4 flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-xs font-medium leading-relaxed sm:text-sm ${
                        recordStatus === 'not-improved'
                          ? 'border-amber-200 bg-amber-50/80 text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200'
                          : 'border-emerald-200 bg-emerald-50/80 text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-200'
                      }`}
                    >
                      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {recordStatus === 'created' && t.quiz.recordCreatedNote}
                        {recordStatus === 'improved' &&
                          t.quiz.recordImprovedNote(
                            previousBestForPlayer?.score ?? 0,
                            formatDuration(
                              previousBestForPlayer?.durationSeconds ?? 0
                            )
                          )}
                        {recordStatus === 'not-improved' &&
                          t.quiz.recordNotImprovedNote(
                            previousBestForPlayer?.score ?? evaluation.correctCount,
                            evaluation.totalCount,
                            formatDuration(
                              previousBestForPlayer?.durationSeconds ??
                                elapsedSeconds
                            )
                          )}
                      </span>
                    </div>
                  )
                )}

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-blue-50 p-4 tabular-nums dark:bg-blue-950/50">
                    <p className="text-xs font-semibold text-blue-800 dark:text-blue-300">
                      {t.quiz.finalScoreLabel}
                    </p>
                    <p className="mt-1 font-[var(--font-display)] text-3xl font-extrabold text-blue-800 dark:text-blue-300">
                      {evaluation.correctCount} / {evaluation.totalCount}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-blue-700 dark:text-blue-400">
                      {t.quiz.correctLabel} {evaluation.correctCount} ·{' '}
                      {t.quiz.wrongLabel} {wrongCount}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-100 p-4 tabular-nums dark:bg-slate-800">
                    <p className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                      <Trophy
                        className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400"
                        aria-hidden="true"
                      />
                      <span>{t.quiz.bestScoreLabel}</span>
                    </p>
                    <p className="mt-1 font-[var(--font-display)] text-3xl font-extrabold text-slate-900 dark:text-white">
                      {topEntryForMode
                        ? `${topEntryForMode.score} / ${selectedMode}`
                        : '-'}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-medium text-slate-600 dark:text-slate-400">
                      {!topEntryForMode
                        ? t.quiz.noRecordYet
                        : isNewRecord
                          ? `${t.quiz.newBestBadge} (${formatDuration(topEntryForMode.durationSeconds)})`
                          : `${topEntryForMode.playerName} · ${formatDuration(topEntryForMode.durationSeconds)}`}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-100 p-4 tabular-nums dark:bg-slate-800">
                    <p className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                      <Clock
                        className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400"
                        aria-hidden="true"
                      />
                      <span>
                        {language === 'en' ? 'Rank & Time' : 'Peringkat & Waktu'}
                      </span>
                    </p>
                    <p className="mt-1 font-[var(--font-display)] text-3xl font-extrabold text-slate-900 dark:text-white">
                      {latestRank ? `#${latestRank}` : '-'}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                      {formatDuration(elapsedSeconds)} · {evaluation.percentage}%
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-3 border-t border-slate-200 pt-6 dark:border-slate-800 sm:flex-row sm:flex-wrap">
                  <button
                    type="button"
                    disabled={isSubmittingScore}
                    onClick={() => startFreshSession()}
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 active:scale-[0.99] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 sm:w-auto sm:px-6 sm:whitespace-nowrap"
                  >
                    <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.quiz.playAgainBtn(selectedMode)}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleBackToLobby}
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 sm:w-auto sm:px-5"
                  >
                    <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.quiz.backToLobbyBtn}</span>
                  </button>
                </div>
              </section>

              <div className="lg:col-span-5">
                <QuizLeaderboard
                  mode={selectedMode}
                  entries={currentModeBoard}
                  highlightEntryId={latestEntryId}
                  maxRows={10}
                  isAdmin={isAdmin}
                  syncMode={syncMode}
                  onReset={() => handleResetModeLeaderboard(selectedMode)}
                />
              </div>
            </div>

            <section
              aria-labelledby="pembahasan-heading"
              className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
                    {t.quiz.reviewHeading}
                  </p>
                  <h2
                    id="pembahasan-heading"
                    className="mt-1 text-2xl font-bold text-slate-900 dark:text-white"
                  >
                    {language === 'en'
                      ? `All Question Explanations (${evaluation.totalCount})`
                      : `Pembahasan Seluruh Soal (${evaluation.totalCount})`}
                  </h2>
                </div>

                <div
                  role="group"
                  aria-label={t.quiz.reviewHeading}
                  className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-semibold tabular-nums dark:bg-slate-800 sm:text-sm"
                >
                  {(
                    [
                      {
                        id: 'all' as const,
                        label: `${language === 'en' ? 'All' : 'Semua'} (${evaluation.totalCount})`,
                        activeClass: 'text-slate-900 dark:text-white',
                      },
                      {
                        id: 'wrong' as const,
                        label: `${t.quiz.wrongLabel} (${wrongCount})`,
                        activeClass: 'text-rose-700 dark:text-rose-400',
                      },
                      {
                        id: 'correct' as const,
                        label: `${t.quiz.correctLabel} (${evaluation.correctCount})`,
                        activeClass: 'text-emerald-700 dark:text-emerald-400',
                      },
                    ]
                  ).map((tab) => {
                    const active = reviewFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setReviewFilter(tab.id)}
                        aria-pressed={active}
                        className={`relative min-h-[40px] rounded-lg px-3 py-1.5 whitespace-nowrap transition-colors ${
                          active
                            ? tab.activeClass
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="quiz-review-filter-pill"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0.01 }
                                : { duration: 0.3, ease: FAST_EASE }
                            }
                            className="absolute inset-0 rounded-lg bg-white shadow-sm dark:bg-slate-900"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={reviewFilter}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0, transition: { duration: 0.01 } }
                      : {
                          opacity: 0,
                          y: -6,
                          transition: { duration: 0.16, ease: EXIT_EASE },
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.01 }
                      : { duration: 0.24, ease: FAST_EASE }
                  }
                >
                  {filteredReviews.length === 0 ? (
                    <div className="mt-6 rounded-2xl bg-slate-50 p-6 text-center text-sm text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                      {reviewFilter === 'wrong'
                        ? language === 'en'
                          ? 'Awesome! You had zero incorrect answers in this run.'
                          : 'Hebat! Tidak ada jawaban yang salah pada sesi kuis ini.'
                        : language === 'en'
                          ? 'No correct answers in this run yet. Review all explanations under All.'
                          : 'Belum ada jawaban benar pada sesi ini. Pelajari pembahasan di tab Semua.'}
                    </div>
                  ) : (
                    <div className="mt-6 divide-y divide-slate-200 dark:divide-slate-800">
                      {filteredReviews.map((review) => {
                        const originalIndex =
                          evaluation.reviews.findIndex(
                            (r) => r.question.id === review.question.id
                          ) + 1;

                        return (
                          <article
                            key={review.question.id}
                            className="py-6 first:pt-2 last:pb-0"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                              <span className="font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                                {language === 'en' ? 'Question' : 'Soal'}{' '}
                                {originalIndex} · {review.question.sourceLabel}
                              </span>

                              <span
                                className={`inline-flex items-center gap-1.5 font-semibold ${
                                  review.isCorrect
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-rose-700 dark:text-rose-400'
                                }`}
                              >
                                {review.isCorrect ? (
                                  <CheckCircle2
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <XCircle
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                  />
                                )}
                                {review.isCorrect
                                  ? t.quiz.badgeCorrect
                                  : t.quiz.badgeWrong}
                              </span>
                            </div>

                            <h3 className="mt-2.5 text-base font-bold leading-relaxed text-slate-900 dark:text-white">
                              {review.question.question}
                            </h3>

                            <div className="mt-3 space-y-1.5 text-sm">
                              <p className="text-slate-600 dark:text-slate-300">
                                {t.quiz.yourAnswerLabel}{' '}
                                <strong
                                  className={
                                    review.isCorrect
                                      ? 'text-emerald-800 dark:text-emerald-300'
                                      : 'text-rose-700 dark:text-rose-400'
                                  }
                                >
                                  {review.userOptionLabel ?? '-'}
                                </strong>
                              </p>
                              {!review.isCorrect && (
                                <p className="text-slate-600 dark:text-slate-300">
                                  {t.quiz.correctAnswerLabel}{' '}
                                  <strong className="text-blue-800 dark:text-blue-300">
                                    {review.correctOptionLabel}
                                  </strong>
                                </p>
                              )}
                            </div>

                            <p className="mt-3 rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-200 sm:text-base">
                              {review.question.explanation}
                            </p>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
