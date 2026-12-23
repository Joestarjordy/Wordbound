import React from 'react';
import { GuessEvaluation, LetterState, LetterTile } from '../../types/game';
import { soundEngine } from '../../utils/sound';
import { Swords, RotateCcw, Delete, Lightbulb, AlertTriangle, HeartPulse } from 'lucide-react';

interface RuneLetterPoolProps {
  letterPool: LetterTile[];
  keyboardStatus: Record<string, LetterState>;
  evaluations?: GuessEvaluation[][];
  revealedHints?: Record<number, string>;
  onSelectLetter: (letter: string) => void;
  onBackspace: () => void;
  onClear: () => void;
  onUseHint: () => void;
  onUseRegen?: () => void;
  onEnter: () => void;
  disabled?: boolean;
  canSubmit: boolean;
  canUseHint: boolean;
  hintCost: number;
  safeHintLimit: number;
  showRegen?: boolean;
  canUseRegen?: boolean;
  regenCost?: number;
  regensLeft?: number;
  maxRegens?: number;
  knightAtFullHp?: boolean;
  playerPoints: number;
}

export const RuneLetterPool: React.FC<RuneLetterPoolProps> = ({
  letterPool,
  keyboardStatus,
  evaluations = [],
  revealedHints = {},
  onSelectLetter,
  onBackspace,
  onClear,
  onUseHint,
  onUseRegen,
  onEnter,
  disabled = false,
  canSubmit,
  canUseHint,
  hintCost,
  safeHintLimit,
  showRegen = false,
  canUseRegen = false,
  regenCost = 1000,
  regensLeft = 0,
  maxRegens = 0,
  knightAtFullHp = true,
  playerPoints,
}) => {
  const handleLetterClick = (tile: LetterTile) => {
    if (disabled) return;
    soundEngine.playKeyClick();
    onSelectLetter(tile.letter);
  };

  // Track confirmed green positions (from past guesses + unlocked Hints) and present counts
  // so duplicate letter tiles only turn green/yellow for the exact number of confirmed instances.
  const confirmedGreenPositions: Record<string, Set<number>> = {};
  const maxPresentOrCorrectPerLetter: Record<string, number> = {};

  Object.entries(revealedHints).forEach(([idxStr, char]) => {
    const upper = char.toUpperCase();
    if (!confirmedGreenPositions[upper]) {
      confirmedGreenPositions[upper] = new Set<number>();
    }
    confirmedGreenPositions[upper].add(Number(idxStr));
  });

  if (evaluations.length > 0) {
    evaluations.forEach((guessRow) => {
      const presentOrCorrectInRow: Record<string, number> = {};

      guessRow.forEach(({ letter, state }, colIdx) => {
        if (!letter) return;
        if (state === 'correct') {
          if (!confirmedGreenPositions[letter]) {
            confirmedGreenPositions[letter] = new Set<number>();
          }
          confirmedGreenPositions[letter].add(colIdx);
          presentOrCorrectInRow[letter] = (presentOrCorrectInRow[letter] || 0) + 1;
        } else if (state === 'present') {
          presentOrCorrectInRow[letter] = (presentOrCorrectInRow[letter] || 0) + 1;
        }
      });

      Object.entries(presentOrCorrectInRow).forEach(([char, count]) => {
        maxPresentOrCorrectPerLetter[char] = Math.max(
          maxPresentOrCorrectPerLetter[char] || 0,
          count
        );
      });
    });
  }

  const maxCorrectPerLetter: Record<string, number> = {};
  Object.entries(confirmedGreenPositions).forEach(([char, idxSet]) => {
    maxCorrectPerLetter[char] = idxSet.size;
    maxPresentOrCorrectPerLetter[char] = Math.max(
      maxPresentOrCorrectPerLetter[char] || 0,
      idxSet.size
    );
  });

  const hasAnyEvaluationOrHint =
    evaluations.length > 0 || Object.keys(revealedHints).length > 0;
  const hintsUsedCount = Object.keys(revealedHints).length;
  const safeHintsLeft = Math.max(0, safeHintLimit - hintsUsedCount);
  const willProvokeEnemy = hintsUsedCount >= safeHintLimit;

  // Counter to track which instance of a letter we are rendering (e.g. 1st 'P' vs 2nd 'P')
  const letterSeenCount: Record<string, number> = {};

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center gap-1.5 select-none px-0.5 sm:px-1">
      {/* Header */}
      <div className="hidden sm:flex w-full items-center justify-center text-[9px] sm:text-[10px] text-gray-400 font-pixel">
        <span className="text-amber-400/90 flex items-center gap-1">
          <span>✨ RUNE TILES</span>
          <span className="text-gray-500 hidden sm:inline">(Tap letters to fill placeholders)</span>
        </span>
      </div>

      {/* Clickable Letter Boxes (Aligned strictly in 1 single horizontal row, centered, no wrap) */}
      <div className="flex flex-nowrap items-center justify-center gap-1 sm:gap-1.5 w-full max-w-xl mx-auto px-0.5">
        {letterPool.map((tile, idx) => {
          const char = tile.letter;
          letterSeenCount[char] = (letterSeenCount[char] || 0) + 1;
          const instanceIndex = letterSeenCount[char];

          let evalState: LetterState | undefined;
          if (hasAnyEvaluationOrHint) {
            const maxCorrect = maxCorrectPerLetter[char] || 0;
            const maxPresentOrCorrect = maxPresentOrCorrectPerLetter[char] || 0;

            if (instanceIndex <= maxCorrect) {
              evalState = 'correct';
            } else if (instanceIndex <= maxPresentOrCorrect) {
              evalState = 'present';
            } else if (keyboardStatus[char] === 'absent') {
              evalState = 'absent';
            }
          } else {
            evalState = instanceIndex === 1 ? keyboardStatus[char] : undefined;
          }

          let tileStyle =
            'bg-gradient-to-b from-slate-700 to-slate-800 border-slate-600 text-white shadow-pixel-sm hover:border-amber-400 hover:scale-105 active:scale-95';

          if (evalState === 'correct') {
            tileStyle =
              'bg-gradient-to-b from-emerald-600 to-emerald-700 border-emerald-400 text-white shadow-[0_0_8px_rgba(16,185,129,0.5)]';
          } else if (evalState === 'present') {
            tileStyle =
              'bg-gradient-to-b from-amber-500 to-amber-600 border-amber-300 text-black shadow-[0_0_8px_rgba(245,158,11,0.5)]';
          } else if (evalState === 'absent') {
            tileStyle =
              'bg-slate-900 border-slate-950 text-slate-500 opacity-40';
          }

          return (
            <button
              key={`${tile.id}-${idx}`}
              type="button"
              disabled={disabled}
              onClick={() => handleLetterClick(tile)}
              className={`rune-tile-btn relative flex-1 min-w-0 max-w-[46px] h-11 sm:h-12 p-0 rounded-xs font-pixel text-xs sm:text-base font-bold border-2 flex items-center justify-center transition-all cursor-pointer disabled:cursor-not-allowed ${tileStyle}`}
            >
              {tile.letter}
            </button>
          );
        })}
      </div>

      {/* Action Controls in Sequence: Clear, Back, Hint (500 PTS), [Regen (1,000 PTS) in Campaign], Submit Attack */}
      <div className="flex items-center justify-center gap-1 sm:gap-2 w-full max-w-xl mx-auto mt-1.5">
        <button
          type="button"
          onClick={() => {
            soundEngine.playKeyClick();
            onClear();
          }}
          disabled={disabled}
          className={`combat-action-btn pixel-btn ${
            showRegen ? 'flex-[0.85]' : 'flex-1'
          } min-w-0 bg-slate-800 hover:bg-slate-700 text-gray-200 border border-slate-600 py-2.5 sm:py-3 px-1 sm:px-2 rounded-xs font-pixel text-[8px] sm:text-xs flex items-center justify-center gap-0.5 sm:gap-1 cursor-pointer disabled:opacity-40 whitespace-nowrap shadow-xs`}
          title="Clear current guess"
        >
          <RotateCcw className="w-3 h-3 sm:w-4 sm:h-4 text-rose-400 shrink-0" />
          <span className="whitespace-nowrap">CLEAR</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playKeyClick();
            onBackspace();
          }}
          disabled={disabled}
          className={`combat-action-btn pixel-btn ${
            showRegen ? 'flex-[0.85]' : 'flex-1'
          } min-w-0 bg-slate-800 hover:bg-slate-700 text-gray-200 border border-slate-600 py-2.5 sm:py-3 px-1 sm:px-2 rounded-xs font-pixel text-[8px] sm:text-xs flex items-center justify-center gap-0.5 sm:gap-1 cursor-pointer disabled:opacity-40 whitespace-nowrap shadow-xs`}
          title="Remove last letter"
        >
          <Delete className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400 shrink-0" />
          <span className="whitespace-nowrap">BACK</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (canUseHint) {
              onUseHint();
            }
          }}
          disabled={disabled || !canUseHint}
          className={`combat-action-btn pixel-btn ${
            showRegen ? 'flex-[1.1]' : 'flex-[1.2]'
          } min-w-0 py-2.5 sm:py-3 px-1 sm:px-2 rounded-xs font-pixel text-[8px] sm:text-xs flex items-center justify-center gap-0.5 sm:gap-1 border transition-all whitespace-nowrap ${
            canUseHint
              ? willProvokeEnemy
                ? 'bg-gradient-to-r from-rose-800 to-amber-700 hover:from-rose-700 hover:to-amber-600 text-amber-100 border-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.45)] cursor-pointer'
                : 'bg-gradient-to-r from-sky-700 to-indigo-700 hover:from-sky-600 hover:to-indigo-600 text-cyan-100 border-cyan-400 shadow-pixel-sm cursor-pointer'
              : 'bg-slate-900 border-slate-700 text-gray-500 cursor-not-allowed opacity-50'
          }`}
          title={
            playerPoints < hintCost
              ? `Need ${hintCost.toLocaleString()} PTS to unlock 1 random letter (You have ${playerPoints.toLocaleString()} PTS)`
              : canUseHint
              ? willProvokeEnemy
                ? `WARNING: You used ${safeHintLimit}/${safeHintLimit} safe hints! Using another hint (-${hintCost.toLocaleString()} PTS) provokes an enemy attack!`
                : `Spend ${hintCost.toLocaleString()} PTS to unlock 1 random letter (${safeHintsLeft} safe hint${safeHintsLeft === 1 ? '' : 's'} left before enemy counterattacks)`
              : 'All blanks are already unlocked'
          }
          aria-label={
            willProvokeEnemy
              ? `Use Hint for ${hintCost.toLocaleString()} points (Warning: provokes enemy attack)`
              : `Use Hint for ${hintCost.toLocaleString()} points (${safeHintsLeft} safe left)`
          }
        >
          {willProvokeEnemy && canUseHint ? (
            <AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4 shrink-0 text-amber-300 animate-pulse" />
          ) : (
            <Lightbulb
              className={`w-3 h-3 sm:w-4 sm:h-4 shrink-0 ${
                canUseHint ? 'text-amber-300' : 'text-gray-500'
              }`}
            />
          )}
          <span className="whitespace-nowrap">HINT</span>
          <span
            className={`text-[7px] sm:text-[9px] px-1 py-0.2 rounded border shrink-0 ${
              willProvokeEnemy && canUseHint
                ? 'bg-rose-950/75 text-rose-200 border-rose-400/60'
                : 'bg-black/45 text-amber-300 border-amber-400/40'
            }`}
          >
            {hintCost.toLocaleString()}
          </span>
        </button>

        {showRegen && onUseRegen && (
          <button
            type="button"
            onClick={() => {
              if (canUseRegen) {
                onUseRegen();
              }
            }}
            disabled={disabled || !canUseRegen}
            className={`combat-action-btn pixel-btn relative flex-[1.2] min-w-0 py-2.5 sm:py-3 px-1 sm:px-2 rounded-xs font-pixel text-[8px] sm:text-xs flex items-center justify-center gap-0.5 sm:gap-1 border transition-all whitespace-nowrap ${
              canUseRegen
                ? 'bg-gradient-to-r from-emerald-700 to-teal-700 hover:from-emerald-600 hover:to-teal-600 text-emerald-100 border-emerald-400 shadow-pixel-sm cursor-pointer'
                : 'bg-slate-900 border-slate-700 text-gray-500 cursor-not-allowed opacity-50'
            }`}
            title={
              regensLeft <= 0
                ? `No Regen uses left (${regensLeft}/${maxRegens} remaining)`
                : knightAtFullHp
                ? `Knight HP is already 100% full (${regensLeft}/${maxRegens} Regen uses left)`
                : playerPoints < regenCost
                ? `Need ${regenCost.toLocaleString()} PTS to restore 100% HP (You have ${playerPoints.toLocaleString()} PTS)`
                : `Spend ${regenCost.toLocaleString()} PTS to restore Knight HP to 100% (${regensLeft}/${maxRegens} uses left)`
            }
            aria-label={`Regen Health to 100% for ${regenCost.toLocaleString()} points (${regensLeft} of ${maxRegens} left)`}
          >
            <HeartPulse
              className={`w-3 h-3 sm:w-4 sm:h-4 shrink-0 ${
                canUseRegen ? 'text-emerald-300' : 'text-gray-500'
              }`}
            />
            <span className="whitespace-nowrap">REGEN</span>
            <span className="text-[7px] sm:text-[9px] px-1 py-0.2 rounded bg-black/45 text-emerald-300 border border-emerald-400/40 shrink-0">
              <span className="sm:hidden">1K</span>
              <span className="hidden sm:inline">{regenCost.toLocaleString()}</span>
            </span>
            <span
              className={`absolute -top-2 -right-1 px-1 py-0.2 rounded text-[7px] sm:text-[8px] font-pixel border leading-none ${
                regensLeft > 0
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-400/80'
                  : 'bg-slate-900 text-rose-400 border-rose-500/60'
              }`}
            >
              {regensLeft}/{maxRegens}
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={() => {
            if (canSubmit) {
              onEnter();
            }
          }}
          disabled={disabled || !canSubmit}
          className={`combat-action-btn pixel-btn ${
            showRegen ? 'flex-[1.25]' : 'flex-[1.35]'
          } min-w-0 py-2.5 sm:py-3 px-1.5 sm:px-3 rounded-xs font-pixel text-[9px] sm:text-sm flex items-center justify-center gap-0.5 sm:gap-1 border transition-all cursor-pointer whitespace-nowrap ${
            canSubmit
              ? 'bg-gradient-to-r from-emerald-600 to-amber-600 hover:from-emerald-500 hover:to-amber-500 text-white border-emerald-400 shadow-pixel animate-pulse'
              : 'bg-slate-900 border-slate-700 text-gray-500 cursor-not-allowed opacity-50'
          }`}
          title="Submit guess to attack enemy"
        >
          <Swords className="w-3 h-3 sm:w-4 sm:h-4 text-amber-300 shrink-0" />
          <span className="whitespace-nowrap">ATTACK</span>
        </button>
      </div>
    </div>
  );
};
