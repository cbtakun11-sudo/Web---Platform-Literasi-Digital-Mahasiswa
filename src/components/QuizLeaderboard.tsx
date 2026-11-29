import { useState } from 'react';
import { Clock, Cloud, HardDrive, Medal, RotateCcw, Trophy } from 'lucide-react';
import { useAppPreferences } from '../context/AppPreferencesContext';
import type {
  LeaderboardEntry,
  LeaderboardSyncMode,
  QuizMode,
} from '../types/literacy';
import { formatDuration } from '../utils/quizEngine';

interface QuizLeaderboardProps {
  mode: QuizMode;
  entries: LeaderboardEntry[];
  highlightEntryId?: string | null;
  maxRows?: number;
  compact?: boolean;
  isAdmin?: boolean;
  isLoading?: boolean;
  syncMode?: LeaderboardSyncMode;
  onReset?: () => Promise<void> | void;
}

export default function QuizLeaderboard({
  mode,
  entries,
  highlightEntryId = null,
  maxRows = 10,
  compact = false,
  isAdmin = false,
  isLoading = false,
  syncMode = 'local',
  onReset,
}: QuizLeaderboardProps) {
  const { language, t } = useAppPreferences();
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  // Selalu batasi tampilan maksimal Top 10
  const visibleEntries = entries.slice(0, Math.min(maxRows, 10));
  const headingId = `leaderboard-heading-${mode}`;

  const handleConfirmReset = async () => {
    if (!onReset || isResetting) return;
    setIsResetting(true);
    try {
      await onReset();
    } finally {
      setIsResetting(false);
      setConfirmingReset(false);
    }
  };

  return (
    <section
      aria-labelledby={headingId}
      data-testid={`leaderboard-card-${mode}`}
      className={`min-w-0 rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 sm:rounded-3xl ${
        compact ? 'p-3 sm:p-5 lg:p-6' : 'p-5 sm:p-7'
      }`}
    >
      <div className="flex items-start justify-between gap-1.5 sm:gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10px] font-semibold text-blue-700 dark:text-blue-400 sm:text-xs">
            <span className="shrink-0">{t.leaderboard.topTenTag}</span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
              {syncMode === 'cloud' ? (
                <Cloud
                  className="h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
              ) : (
                <HardDrive className="h-3 w-3 shrink-0" aria-hidden="true" />
              )}
              <span className="truncate">
                {syncMode === 'cloud'
                  ? t.leaderboard.cloudLabel
                  : t.leaderboard.localLabel}
              </span>
            </span>
          </div>

          <h3
            id={headingId}
            className={`mt-1 font-bold leading-snug text-slate-900 dark:text-white ${
              compact ? 'text-[11px] sm:text-lg lg:text-xl' : 'text-xl sm:text-2xl'
            }`}
          >
            {t.leaderboard.titleForMode(mode)}
          </h3>

          {!compact && (
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t.leaderboard.subtitle}
            </p>
          )}
        </div>

        <div
          className={`flex shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-400 sm:rounded-xl ${
            compact ? 'h-6 w-6 sm:h-10 sm:w-10' : 'h-10 w-10'
          }`}
        >
          <Trophy
            className={compact ? 'h-3 w-3 sm:h-5 sm:w-5' : 'h-5 w-5'}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Tombol Reset HANYA muncul jika Admin terverifikasi sudah login */}
      {isAdmin && visibleEntries.length > 0 && onReset && (
        <div className="mt-3 flex flex-wrap items-center justify-end gap-1.5 border-b border-slate-100 pb-2.5 dark:border-slate-800 sm:mt-4 sm:gap-2 sm:pb-3">
          {confirmingReset ? (
            <>
              <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 sm:text-xs">
                {t.leaderboard.confirmResetLabel}
              </span>
              <button
                type="button"
                disabled={isResetting}
                data-testid={`leaderboard-reset-confirm-${mode}`}
                onClick={handleConfirmReset}
                className="inline-flex min-h-[30px] items-center justify-center rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-rose-700 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 sm:min-h-[34px] sm:px-3 sm:text-xs"
              >
                {isResetting ? t.leaderboard.resettingBtn : t.leaderboard.confirmYes}
              </button>
              <button
                type="button"
                disabled={isResetting}
                onClick={() => setConfirmingReset(false)}
                className="inline-flex min-h-[30px] items-center justify-center rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 sm:min-h-[34px] sm:px-3 sm:text-xs"
              >
                {t.leaderboard.confirmCancel}
              </button>
            </>
          ) : (
            <button
              type="button"
              data-testid={`leaderboard-reset-trigger-${mode}`}
              onClick={() => setConfirmingReset(true)}
              className="inline-flex min-h-[30px] items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-rose-800 dark:hover:bg-rose-950/50 dark:hover:text-rose-300 sm:min-h-[34px] sm:gap-1.5 sm:px-3 sm:text-xs"
            >
              <RotateCcw className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              <span>{t.leaderboard.resetBtn}</span>
            </button>
          )}
        </div>
      )}

      {isLoading && visibleEntries.length === 0 ? (
        <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/70 p-4 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400 sm:mt-5 sm:rounded-2xl sm:p-6 sm:text-sm">
          {t.leaderboard.loadingLabel}
        </div>
      ) : visibleEntries.length === 0 ? (
        <div
          className={`mt-3 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 text-center dark:border-slate-700 dark:bg-slate-800/40 sm:mt-5 sm:rounded-2xl ${
            compact ? 'p-3.5 sm:p-5' : 'p-6'
          }`}
        >
          <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 sm:text-sm">
            {t.leaderboard.emptyTitle}
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 sm:text-xs">
            {t.leaderboard.emptyDescMode(mode)}
          </p>
        </div>
      ) : (
        <ol
          aria-label={t.leaderboard.titleForMode(mode)}
          className={`divide-y divide-slate-100 dark:divide-slate-800 ${
            compact ? 'mt-3 sm:mt-4' : 'mt-5'
          }`}
        >
          {visibleEntries.map((entry, idx) => {
            const rank = idx + 1;
            const isHighlighted =
              highlightEntryId !== null && entry.id === highlightEntryId;

            const rankStyle =
              rank === 1
                ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200'
                : rank === 2
                  ? 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100'
                  : rank === 3
                    ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-200'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300';

            return (
              <li
                key={entry.id}
                data-testid={`leaderboard-row-${mode}`}
                className={`flex min-w-0 items-center justify-between gap-1.5 rounded-xl transition-colors sm:gap-3 sm:rounded-2xl ${
                  compact ? 'px-1.5 py-2 sm:px-3 sm:py-2.5' : 'px-3 py-3'
                } ${
                  isHighlighted
                    ? 'bg-blue-50/90 ring-1 ring-blue-200 dark:bg-blue-950/50 dark:ring-blue-800'
                    : ''
                }`}
              >
                <div className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-3">
                  <span
                    className={`flex shrink-0 items-center justify-center rounded-lg font-bold tabular-nums sm:rounded-xl ${rankStyle} ${
                      compact
                        ? 'h-6 w-6 text-[10px] sm:h-8 sm:w-8 sm:text-xs'
                        : 'h-8 w-8 text-xs'
                    }`}
                    aria-label={`${language === 'en' ? 'Rank' : 'Peringkat'} ${rank}`}
                  >
                    {rank <= 3 ? (
                      <Medal
                        className={compact ? 'h-3 w-3 sm:h-4 sm:w-4' : 'h-4 w-4'}
                        aria-hidden="true"
                      />
                    ) : (
                      `#${rank}`
                    )}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p
                      className={`truncate font-bold text-slate-900 dark:text-white ${
                        compact ? 'text-[11px] sm:text-sm' : 'text-sm sm:text-base'
                      }`}
                    >
                      {entry.playerName}
                      {isHighlighted && (
                        <span className="ml-1 text-[10px] font-semibold text-blue-700 dark:text-blue-400 sm:ml-1.5 sm:text-xs">
                          ({t.leaderboard.youBadge})
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-500 tabular-nums dark:text-slate-400 sm:gap-1.5 sm:text-xs">
                      <span className="inline-flex items-center gap-0.5 sm:gap-1">
                        <Clock className="h-2.5 w-2.5 shrink-0 sm:h-3 sm:w-3" aria-hidden="true" />
                        {formatDuration(entry.durationSeconds)}
                      </span>
                      {!compact && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>
                            {language === 'en' ? `Rank #${rank}` : `Peringkat #${rank}`}
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-right tabular-nums">
                  <p
                    className={`font-extrabold text-blue-800 dark:text-blue-300 ${
                      compact ? 'text-[11px] sm:text-base' : 'text-base sm:text-lg'
                    }`}
                  >
                    {entry.score}/{entry.totalQuestions}
                  </p>
                  {!compact && (
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {entry.percentage}% {language === 'en' ? 'correct' : 'benar'}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
