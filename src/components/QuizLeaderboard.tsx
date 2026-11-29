import { useState } from 'react';
import { Clock, Medal, RotateCcw, Trophy } from 'lucide-react';
import { useAppPreferences } from '../context/AppPreferencesContext';
import type { LeaderboardEntry } from '../types/literacy';
import { formatDuration } from '../utils/quizEngine';

interface QuizLeaderboardProps {
  entries: LeaderboardEntry[];
  highlightEntryId?: string | null;
  maxRows?: number;
  onReset?: () => void;
}

export default function QuizLeaderboard({
  entries,
  highlightEntryId = null,
  maxRows = 10,
  onReset,
}: QuizLeaderboardProps) {
  const { language, t } = useAppPreferences();
  const [confirmingReset, setConfirmingReset] = useState(false);
  const visibleEntries = entries.slice(0, maxRows);

  const handleConfirmReset = () => {
    setConfirmingReset(false);
    onReset?.();
  };

  return (
    <section
      aria-labelledby="leaderboard-heading"
      className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-7"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
            {language === 'en' ? 'Device Leaderboard' : 'Leaderboard Perangkat'}
          </p>
          <h2
            id="leaderboard-heading"
            className="mt-1 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl"
          >
            {t.leaderboard.title}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {t.leaderboard.subtitle}
          </p>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-400">
          <Trophy className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>

      {visibleEntries.length > 0 && onReset && (
        <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          {confirmingReset ? (
            <>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                {t.leaderboard.confirmResetLabel}
              </span>
              <button
                type="button"
                data-testid="leaderboard-reset-confirm"
                onClick={handleConfirmReset}
                className="inline-flex min-h-[34px] items-center justify-center rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
              >
                {t.leaderboard.confirmYes}
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="inline-flex min-h-[34px] items-center justify-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {t.leaderboard.confirmCancel}
              </button>
            </>
          ) : (
            <button
              type="button"
              data-testid="leaderboard-reset-trigger"
              onClick={() => setConfirmingReset(true)}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-rose-800 dark:hover:bg-rose-950/50 dark:hover:text-rose-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.leaderboard.resetBtn}</span>
            </button>
          )}
        </div>
      )}

      {visibleEntries.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center dark:border-slate-700 dark:bg-slate-800/40">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            {t.leaderboard.emptyTitle}
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t.leaderboard.emptyDesc}
          </p>
        </div>
      ) : (
        <ol
          aria-label={t.leaderboard.title}
          className="mt-5 divide-y divide-slate-100 dark:divide-slate-800"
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
                data-testid="leaderboard-row"
                className={`flex items-center justify-between gap-3 rounded-2xl px-3 py-3 transition-colors ${
                  isHighlighted
                    ? 'bg-blue-50/90 ring-1 ring-blue-200 dark:bg-blue-950/50 dark:ring-blue-800'
                    : ''
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold tabular-nums ${rankStyle}`}
                    aria-label={`${language === 'en' ? 'Rank' : 'Peringkat'} ${rank}`}
                  >
                    {rank <= 3 ? (
                      <Medal className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      `#${rank}`
                    )}
                  </span>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                      {entry.playerName}
                      {isHighlighted && (
                        <span className="ml-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
                          ({t.leaderboard.youBadge})
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 flex items-center gap-2 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                      <span>
                        {language === 'en' ? `Rank #${rank}` : `Peringkat #${rank}`}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {formatDuration(entry.durationSeconds)}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-right tabular-nums">
                  <p className="text-base font-extrabold text-blue-800 dark:text-blue-300 sm:text-lg">
                    {entry.score} / {entry.totalQuestions}
                  </p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {entry.percentage}% {language === 'en' ? 'correct' : 'benar'}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
