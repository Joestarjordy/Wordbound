import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  HeartPulse,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Swords,
  Trophy,
  X,
} from 'lucide-react';
import { TUTORIAL_STEPS, TutorialStepData } from '../../data/tutorialSteps';
import { soundEngine } from '../../utils/sound';

interface TutorialModalProps {
  isOpen: boolean;
  isFirstTime?: boolean;
  onComplete: () => void;
}

const STEP_ICONS = [Swords, Lightbulb, HeartPulse, Trophy] as const;

const ACCENT_STYLES: Record<
  TutorialStepData['accent'],
  { border: string; badge: string; iconBg: string; tipBorder: string }
> = {
  amber: {
    border: 'border-amber-400',
    badge: 'bg-amber-950/80 text-amber-300 border-amber-400/60',
    iconBg: 'bg-amber-500/20 border-amber-400 text-amber-300',
    tipBorder: 'border-amber-400/50 bg-amber-950/35 text-amber-200',
  },
  sky: {
    border: 'border-sky-400',
    badge: 'bg-sky-950/80 text-sky-300 border-sky-400/60',
    iconBg: 'bg-sky-500/20 border-sky-400 text-sky-300',
    tipBorder: 'border-sky-400/50 bg-sky-950/35 text-sky-200',
  },
  emerald: {
    border: 'border-emerald-400',
    badge: 'bg-emerald-950/80 text-emerald-300 border-emerald-400/60',
    iconBg: 'bg-emerald-500/20 border-emerald-400 text-emerald-300',
    tipBorder: 'border-emerald-400/50 bg-emerald-950/35 text-emerald-200',
  },
  purple: {
    border: 'border-purple-400',
    badge: 'bg-purple-950/80 text-purple-300 border-purple-400/60',
    iconBg: 'bg-purple-500/20 border-purple-400 text-purple-300',
    tipBorder: 'border-purple-400/50 bg-purple-950/35 text-purple-200',
  },
};

