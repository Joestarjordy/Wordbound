import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Crown,
  Loader2,
  Lock,
  Medal,
  RefreshCw,
  Send,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { DifficultyLevel } from '../../types/game';
import { DIFFICULTY_THRESHOLDS } from '../../data/stages';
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
  activeDifficulty: DifficultyLevel;
  lockToActiveDifficulty?: boolean;
  unlockedDifficulties: DifficultyLevel[];
  currentScore: number;
  highestStagesByDifficulty: Record<DifficultyLevel, number>;
  highlightSubmitPrompt?: boolean;
}

const DIFFICULTY_TABS: readonly {
  id: DifficultyLevel;
  label: string;
  subtitle: string;
  activeTabClass: string;
  badgeClass: string;
  stageBadgeClass: string;
}[] = [
  {
    id: 'easy',
    label: 'EASY',
    subtitle: 'Common Realm',
    activeTabClass:
      'bg-emerald-950/90 border-emerald-400 text-emerald-200 shadow-[0_0_12px_rgba(16,185,129,0.3)]',
    badgeClass: 'bg-emerald-950/80 border-emerald-400/70 text-emerald-300',
    stageBadgeClass: 'text-emerald-300',
  },
  {
    id: 'medium',
    label: 'MEDIUM',
    subtitle: 'Academic Realm',
    activeTabClass:
      'bg-sky-950/90 border-sky-400 text-sky-200 shadow-[0_0_12px_rgba(56,189,248,0.3)]',
    badgeClass: 'bg-sky-950/80 border-sky-400/70 text-sky-300',
    stageBadgeClass: 'text-sky-300',
  },
  {
    id: 'hard',
    label: 'HARD',
    subtitle: 'Arcane Realm',
    activeTabClass:
      'bg-rose-950/90 border-rose-400 text-rose-200 shadow-[0_0_12px_rgba(244,63,94,0.3)]',
    badgeClass: 'bg-rose-950/80 border-rose-400/70 text-rose-300',
    stageBadgeClass: 'text-rose-300',
  },
];

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  isOpen,
  onClose,
  activeDifficulty,
  lockToActiveDifficulty = false,
  unlockedDifficulties,
  currentScore,
  highestStagesByDifficulty,
  highlightSubmitPrompt = false,
}) => {
  const [selectedDifficulty, setSelectedDifficulty] =
    useState<DifficultyLevel>(activeDifficulty);
  const effectiveDifficulty: DifficultyLevel = lockToActiveDifficulty
    ? activeDifficulty
    : selectedDifficulty;
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const [nickname, setNickname] = useState(() => loadSavedNickname());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedEntryId, setSubmittedEntryId] = useState<string | null>(null);
  const [submitSuccessMessage, setSubmitSuccessMessage] = useState<string | null>(null);

  // Sync default selected tab with the player's current Campaign difficulty whenever opened
  useEffect(() => {
    if (isOpen) {
      setSelectedDifficulty(activeDifficulty);
      setSubmitError(null);
      setSubmitSuccessMessage(null);
    }
  }, [isOpen, activeDifficulty]);

  const loadRankings = useCallback(async (difficulty: DifficultyLevel) => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const topEntries = await fetchTopLeaderboard(difficulty, 10);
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

    setIsLoading(true);
    setFetchError(null);

    fetchTopLeaderboard(effectiveDifficulty, 10)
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
  }, [isOpen, effectiveDifficulty]);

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

  const activeTabMeta =
    DIFFICULTY_TABS.find((t) => t.id === effectiveDifficulty) || DIFFICULTY_TABS[0];
  const isSelectedTierUnlocked = unlockedDifficulties.includes(effectiveDifficulty);
  const selectedHighestStage = highestStagesByDifficulty[effectiveDifficulty] || 1;
  const trimmedName = nickname.trim();
  const isNameValid = trimmedName.length >= 1 && trimmedName.length <= 20;

  const handleSelectTab = (diff: DifficultyLevel) => {
    if (lockToActiveDifficulty || diff === effectiveDifficulty) return;
    soundEngine.playKeyClick();
    setSelectedDifficulty(diff);
    setSubmitError(null);
    setSubmitSuccessMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting || !isSelectedTierUnlocked) return;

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
        difficulty: effectiveDifficulty,
        score: currentScore,
        highestStage: selectedHighestStage,
      });
      setSubmittedEntryId(created.id);
      setSubmitSuccessMessage(
        `Posted ${created.score.toLocaleString()} PTS (Stage ${created.highest_stage}) to the ${effectiveDifficulty.toUpperCase()} leaderboard as "${created.player_name}"!`
      );
      soundEngine.playUnlockSound();
      await loadRankings(effectiveDifficulty);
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
                {lockToActiveDifficulty
                  ? `${activeTabMeta.label} Mode Top 10 · ${activeTabMeta.subtitle}`
                  : 'Campaign Top 10 · Easy, Medium & Hard Boards'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playKeyClick();
                void loadRankings(effectiveDifficulty);
              }}
              disabled={isLoading}
              aria-label={`Refresh ${effectiveDifficulty} leaderboard`}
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

        {/* Active Difficulty Banner (during gameplay) OR Difficulty Board Tabs (from Main Menu) */}
        {lockToActiveDifficulty ? (
          <div className="px-3.5 py-2 bg-[#17152b] border-b border-[#2e2a4d] shrink-0 flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border font-pixel text-[9px] sm:text-[10px] ${activeTabMeta.badgeClass}`}
            >
              <Trophy className="w-3 h-3 shrink-0" />
              <span>{activeTabMeta.label} MODE LEADERBOARD</span>
            </span>
            <span className="font-silkscreen text-[10px] text-gray-400">
              {activeTabMeta.subtitle}
            </span>
          </div>
        ) : (
          <div
            role="tablist"
            aria-label="Campaign Leaderboard Difficulties"
            className="grid grid-cols-3 gap-1.5 px-3.5 pt-3 pb-2 bg-[#17152b] border-b border-[#2e2a4d] shrink-0"
          >
            {DIFFICULTY_TABS.map((tab) => {
              const isSelected = effectiveDifficulty === tab.id;
              const isUnlocked = unlockedDifficulties.includes(tab.id);
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectTab(tab.id)}
                  className={`px-2 py-2 rounded border-2 text-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                    isSelected
                      ? tab.activeTabClass
                      : 'bg-slate-900/75 border-slate-700/90 text-gray-400 hover:border-slate-500 hover:text-gray-200'
                  }`}
                >
                  <div className="font-pixel text-[9px] sm:text-[10px] flex items-center justify-center gap-1">
                    {!isUnlocked && <Lock className="w-2.5 h-2.5 text-amber-400 shrink-0" />}
                    <span>{tab.label}</span>
                  </div>
                  <div className="font-silkscreen text-[8px] sm:text-[9px] opacity-80 truncate mt-0.5">
                    {tab.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Body (Scrollable for small/mobile screens) */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3.5">
          {/* Submit Score Card */}
          <form
            onSubmit={handleSubmit}
            className={`rounded-lg p-3 border-2 ${
              highlightSubmitPrompt && effectiveDifficulty === activeDifficulty
                ? 'bg-amber-950/35 border-amber-400/80 shadow-[0_0_16px_rgba(251,191,36,0.2)]'
                : 'bg-[#1b1932]/90 border-[#3b385e]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="font-pixel text-[9px] sm:text-[10px] text-amber-300 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                SUBMIT TO {activeTabMeta.label} BOARD
              </span>
              <div className="flex items-center gap-1.5 font-pixel text-[8px] sm:text-[9px]">
                <span className={`px-1.5 py-0.5 rounded border ${activeTabMeta.badgeClass}`}>
                  {activeTabMeta.label}
                </span>
                <span className="px-1.5 py-0.5 rounded bg-black/50 border border-amber-400/40 text-amber-200">
                  {currentScore.toLocaleString()} PTS
                </span>
                <span className="px-1.5 py-0.5 rounded bg-black/50 border border-sky-400/40 text-sky-300">
                  STG {selectedHighestStage}
                </span>
              </div>
            </div>

            {!isSelectedTierUnlocked ? (
              <div className="flex items-center gap-2 rounded bg-slate-950/80 border border-amber-500/40 px-3 py-2 text-[10px] font-silkscreen text-amber-200">
                <Lock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>
                  Unlock the {activeTabMeta.label} Campaign Realm (
                  {DIFFICULTY_THRESHOLDS[effectiveDifficulty].toLocaleString()} PTS) to post your
                  score to this leaderboard.
                </span>
              </div>
            ) : (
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
            )}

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
              <span>KNIGHT ({activeTabMeta.label})</span>
              <span className="text-center">STAGE</span>
              <span className="text-right">SCORE</span>
            </div>

            {isLoading && entries.length === 0 ? (
              <div className="p-5 flex flex-col items-center justify-center gap-2 text-sky-300">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="font-pixel text-[9px]">
                  LOADING {activeTabMeta.label} TOP 10...
                </span>
              </div>
            ) : fetchError ? (
              <div className="p-4 text-center space-y-2.5">
                <div className="flex items-center justify-center gap-1.5 text-rose-300 font-silkscreen text-xs">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{fetchError}</span>
                </div>
                <button
                  type="button"
                  onClick={() => void loadRankings(effectiveDifficulty)}
                  className="pixel-btn bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-400/60 px-3 py-1.5 rounded font-pixel text-[9px] cursor-pointer"
                >
                  TRY AGAIN
                </button>
              </div>
            ) : entries.length === 0 ? (
              <div className="p-6 text-center space-y-1">
                <Trophy className="w-7 h-7 text-amber-400/60 mx-auto mb-1" />
                <p className="font-pixel text-[10px] text-amber-300">
                  NO {activeTabMeta.label} CHAMPIONS YET
                </p>
                <p className="font-silkscreen text-[11px] text-gray-400">
                  Be the first knight to claim #1 on the {activeTabMeta.label} leaderboard!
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

                      <div className={`text-center font-pixel text-[9px] ${activeTabMeta.stageBadgeClass}`}>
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
