import React, { useEffect } from 'react';
import { CombatState } from '../../types/game';
import { WordleGrid } from './WordleGrid';
import { RuneLetterPool } from './RuneLetterPool';
import { Swords, AlertCircle, Heart } from 'lucide-react';

interface CombatOverlayProps {
  combatState: CombatState;
  playerPoints: number;
  hintCost: number;
  safeHintLimit: number;
  showRegen: boolean;
  regenCost: number;
  regensLeft: number;
  maxRegens: number;
  onChar: (char: string) => void;
  onEnter: () => void;
  onBackspace: () => void;
  onClear: () => void;
  onUseHint: () => void;
  onUseRegen: () => void;
  onRemoveLetterAt: (index: number) => void;
  disabled?: boolean;
}

export const CombatOverlay: React.FC<CombatOverlayProps> = ({
  combatState,
  playerPoints,
  hintCost,
  safeHintLimit,
  showRegen,
  regenCost,
  regensLeft,
  maxRegens,
  onChar,
  onEnter,
  onBackspace,
  onClear,
  onUseHint,
  onUseRegen,
  onRemoveLetterAt,
  disabled = false,
}) => {
  const {
    targetWord,
    guesses,
    currentGuess,
    evaluations,
    keyboardStatus,
    letterPool,
    shakeRowIndex,
    invalidMessage,
    status,
    maxChances,
    revealedHints,
  } = combatState;

  const targetLength = targetWord.length;
  const currentRow = guesses.length;
  const chancesLeft = maxChances - currentRow;
  const canSubmit =
    currentGuess.length === targetLength && !currentGuess.includes(' ');
  const hasUnrevealedSlot = Object.keys(revealedHints).length < targetLength;
  const canUseHint =
    !disabled &&
    status === 'guessing' &&
    playerPoints >= hintCost &&
    hasUnrevealedSlot;
  const knightAtFullHp = combatState.knightHp >= combatState.knightMaxHp;
  const canUseRegen =
    showRegen &&
    !disabled &&
    status === 'guessing' &&
    regensLeft > 0 &&
    !knightAtFullHp &&
    playerPoints >= regenCost;

  // Physical Keyboard Listener
  useEffect(() => {
    if (disabled || status !== 'guessing') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        onEnter();
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        onBackspace();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClear();
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        onChar(e.key.toUpperCase());
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [disabled, status, onChar, onEnter, onBackspace, onClear]);

  return (
    <div className="w-full h-full max-w-xl mx-auto flex flex-col justify-between items-center select-none animate-[popIn_0.3s_cubic-bezier(0.16,1,0.3,1)] overflow-hidden px-1">
      {/* 1. Header Strip: Chances Left + Target Length (Centered) */}
      <div className="w-full shrink-0 flex flex-col items-center gap-1">
        <div className="w-full flex items-center justify-between sm:justify-center sm:gap-6 px-3 py-1 bg-black/60 rounded border border-slate-800 text-[9px] sm:text-[10px] font-pixel text-gray-300">
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="text-gray-400">CHANCES:</span>
            <div className="flex items-center gap-0.5">
              {Array.from({ length: maxChances }).map((_, i) => (
                <Heart
                  key={i}
                  className={`w-3.5 h-3.5 transition-all ${
                    i < chancesLeft
                      ? 'text-rose-500 fill-rose-500 scale-100'
                      : 'text-slate-700 fill-slate-800 scale-90'
                  }`}
                />
              ))}
            </div>
            <span className="text-rose-400 font-mono ml-0.5 font-bold">
              {chancesLeft}/{maxChances}
            </span>
          </div>

          <div className="flex items-center gap-1 text-amber-300 whitespace-nowrap">
            <Swords className="w-3 h-3 text-amber-400 shrink-0" />
            <span>
              <span className="hidden sm:inline">CRACK THE </span>
              {targetLength}-LETTER WORD
            </span>
          </div>
        </div>

        {/* Invalid word / alert message */}
        {invalidMessage && (
          <div className="bg-rose-950/95 border border-rose-500 text-rose-200 px-2.5 py-0.5 rounded text-[9px] sm:text-[10px] font-pixel flex items-center gap-1.5 animate-bounce shadow-md">
            <AlertCircle className="w-3 h-3 text-rose-400 shrink-0" />
            <span className="whitespace-nowrap">{invalidMessage}</span>
          </div>
        )}
      </div>

      {/* 2. Wordle Grid Boxes: 4 Rows with Placeholders (Centered) */}
      <div className="w-full flex items-center justify-center my-auto shrink-0">
        <WordleGrid
          targetLength={targetLength}
          guesses={guesses}
          currentGuess={currentGuess}
          evaluations={evaluations}
          shakeRowIndex={shakeRowIndex}
          currentRow={currentRow}
          maxChances={maxChances}
          revealedHints={revealedHints}
          onRemoveLetterAt={onRemoveLetterAt}
        />
      </div>

      {/* 3. Letters & 4. Buttons in Sequence (Centered) */}
      <div className="w-full shrink-0 flex flex-col items-center">
        <RuneLetterPool
          letterPool={letterPool}
          keyboardStatus={keyboardStatus}
          evaluations={evaluations}
          revealedHints={revealedHints}
          onSelectLetter={onChar}
          onBackspace={onBackspace}
          onClear={onClear}
          onUseHint={onUseHint}
          onUseRegen={onUseRegen}
          onEnter={onEnter}
          disabled={disabled || status !== 'guessing'}
          canSubmit={canSubmit}
          canUseHint={canUseHint}
          hintCost={hintCost}
          safeHintLimit={safeHintLimit}
          showRegen={showRegen}
          canUseRegen={canUseRegen}
          regenCost={regenCost}
          regensLeft={regensLeft}
          maxRegens={maxRegens}
          knightAtFullHp={knightAtFullHp}
          playerPoints={playerPoints}
        />
      </div>
    </div>
  );
};