export const TutorialModal: React.FC<TutorialModalProps> = ({
  isOpen,
  isFirstTime = false,
  onComplete,
}) => {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setStepIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onComplete();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setStepIndex((prev) => Math.min(TUTORIAL_STEPS.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setStepIndex((prev) => Math.max(0, prev - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onComplete]);

  if (!isOpen) return null;

  const step = TUTORIAL_STEPS[stepIndex] || TUTORIAL_STEPS[0];
  const style = ACCENT_STYLES[step.accent];
  const StepIcon = STEP_ICONS[stepIndex] || HelpCircle;
  const isFirstStep = stepIndex === 0;
  const isLastStep = stepIndex === TUTORIAL_STEPS.length - 1;

  return (
    <div
      className="fixed inset-0 z-[65] flex items-center justify-center p-2.5 sm:p-4 bg-black/85 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-modal-title"
    >
      <div
        className={`relative w-full max-w-lg max-h-[92dvh] flex flex-col bg-[#141224] border-4 ${style.border} rounded-lg shadow-[0_0_32px_rgba(251,191,36,0.3)] overflow-hidden`}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#1b1833] border-b-2 border-[#3b385e] shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <div
              className={`w-8 h-8 rounded border flex items-center justify-center shrink-0 ${style.iconBg}`}
            >
              <StepIcon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-3 h-3 text-amber-400 shrink-0" />
                <span className="font-pixel text-[9px] text-amber-300 tracking-wider">
                  {isFirstTime ? 'STARTER TUTORIAL' : 'KNIGHT’S GUIDE'}
                </span>
              </div>
              <p className="font-silkscreen text-[10px] text-gray-400">
                Quick Guide ({stepIndex + 1} / {TUTORIAL_STEPS.length})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playKeyClick();
              onComplete();
            }}
            aria-label="Close tutorial"
            className="pixel-btn bg-slate-800 hover:bg-rose-900 text-gray-300 hover:text-white border border-slate-600 px-2 py-1 rounded font-pixel text-[8px] flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <span>SKIP</span>
            <X className="w-3 h-3" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5">
          {/* Step Pill & Heading */}
          <div>
            <span
              className={`inline-block font-pixel text-[8px] px-2 py-0.5 rounded border mb-2 ${style.badge}`}
            >
              {step.badge}
            </span>
            <h2
              id="tutorial-modal-title"
              className="font-pixel text-sm sm:text-base text-white tracking-wide mb-1.5"
            >
              {step.title}
            </h2>
            <p className="font-silkscreen text-xs text-gray-300 leading-relaxed">
              {step.subtitle}
            </p>
          </div>

          {/* Optional Wordle Color Tile Legend (Step 1) */}
          {step.tiles && (
            <div className="grid grid-cols-3 gap-2 bg-[#100e1d] border border-[#2f2b4d] rounded-lg p-2.5">
              {step.tiles.map((t) => {
                const tileColors =
                  t.state === 'correct'
                    ? 'bg-emerald-600 border-emerald-400 text-white shadow-[0_0_8px_rgba(16,185,129,0.5)]'
                    : t.state === 'present'
                    ? 'bg-amber-500 border-amber-300 text-black shadow-[0_0_8px_rgba(245,158,11,0.45)]'
                    : 'bg-slate-800 border-slate-600 text-slate-400';

                return (
                  <div key={t.letter} className="flex flex-col items-center text-center gap-1.5">
                    <div
                      className={`w-9 h-9 rounded-xs border-2 font-pixel text-sm font-bold flex items-center justify-center ${tileColors}`}
                    >
                      {t.letter}
                    </div>
                    <span className="font-silkscreen text-[10px] text-gray-300 leading-tight">
                      {t.caption}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Key Bullet Points */}
          <ul className="space-y-2 bg-[#1a1730]/90 border border-[#322e54] rounded-lg p-3">
            {step.bullets.map((bullet, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 font-silkscreen text-xs text-gray-200 leading-relaxed"
              >
                <span className="text-amber-400 font-pixel text-[9px] mt-1 shrink-0">▸</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Pro Tip Box */}
          <div className={`rounded-lg border px-3 py-2 flex items-start gap-2 ${style.tipBorder}`}>
            <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <p className="font-silkscreen text-[11px] leading-snug">{step.tip}</p>
          </div>
        </div>

        {/* Footer: Step Dots + Back / Next / Start Buttons */}
        <div className="px-4 py-3 bg-[#1b1833] border-t-2 border-[#3b385e] flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              soundEngine.playKeyClick();
              setStepIndex((prev) => Math.max(0, prev - 1));
            }}
            disabled={isFirstStep}
            className="pixel-btn bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-gray-200 border border-slate-600 px-3 py-2 rounded font-pixel text-[9px] flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK</span>
          </button>

          {/* Progress Dots */}
          <div className="flex items-center gap-1.5" aria-label="Tutorial progress">
            {TUTORIAL_STEPS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  soundEngine.playKeyClick();
                  setStepIndex(idx);
                }}
                aria-label={`Go to tutorial step ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === stepIndex
                    ? 'w-5 bg-amber-400'
                    : 'w-2 bg-slate-600 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          {isLastStep ? (
            <button
              type="button"
              onClick={() => {
                soundEngine.playUnlockSound();
                onComplete();
              }}
              className="pixel-btn bg-gradient-to-r from-emerald-600 to-amber-600 hover:from-emerald-500 hover:to-amber-500 text-white border border-emerald-400 px-3.5 py-2 rounded font-pixel text-[9px] sm:text-[10px] flex items-center gap-1.5 shadow-pixel cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <Swords className="w-3.5 h-3.5 text-amber-200" />
              <span>{isFirstTime ? 'BEGIN BATTLE!' : 'GOT IT!'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                soundEngine.playKeyClick();
                setStepIndex((prev) => Math.min(TUTORIAL_STEPS.length - 1, prev + 1));
              }}
              className="pixel-btn bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white border border-amber-300 px-3.5 py-2 rounded font-pixel text-[9px] sm:text-[10px] flex items-center gap-1 shadow-pixel cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <span>NEXT</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
