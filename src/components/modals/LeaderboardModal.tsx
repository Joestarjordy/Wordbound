import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Crown,
  Loader2,
  Medal,
  RefreshCw,
  Send,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  LeaderboardEntry,
  fetchTopLeaderboard,
  loadSavedNickname,
  submitLeaderboardScore,
} from '../../services/leaderboard';
import { soundEngine } from '../../utils/sound';

interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentScore: number;
  highestStage: number;
  highlightSubmitPrompt?: boolean;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  isOpen,
  onClose,
  currentScore,
  highestStage,
  highlightSubmitPrompt = false,
}) => {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const [nickname, setNickname] = useState(() => loadSavedNickname());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedEntryId, setSubmittedEntryId] = useState<string | null>(null);
  const [submitSuccessMessage, setSubmitSuccessMessage] = useState<string | null>(null);

  const loadRankings = useCallback(async () => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const topEntries = await fetchTopLeaderboard(10);
      setEntries(topEntries);
    } catch (err) {
      setFetchError(
        err instanceof Error ? err.message : 'Could not load cloud rankings right now.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;

    setSubmitError(null);
    setSubmitSuccessMessage(null);
    setIsLoading(true);
    setFetchError(null);

    fetchTopLeaderboard(10)
      .then((topEntries) => {
        if (!cancelled) {
          setEntries(topEntries);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setFetchError(
            err instanceof Error ? err.message : 'Could not load cloud rankings right now.'
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmedName = nickname.trim();
  const isNameValid = trimmedName.length >= 1 && trimmedName.length <= 20;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!isNameValid) {
      setSubmitError('Enter a nickname between 1 and 20 characters.');
      soundEngine.playTileResult('absent');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccessMessage(null);

    try {
      const created = await submitLeaderboardScore({
        playerName: trimmedName,
        score: currentScore,
        highestStage,
      });
      setSubmittedEntryId(created.id);
      setSubmitSuccessMessage(
        `Submitted ${created.score.toLocaleString()} PTS (Stage ${created.highest_stage}) as "${created.player_name}"!`
      );
      soundEngine.playUnlockSound();
      await loadRankings();
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Failed to submit your score. Please try again.'
      );
      soundEngine.playTileResult('absent');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-2.5 sm:p-4 bg-black/80 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="leaderboard-modal-title"
    >
      <div className="relative w-full max-w-lg max-h-[92dvh] flex flex-col bg-[#141224] border-4 border-amber-400 rounded-lg shadow-[0_0_32px_rgba(251,191,36,0.35)] pixel-border-gold overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#1b1833] border-b-2 border-[#3b385e] shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-300 shrink-0">
              <Trophy className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2
                id="leaderboard-modal-title"
                className="font-pixel text-xs sm:text-sm text-amber-300 tracking-wider truncate"
              >
                HALL OF HEROES
              </h2>
              <p className="font-silkscreen text-[10px] text-gray-400 truncate">
                Campaign Top 10 · No Login Required
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playKeyClick();
                void loadRankings();
              }}
              disabled={isLoading}
              aria-label="Refresh leaderboard"
              title="Refresh Top 10"
              className="pixel-btn bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-600 p-1.5 rounded cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playKeyClick();
                onClose();
              }}
              aria-label="Close leaderboard"
              className="pixel-btn bg-slate-800 hover:bg-rose-900 text-gray-300 hover:text-white border border-slate-600 p-1.5 rounded cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Body (Scrollable for small/mobile screens) */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3.5">
          {/* Submit Score Card */}
          <form
            onSubmit={handleSubmit}
            className={`rounded-lg p-3 border-2 ${
              highlightSubmitPrompt
                ? 'bg-amber-950/35 border-amber-400/80 shadow-[0_0_16px_rgba(251,191,36,0.2)]'
                : 'bg-[#1b1932]/90 border-[#3b385e]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="font-pixel text-[9px] sm:text-[10px] text-amber-300 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                SUBMIT YOUR RECORD
              </span>
              <div className="flex items-center gap-2 font-pixel text-[9px]">
                <span className="px-1.5 py-0.5 rounded bg-black/50 border border-amber-400/40 text-amber-200">
                  {currentScore.toLocaleString()} PTS
                </span>
                <span className="px-1.5 py-0.5 rounded bg-black/50 border border-sky-400/40 text-sky-300">
                  STAGE {highestStage}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <label htmlFor="leaderboard-nickname" className="sr-only">
                  Knight Nickname (1 to 20 characters)
                </label>
                <input
                  id="leaderboard-nickname"
                  type="text"
                  value={nickname}
                  onChange={(e) => {
                    setNickname(e.target.value.slice(0, 20));
                    if (submitError) setSubmitError(null);
                  }}
                  maxLength={20}
                  placeholder="Enter knight nickname..."
                  disabled={isSubmitting}
                  className="w-full bg-slate-950/90 text-gray-100 placeholder-gray-500 border-2 border-slate-600 focus:border-amber-400 rounded px-2.5 py-2 pr-12 font-silkscreen text-xs focus:outline-none transition-colors"
                />
                <span className="absolute right-2.5 top-1/2 -translate-y-1/2 font-mono text-[10px] text-gray-500 pointer-events-none">
                  {trimmedName.length}/20
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !isNameValid}
                className="pixel-btn bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-gray-500 text-white font-pixel text-[9px] sm:text-[10px] px-3.5 py-2 rounded border border-emerald-400 disabled:border-slate-700 cursor-pointer disabled:cursor-not-allowed flex items-center justify-center gap-1.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>SAVING...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>POST SCORE</span>
                  </>
                )}
              </button>
            </div>

            {submitError && (
              <div
                role="alert"
                className="mt-2 flex items-center gap-1.5 text-[10px] font-silkscreen text-rose-300 bg-rose-950/60 border border-rose-500/60 rounded px-2.5 py-1.5"
              >
                <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            {submitSuccessMessage && (
              <div
                role="status"
                className="mt-2 flex items-center gap-1.5 text-[10px] font-silkscreen text-emerald-200 bg-emerald-950/60 border border-emerald-500/60 rounded px-2.5 py-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{submitSuccessMessage}</span>
              </div>
            )}
          </form>

          {/* Top 10 Rankings Table */}
          <div className="bg-[#100e1d] border-2 border-[#2d294a] rounded-lg overflow-hidden">
            <div className="grid grid-cols-[44px_1fr_72px_92px] sm:grid-cols-[52px_1fr_84px_110px] items-center px-3 py-2 bg-[#1c1934] border-b border-[#342f57] font-pixel text-[8px] sm:text-[9px] text-gray-400">
              <span>RANK</span>
              <span>KNIGHT</span>
              <span className="text-center">STAGE</span>
              <span className="text-right">SCORE</span>
            </div>

            {isLoading && entries.length === 0 ? (
              <div className="p-5 flex flex-col items-center justify-center gap-2 text-sky-300">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="font-pixel text-[9px]">LOADING TOP 10 RANKINGS...</span>
              </div>
            ) : fetchError ? (
              <div className="p-4 text-center space-y-2.5">
                <div className="flex items-center justify-center gap-1.5 text-rose-300 font-silkscreen text-xs">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{fetchError}</span>
                </div>
                <button
                  type="button"
                  onClick={() => void loadRankings()}
                  className="pixel-btn bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-400/60 px-3 py-1.5 rounded font-pixel text-[9px] cursor-pointer"
                >
                  TRY AGAIN
                </button>
              </div>
            ) : entries.length === 0 ? (
              <div className="p-6 text-center space-y-1">
                <Trophy className="w-7 h-7 text-amber-400/60 mx-auto mb-1" />
                <p className="font-pixel text-[10px] text-amber-300">NO CHAMPIONS YET</p>
                <p className="font-silkscreen text-[11px] text-gray-400">
                  Be the first knight to claim #1 on the global leaderboard!
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-slate-800/80">
                {entries.map((entry, idx) => {
                  const rank = idx + 1;
                  const isMine = submittedEntryId === entry.id;
                  const rowHighlight = isMine
                    ? 'bg-emerald-950/55 ring-1 ring-inset ring-emerald-400/60'
                    : rank === 1
                    ? 'bg-amber-950/30'
                    : rank === 2
                    ? 'bg-slate-800/35'
                    : rank === 3
                    ? 'bg-orange-950/25'
                    : 'bg-transparent';

                  return (
                    <li
                      key={entry.id}
                      className={`grid grid-cols-[44px_1fr_72px_92px] sm:grid-cols-[52px_1fr_84px_110px] items-center px-3 py-2 text-xs transition-colors ${rowHighlight}`}
                    >
                      <div className="flex items-center gap-1 font-pixel text-[10px]">
                        {rank === 1 ? (
                          <Crown className="w-4 h-4 text-amber-400 shrink-0" aria-label="Rank 1" />
                        ) : rank === 2 ? (
                          <Medal className="w-4 h-4 text-slate-300 shrink-0" aria-label="Rank 2" />
                        ) : rank === 3 ? (
                          <Medal className="w-4 h-4 text-amber-600 shrink-0" aria-label="Rank 3" />
                        ) : (
                          <span className="text-gray-400 pl-0.5">#{rank}</span>
                        )}
                      </div>

                      <div className="min-w-0 pr-2 flex items-center gap-1.5">
                        <span
                          className={`font-silkscreen text-xs truncate ${
                            rank === 1
                              ? 'text-amber-200 font-bold'
                              : isMine
                              ? 'text-emerald-200 font-bold'
                              : 'text-gray-100'
                          }`}
                          title={entry.player_name}
                        >
                          {entry.player_name}
                        </span>
                        {isMine && (
                          <span className="font-pixel text-[7px] px-1 py-0.2 rounded bg-emerald-500/25 text-emerald-300 border border-emerald-400/60 shrink-0">
                            YOU
                          </span>
                        )}
                      </div>

                      <div className="text-center font-pixel text-[9px] text-sky-300">
                        STG {entry.highest_stage}
                      </div>

                      <div className="text-right font-pixel text-[9px] sm:text-[10px] text-amber-300 whitespace-nowrap">
                        {entry.score.toLocaleString()}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
