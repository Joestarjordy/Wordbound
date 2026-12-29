import React, { useEffect } from 'react';
import { CharacterGender, DifficultyLevel, Enemy, GameMode, WordEntry } from '../../types/game';
import { KNIGHT_SKILLS } from '../../data/knightSkills';
import { Award, BookCheck, ArrowRight, Crown, Sparkles, Trophy } from 'lucide-react';

interface VictoryBannerProps {
  isOpen: boolean;
  gameMode: GameMode;
  difficulty: DifficultyLevel;
  targetWord: WordEntry;
  enemy: Enemy;
  knightGender: CharacterGender;
  attemptsUsed: number;
  pointsEarned: number;
  isBoss: boolean;
  endlessWave?: number;
  endlessHeal?: number;
  campaignRegenGained?: number;
  isCampaignFinale?: boolean;
  keyboardDisabled?: boolean;
  onOpenLeaderboard?: () => void;
  onContinue: () => void;
}

export const VictoryBanner: React.FC<VictoryBannerProps> = ({
  isOpen,
  gameMode,
  difficulty,
  targetWord,
  enemy,
  knightGender,
  attemptsUsed,
  pointsEarned,
  isBoss,
  endlessWave = 1,
  endlessHeal = 0,
  campaignRegenGained = 0,
  isCampaignFinale = false,
  keyboardDisabled = false,
  onOpenLeaderboard,
  onContinue,
}) => {
  useEffect(() => {
    if (!isOpen || keyboardDisabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement ||
        (e.target instanceof HTMLElement && e.target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'Enter' || e.key === 'Backspace') {
        e.preventDefault();
        onContinue();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, keyboardDisabled, onContinue]);

  if (!isOpen) return null;

  const isFirstTrySkill = attemptsUsed === 1;
  const skill = KNIGHT_SKILLS[knightGender] || KNIGHT_SKILLS.male;
  const isEndless = gameMode === 'endless';

  // Attempt praise rank
  let praise = 'GREAT VICTORY!';
  if (isFirstTrySkill) praise = `GENIUS! 1-SHOT ${skill.skillName}!`;
  else if (attemptsUsed === 2) praise = 'MASTERFUL TACTICS!';
  else if (attemptsUsed === 3) praise = 'HEROIC STRIKE!';
  else if (attemptsUsed === 4) praise = 'CLOSE COMBAT WIN!';
  else praise = 'CLUTCH SURVIVAL!';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-[fadeIn_0.25s_ease-out]">
      <div className="relative w-full max-w-md max-h-[92dvh] overflow-y-auto bg-[#131b2e] border-4 border-amber-400 rounded-lg p-5 sm:p-6 shadow-[0_0_35px_rgba(251,191,36,0.5)] pixel-border-gold text-center">
        {/* Victory Trophy / Crest */}
        <div className="w-14 h-14 mx-auto mb-2 flex items-center justify-center rounded-full bg-amber-950/80 border-2 border-amber-400 text-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.6)]">
          <Award className="w-8 h-8 animate-bounce-gentle" />
        </div>

        {/* Victory Title */}
        <div className="flex items-center justify-center gap-1.5 text-xs text-amber-300 font-pixel mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{praise}</span>
          <Sparkles className="w-3.5 h-3.5" />
        </div>

        <h2 className="text-xl sm:text-2xl font-pixel text-amber-400 tracking-wider mb-2">
          {enemy.name.toUpperCase()} {isFirstTrySkill ? skill.victoryVerb : 'DEFEATED!'}
        </h2>

        {isFirstTrySkill && (
          <div
            className={`inline-block mb-3 px-2.5 py-1 rounded border font-pixel text-[9px] ${
              skill.magicType === 'fire'
                ? 'bg-orange-950/80 border-orange-400 text-orange-300'
                : skill.magicType === 'frost'
                ? 'bg-sky-950/80 border-sky-400 text-sky-200'
                : skill.magicType === 'lightning'
                ? 'bg-indigo-950/80 border-yellow-400 text-yellow-200'
                : 'bg-purple-950/80 border-purple-400 text-fuchsia-200'
            }`}
          >
            {skill.emoji} {skill.deathEffectLabel} BY {skill.magicLabel.toUpperCase()}
          </div>
        )}

        {isCampaignFinale && !isEndless && (
          <div className="mb-3 p-2.5 rounded border-2 border-amber-400 bg-amber-950/60 text-amber-200 text-left">
            <div className="font-pixel text-[10px] text-amber-300 flex items-center gap-1.5 mb-1">
              <Crown className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{difficulty.toUpperCase()} REALM SAVED!</span>
            </div>
            <p className="font-silkscreen text-[10px] leading-snug text-amber-100">
              You defeated all 20 bosses and reclaimed the Realm Crown! Continue to witness the heroic epilogue and restore Aethelgard.
            </p>
          </div>
        )}

        {/* Word Learnt & Added to Codex */}
        <div className="bg-[#1b2540] border-2 border-amber-400/40 rounded p-4 text-left mb-4 shadow-inner">
          <div className="flex items-center justify-between text-[10px] text-amber-300 font-pixel mb-1">
            <span className="flex items-center gap-1 text-emerald-400">
              <BookCheck className="w-3.5 h-3.5" />
              ADDED TO VOCABULARY CODEX
            </span>
            <span className="bg-slate-800 px-1.5 py-0.5 rounded text-gray-300 uppercase">
              {targetWord.difficulty}
            </span>
          </div>

          <div className="flex items-baseline gap-2 mb-1.5">
            <span className="font-pixel text-2xl sm:text-3xl font-bold tracking-widest text-emerald-400">
              {targetWord.word}
            </span>
            <span className="text-xs text-gray-400 italic font-mono">
              ({targetWord.partOfSpeech})
            </span>
          </div>

          <p className="text-xs sm:text-sm text-gray-200 mb-2 leading-relaxed">
            {targetWord.definition}
          </p>

          <div className="text-xs text-amber-200/90 border-l-2 border-amber-400 pl-2 italic">
            "{targetWord.example}"
          </div>
        </div>

        {/* Points Reward Breakdown */}
        <div className="bg-slate-900/80 border border-amber-400/30 rounded p-3 text-xs mb-5">
          <div className="flex justify-between items-center text-gray-300 mb-1">
            <span>Attempts Used:</span>
            <span className="font-pixel text-amber-300">{attemptsUsed} / 4</span>
          </div>
          <div className="flex justify-between items-center text-gray-300 mb-1">
            <span>Battle Clear Bonus:</span>
            <span className="font-pixel text-emerald-400">+{pointsEarned} PTS</span>
          </div>
          {isEndless && (
            <div className="flex justify-between items-center text-cyan-300 mb-1">
              <span>Endless Wave Cleared:</span>
              <span className="font-pixel">WAVE {endlessWave} (+{endlessHeal} HP)</span>
            </div>
          )}
          {!isEndless && campaignRegenGained > 0 && (
            <div className="flex justify-between items-center text-emerald-300 mb-1">
              <span>1st-Try Regen Recharge:</span>
              <span className="font-pixel">+{campaignRegenGained} REGEN USE</span>
            </div>
          )}
          {isBoss && (
            <div className="flex justify-between items-center text-rose-400 mb-1">
              <span>Boss Slayer Multiplier:</span>
              <span className="font-pixel">x{enemy.pointMultiplier.toFixed(1)}</span>
            </div>
          )}
          <div className="pt-2 border-t border-slate-700 flex justify-between items-center font-pixel text-sm">
            <span className="text-amber-400">REWARD EARNED:</span>
            <span className="text-amber-300 text-base sm:text-lg">+{pointsEarned} PTS</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          {(isBoss || isCampaignFinale) && onOpenLeaderboard && (
            <button
              type="button"
              onClick={onOpenLeaderboard}
              className="w-full pixel-btn bg-gradient-to-r from-amber-700 to-orange-700 hover:from-amber-600 hover:to-orange-600 text-amber-100 font-pixel text-[10px] sm:text-xs py-2.5 px-4 rounded shadow-pixel cursor-pointer flex items-center justify-center gap-2 border border-amber-400 active:scale-95 transition-all"
            >
              <Trophy className="w-4 h-4 text-amber-300 shrink-0" />
              <span>SUBMIT SCORE TO LEADERBOARD</span>
            </button>
          )}

          <button
            type="button"
            onClick={onContinue}
            className="w-full pixel-btn bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-pixel text-xs py-3 px-4 rounded shadow-pixel cursor-pointer flex items-center justify-center gap-2 border border-emerald-400 active:scale-95 transition-all"
          >
            <span>
              {isEndless
                ? `ADVANCE TO WAVE ${endlessWave + 1}`
                : isCampaignFinale
                ? 'VIEW REALM EPILOGUE'
                : 'RESUME AUTO-JOURNEY'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="hidden sm:block text-[9px] font-silkscreen text-gray-400 pt-0.5">
            Press <span className="text-emerald-300 font-pixel">ENTER</span> or{' '}
            <span className="text-emerald-300 font-pixel">BACKSPACE</span> to continue
          </p>
        </div>
      </div>
    </div>
  );
};
