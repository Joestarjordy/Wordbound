import React, { useEffect, useRef, useState } from 'react';
import {
  CharacterGender,
  Enemy,
  EnemyAnimState,
  GameMode,
  KnightAnimState,
  Stage,
} from '../../types/game';
import { KNIGHT_SKILLS } from '../../data/knightSkills';
import { getEnemySpell } from '../../data/enemySpells';
import {
  getEnemyDisplaySize,
  KNIGHT_BASE_COMBAT_SIZE,
  KNIGHT_BASE_EXPLORE_SIZE,
} from '../../data/enemyScale';
import { CAMPAIGN_TOTAL_STAGES } from '../../data/stages';
import { PixelKnight } from './PixelKnight';
import { PixelEnemy } from './PixelEnemy';
import { EnemySpellFx } from './EnemySpellFx';
import { RealmBackdrop } from './RealmBackdrop';

const SPARKS = [
  { x: 44, y: -36, size: 6, color: '#fef08a' },
  { x: -42, y: -32, size: 5, color: '#ffffff' },
  { x: 52, y: 8, size: 6, color: '#fb923c' },
  { x: -50, y: 12, size: 5, color: '#fef08a' },
  { x: 26, y: 42, size: 5, color: '#ffffff' },
  { x: -24, y: 40, size: 6, color: '#fb923c' },
  { x: 10, y: -54, size: 5, color: '#fef08a' },
  { x: -12, y: 52, size: 5, color: '#fde047' },
] as const;

const KNIGHT_HURT_SPARKS = [
  { x: -40, y: -28, size: 6, color: '#fda4af' },
  { x: 38, y: -32, size: 5, color: '#ffffff' },
  { x: -46, y: 10, size: 6, color: '#f43f5e' },
  { x: 42, y: 14, size: 5, color: '#fda4af' },
  { x: -16, y: 40, size: 5, color: '#fb7185' },
  { x: 14, y: -44, size: 5, color: '#ffffff' },
] as const;

const KNIGHT_COUNTER_SPARKS = [
  { x: 42, y: -34, size: 6, color: '#38bdf8' },
  { x: 50, y: -12, size: 5, color: '#ffffff' },
  { x: 46, y: 20, size: 6, color: '#fde047' },
  { x: 26, y: -44, size: 5, color: '#7dd3fc' },
  { x: 24, y: 38, size: 5, color: '#ffffff' },
  { x: -14, y: -36, size: 5, color: '#fef08a' },
] as const;

const WALK_DUST = [
  { left: '24%', delay: '0s', dx: '-14px', dy: '-6px', dx2: '-26px', dy2: '-12px', size: 6 },
  { left: '30%', delay: '0.22s', dx: '-10px', dy: '-9px', dx2: '-20px', dy2: '-16px', size: 5 },
  { left: '20%', delay: '0.45s', dx: '-16px', dy: '-5px', dx2: '-28px', dy2: '-10px', size: 4 },
] as const;

const VICTORY_STARS = [
  { left: '-12px', bottom: '68%', delay: '0s', color: '#fde047' },
  { left: '94%', bottom: '56%', delay: '0.28s', color: '#7dd3fc' },
  { left: '14%', bottom: '86%', delay: '0.52s', color: '#fef08a' },
  { left: '78%', bottom: '80%', delay: '0.75s', color: '#fde047' },
] as const;

interface PixelSceneProps {
  gameMode: GameMode;
  stage: Stage;
  currentEncounterIndex: number;
  totalEncounters: number;
  endlessWave?: number;
  endlessBestWave?: number;
  inCombat: boolean;
  knightGender: CharacterGender;
  knightState: KnightAnimState;
  currentEnemy: Enemy | null;
  enemyState: EnemyAnimState;
  cutInState?: 'knight' | 'enemy' | null;
  floatingText: { id: number; text: string; color: string; isCrit?: boolean }[];
  explorationProgress: number; // 0 to 100% walking to next encounter
  knightHp?: number;
  knightMaxHp?: number;
  enemyHp?: number;
  enemyMaxHp?: number;
}

export const PixelScene: React.FC<PixelSceneProps> = ({
  gameMode,
  stage,
  currentEncounterIndex,
  totalEncounters,
  endlessWave = 1,
  endlessBestWave = 0,
  inCombat,
  knightGender,
  knightState,
  currentEnemy,
  enemyState,
  cutInState = null,
  floatingText,
  explorationProgress,
  knightHp = 200,
  knightMaxHp = 200,
  enemyHp,
  enemyMaxHp,
}) => {
  const isEndless = gameMode === 'endless';
  const isBossEncounter = isEndless
    ? currentEnemy?.type === 'boss'
    : currentEncounterIndex === totalEncounters - 1;
  const enemySpell = currentEnemy ? getEnemySpell(currentEnemy.spriteType) : null;
  const knightSkill = KNIGHT_SKILLS[knightGender] || KNIGHT_SKILLS.male;
  const magicType = knightSkill.magicType;
  const isEnemyFinisherState =
    enemyState === 'burned' ||
    enemyState === 'frozen' ||
    enemyState === 'shocked' ||
    enemyState === 'shadowed';
  const hasShake =
    knightState === 'hurt' ||
    enemyState === 'hurt' ||
    isEnemyFinisherState ||
    knightState === 'ultimate' ||
    enemyState === 'ultimate';

  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageMetrics, setStageMetrics] = useState({ width: 640, scale: 1 });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateScale = () => {
      const h = el.clientHeight;
      const w = el.clientWidth;
      if (h <= 0 || w <= 0) return;
      // Preserve exact Knight-to-Enemy proportions while guaranteeing colossal dragons
      // and bosses never clip on short mobile screens and look imposing on tall desktop screens.
      const heightScale = h / 335;
      const widthScale = w / 440;
      const clamped = Math.max(0.54, Math.min(1.1, Math.min(heightScale, widthScale)));
      setStageMetrics({ width: w, scale: clamped });
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);

    return () => {
      ro.disconnect();
    };
  }, []);

  const sceneScale = stageMetrics.scale;
  const stageWidth = stageMetrics.width;
  const isCompactStage = stageWidth < 480;
  const stagePadX =
    stageWidth < 460 ? 10 : stageWidth < 680 ? 20 : Math.round(Math.min(72, stageWidth * 0.08));

  const knightSize = Math.round(
    (inCombat ? KNIGHT_BASE_COMBAT_SIZE : KNIGHT_BASE_EXPLORE_SIZE) * sceneScale
  );
  const enemySize = currentEnemy
    ? getEnemyDisplaySize(currentEnemy.spriteType, inCombat, sceneScale)
    : Math.round(108 * sceneScale);

  // Container-aware dash & spell travel distances so fighters ALWAYS stop cleanly
  // in front of each other and never pass through or disappear off-screen on mobile.
  const arenaWidth = Math.min(stageWidth, 1024);
  const fighterGap = Math.max(18, arenaWidth - stagePadX * 2 - knightSize - enemySize);
  const attackDashPx = Math.round(Math.max(22, Math.min(185, fighterGap * 0.72)));
  const ultDashPx = Math.round(Math.max(28, Math.min(210, fighterGap * 0.84)));
  const windupPx = isCompactStage ? 5 : 8;
  const spellDistPx = Math.round(
    Math.max(60, Math.min(360, fighterGap + (knightSize + enemySize) * 0.32))
  );
  const spellDistEndPx = spellDistPx + (isCompactStage ? 14 : 24);
  const stageAnimVars = {
    '--attack-dash': `${attackDashPx}px`,
    '--ult-dash': `${ultDashPx}px`,
    '--windup': `${windupPx}px`,
    '--spell-dist': `${spellDistPx}px`,
    '--spell-dist-end': `${spellDistEndPx}px`,
  } as React.CSSProperties;

  const effectiveKnightHp = knightHp;
  const effectiveKnightMaxHp = knightMaxHp;
  const effectiveEnemyHp = enemyHp ?? currentEnemy?.maxHp ?? 100;
  const effectiveEnemyMaxHp = enemyMaxHp ?? currentEnemy?.maxHp ?? 100;

  const knightHpPercent = Math.max(0, Math.min(100, (effectiveKnightHp / effectiveKnightMaxHp) * 100));
  const enemyHpPercent = Math.max(0, Math.min(100, (effectiveEnemyHp / effectiveEnemyMaxHp) * 100));

  return (
    <div
      ref={stageRef}
      style={stageAnimVars}
      className={`relative w-full h-full flex-1 min-h-0 overflow-hidden pixel-border select-none bg-black transition-all duration-300 ${
        hasShake ? 'animate-[screenShake_0.35s_ease-out]' : ''
      }`}
    >
      <RealmBackdrop stage={stage} inCombat={inCombat} />

      {/* Stage / Endless Wave Header & Progress Meter */}
      <div className="absolute top-2 left-3 right-3 flex items-center justify-between text-xs z-20 gap-2">
        <div
          className={`flex items-center gap-1.5 bg-black/80 px-2.5 py-1 rounded border backdrop-blur-xs ${
            isEndless ? 'border-cyan-400/50' : 'border-amber-400/40'
          }`}
        >
          {isEndless ? (
            <span className="text-cyan-300 font-pixel text-[9px]">
              ∞ WAVE {endlessWave}
              <span className="hidden sm:inline"> · {stage.name.toUpperCase()}</span>
            </span>
          ) : (
            <span className="text-amber-400 font-pixel text-[9px]">
              STAGE {stage.id}/{CAMPAIGN_TOTAL_STAGES}
              <span className="hidden sm:inline">: {stage.name.toUpperCase()}</span>
            </span>
          )}
          {isBossEncounter && inCombat && (
            <span className="bg-red-600 text-white font-pixel text-[8px] px-1.5 py-0.2 rounded animate-pulse">
              BOSS
            </span>
          )}
        </div>

        {/* Encounter Milestones (Campaign) or Survival Record (Endless) */}
        {isEndless ? (
          <div className="flex items-center gap-2 bg-black/80 px-2.5 py-1 rounded border border-cyan-500/40 backdrop-blur-xs font-pixel text-[8px] sm:text-[9px]">
            <span className="text-amber-300">BEST: W{endlessBestWave}</span>
            <span className="text-cyan-300 hidden sm:inline">SURVIVAL</span>
          </div>
        ) : (
          <div className="flex items-center gap-1 bg-black/80 px-2.5 py-1 rounded border border-slate-700 backdrop-blur-xs">
            <span className="text-gray-400 text-[9px] mr-1 hidden sm:inline">PATH:</span>
            {Array.from({ length: totalEncounters }).map((_, idx) => {
              const isCompleted = idx < currentEncounterIndex;
              const isCurrent = idx === currentEncounterIndex;
              const isBoss = idx === totalEncounters - 1;

              return (
                <div
                  key={idx}
                  className={`flex items-center justify-center w-4 h-4 rounded-xs text-[8px] font-pixel transition-all ${
                    isCompleted
                      ? 'bg-emerald-600 text-white border border-emerald-400'
                      : isCurrent
                      ? 'bg-amber-500 text-black border border-white scale-110 shadow-[0_0_8px_rgba(245,158,11,0.8)]'
                      : isBoss
                      ? 'bg-red-950 text-red-400 border border-red-800'
                      : 'bg-slate-800 text-gray-500 border border-slate-700'
                  }`}
                  title={isBoss ? 'Stage Boss' : `Encounter ${idx + 1}`}
                >
                  {isBoss ? '👑' : idx + 1}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Auto-runner Walking Progress Bar */}
      {!inCombat && (
        <div className="absolute top-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
          <div className="flex items-center gap-2 bg-black/70 px-3 py-1 rounded-full border border-sky-500/40">
            <span className="text-[9px] text-sky-300 font-pixel animate-pulse">
              ⚔️ PATROLLING REALM...
            </span>
            <div className="w-20 h-1.5 bg-slate-800 rounded-full overflow-hidden border border-slate-600">
              <div
                className="h-full bg-gradient-to-r from-sky-400 to-amber-400 transition-all duration-300"
                style={{ width: `${explorationProgress}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Full-scene flashes: white/elemental on enemy hit, red on knight hit, elemental on ultimate */}
      {(enemyState === 'hurt' || enemyState === 'defeated' || isEnemyFinisherState) && (
        <div
          key={`flash-e-${enemyState}`}
          className={`fx-motion absolute inset-0 pointer-events-none z-20 animate-[hitFlash_0.34s_ease-out_forwards] ${
            enemyState === 'burned'
              ? 'bg-orange-400'
              : enemyState === 'frozen'
              ? 'bg-sky-300'
              : enemyState === 'shocked'
              ? 'bg-yellow-300'
              : enemyState === 'shadowed'
              ? 'bg-purple-500'
              : 'bg-white'
          }`}
        />
      )}
      {knightState === 'ultimate' && (
        <div
          key="flash-k-ult"
          className={`fx-motion absolute inset-0 pointer-events-none z-20 animate-[hitFlash_0.55s_ease-out_forwards] ${
            magicType === 'fire'
              ? 'bg-orange-400'
              : magicType === 'frost'
              ? 'bg-cyan-300'
              : magicType === 'lightning'
              ? 'bg-yellow-300'
              : 'bg-purple-500'
          }`}
        />
      )}
      {knightState === 'hurt' && (
        <div
          key="flash-k"
          className="fx-motion absolute inset-0 bg-rose-600 pointer-events-none z-20 animate-[hitFlash_0.35s_ease-out_forwards]"
        />
      )}
      {enemyState === 'ultimate' && (
        <div
          key="flash-e-ult"
          className="fx-motion absolute inset-0 bg-fuchsia-600 pointer-events-none z-20 animate-[hitFlash_0.55s_ease-out_forwards]"
        />
      )}

      {/* Characters on Stage with HP Bars and Stats ABOVE Sprites */}
      <div
        className="absolute inset-0 flex items-end justify-between gap-6 sm:gap-10 pb-2 pointer-events-none z-10 max-w-5xl mx-auto w-full"
        style={{ paddingLeft: stagePadX, paddingRight: stagePadX }}
      >
        {/* Knight Character Column */}
        <div
          className={`relative transition-all duration-500 ease-out flex flex-col items-center ${
            inCombat ? 'translate-x-0' : 'translate-x-2 sm:translate-x-6'
          }`}
        >
          {/* Knight Stats & HP Bar ABOVE Knight Sprite */}
          <div
            className={`flex flex-col items-center gap-0.5 mb-2.5 sm:mb-3 bg-black/85 rounded border border-sky-400/60 shadow-[0_2px_8px_rgba(0,0,0,0.8)] transition-all ${
              isCompactStage ? 'w-[84px] px-1.5 py-0.5' : 'w-[122px] px-2 py-1'
            }`}
          >
            <span className="text-sky-300 font-pixel font-bold text-[7px] sm:text-[9px] whitespace-nowrap leading-tight">
              🛡️ KNIGHT
            </span>
            {/* HP Bar */}
            <div className="w-full h-1.5 sm:h-2 bg-slate-900 rounded-xs overflow-hidden border border-slate-700">
              <div
                className="h-full bg-gradient-to-r from-sky-400 via-teal-400 to-emerald-400 transition-all duration-500 shadow-[0_0_6px_rgba(56,189,248,0.6)]"
                style={{ width: `${knightHpPercent}%` }}
              />
            </div>
            <span className="text-emerald-300 font-mono text-[7px] sm:text-[9px] whitespace-nowrap leading-tight">
              HP {effectiveKnightHp}/{effectiveKnightMaxHp}
            </span>
          </div>

          <div className="-mb-1.5">
            <PixelKnight
              gender={knightGender}
              state={knightState}
              size={knightSize}
              className="transition-transform"
            />
          </div>

          {/* Footstep Pixel Dust on Walk */}
          {knightState === 'walk' && (
            <div className="absolute inset-x-0 bottom-1 h-8 pointer-events-none z-20" aria-hidden="true">
              {WALK_DUST.map((d, i) => (
                <div
                  key={i}
                  className="fx-motion absolute bottom-0 bg-stone-200/85 border border-[#0d0a18] animate-[dustPuff_0.68s_steps(4)_infinite]"
                  style={{
                    left: d.left,
                    width: d.size,
                    height: d.size,
                    animationDelay: d.delay,
                    ['--dx' as string]: d.dx,
                    ['--dy' as string]: d.dy,
                    ['--dx2' as string]: d.dx2,
                    ['--dy2' as string]: d.dy2,
                  }}
                />
              ))}
            </div>
          )}

          {/* Attack Dash Gust & Crescent Slash Wave */}
          {knightState === 'attack' && (
            <div key="knight-attack-fx" className="absolute inset-0 pointer-events-none z-20" aria-hidden="true">
              {/* Launch Dust & Speed Streaks */}
              {WALK_DUST.map((d, i) => (
                <div
                  key={i}
                  className="fx-motion absolute bottom-1 bg-amber-100/90 border border-[#0d0a18] animate-[dustPuff_0.38s_ease-out_forwards]"
                  style={{
                    left: d.left,
                    width: d.size + 1,
                    height: d.size + 1,
                    animationDelay: `${i * 0.04}s`,
                    ['--dx' as string]: d.dx,
                    ['--dy' as string]: d.dy,
                    ['--dx2' as string]: d.dx2,
                    ['--dy2' as string]: d.dy2,
                  }}
                />
              ))}
              {/* Pixel Crescent Sword Arc */}
              <svg
                width="76"
                height="76"
                viewBox="0 0 24 24"
                shapeRendering="crispEdges"
                className="fx-motion absolute -right-8 bottom-3 overflow-visible animate-[slashCrescent_0.34s_ease-out_forwards]"
                style={{ ['--rot' as string]: '-12deg' }}
              >
                <path
                  d="M7 2 H14 V4 H17 V7 H19 V14 H17 V18 H13 V21 H9 V19 H12 V16 H14 V9 H12 V5 H7 Z"
                  fill="#0d0a18"
                />
                <path
                  d="M9 3 H13 V5 H16 V8 H17 V14 H15 V17 H12 V19 H10 V17 H13 V14 H15 V8 H13 V5 H9 Z"
                  fill="#38bdf8"
                />
                <path
                  d="M11 4 H13 V6 H15 V9 H16 V13 H14 V16 H12 V14 H14 V9 H12 V6 H11 Z"
                  fill="#ffffff"
                />
              </svg>
            </div>
          )}

          {/* Knight Counter / Parry Deflection FX */}
          {knightState === 'counter' && (
            <div
              key="knight-counter-fx"
              className="absolute left-[74%] -translate-x-1/2 pointer-events-none z-25"
              style={{ bottom: knightSize * 0.46 }}
              aria-hidden="true"
            >
              <div className="relative w-0 h-0">
                <div className="fx-motion absolute -left-[30px] -top-[30px] w-[60px] h-[60px] border-2 border-sky-300 animate-[pixelRingPop_0.44s_ease-out_forwards]" />
                <svg
                  width="76"
                  height="76"
                  viewBox="-38 -38 76 76"
                  shapeRendering="crispEdges"
                  className="fx-motion absolute -left-[38px] -top-[38px] overflow-visible animate-[parryRiposteFlash_0.44s_ease-out_forwards]"
                >
                  {/* Pixel Parry Cross-Flare */}
                  <polygon
                    points="0,-30 6,-7 28,0 6,7 0,30 -6,7 -28,0 -6,-7"
                    fill="#38bdf8"
                    stroke="#0d0a18"
                    strokeWidth="3"
                  />
                  <polygon
                    points="0,-20 4,-4 18,0 4,4 0,20 -4,4 -18,0 -4,-4"
                    fill="#fef08a"
                  />
                  <rect x="-3" y="-3" width="6" height="6" fill="#ffffff" />
                </svg>
                {KNIGHT_COUNTER_SPARKS.map((s, i) => (
                  <div
                    key={i}
                    className="fx-motion absolute border border-[#0d0a18] animate-[sparkFly_0.48s_ease-out_forwards]"
                    style={{
                      width: s.size,
                      height: s.size,
                      backgroundColor: s.color,
                      ['--sx' as string]: `${s.x}px`,
                      ['--sy' as string]: `${s.y}px`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Knight Hurt Impact FX (tinted to match caster's spell school when hit by magic) */}
          {knightState === 'hurt' && (
            <div
              key="knight-hurt-fx"
              className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-25"
              style={{ bottom: knightSize * 0.48 }}
              aria-hidden="true"
            >
              <div className="relative w-0 h-0">
                {enemySpell && (
                  <div
                    className="fx-motion absolute -left-[32px] -top-[32px] w-[64px] h-[64px] border-2 animate-[pixelRingPop_0.42s_ease-out_forwards]"
                    style={{ borderColor: enemySpell.secondary }}
                  />
                )}
                <svg
                  width="82"
                  height="82"
                  viewBox="-41 -41 82 82"
                  shapeRendering="crispEdges"
                  className="fx-motion absolute -left-[41px] -top-[41px] overflow-visible animate-[impactBurst_0.42s_ease-out_forwards]"
                >
                  <polygon
                    points="0,-36 8,-12 34,-14 14,4 22,30 0,14 -22,30 -14,4 -34,-14 -8,-12"
                    fill={enemySpell ? enemySpell.primary : '#f43f5e'}
                    stroke="#0d0a18"
                    strokeWidth="4"
                  />
                  <polygon
                    points="0,-24 5,-8 22,-9 9,3 15,20 0,9 -15,20 -9,3 -22,-9 -5,-8"
                    fill={enemySpell ? enemySpell.core : '#ffe4e6'}
                  />
                </svg>
                {[38, -38].map((rot) => (
                  <div
                    key={rot}
                    className="fx-motion absolute -left-[36px] -top-[3px] w-[72px] h-[6px] border border-[#0d0a18] animate-[slashCross_0.38s_ease-out_forwards]"
                    style={{
                      backgroundColor: enemySpell ? enemySpell.secondary : '#fecdd3',
                      ['--rot' as string]: `${rot}deg`,
                    }}
                  />
                ))}
                {KNIGHT_HURT_SPARKS.map((s, i) => (
                  <div
                    key={i}
                    className="fx-motion absolute border border-[#0d0a18] animate-[sparkFly_0.48s_ease-out_forwards]"
                    style={{
                      width: s.size,
                      height: s.size,
                      backgroundColor: enemySpell
                        ? i % 2 === 0
                          ? enemySpell.secondary
                          : enemySpell.core
                        : s.color,
                      ['--sx' as string]: `${s.x}px`,
                      ['--sy' as string]: `${s.y}px`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Knight Victory Sparkles */}
          {knightState === 'victory' && (
            <div className="absolute inset-0 pointer-events-none z-20" aria-hidden="true">
              {VICTORY_STARS.map((v, i) => (
                <svg
                  key={i}
                  width="14"
                  height="14"
                  viewBox="0 0 7 7"
                  shapeRendering="crispEdges"
                  className="fx-motion absolute animate-[victorySparkRise_1.15s_steps(5)_infinite]"
                  style={{ left: v.left, bottom: v.bottom, animationDelay: v.delay }}
                >
                  <rect x="3" y="0" width="1" height="7" fill={v.color} />
                  <rect x="0" y="3" width="7" height="1" fill={v.color} />
                  <rect x="2" y="2" width="3" height="3" fill="#ffffff" />
                </svg>
              ))}
            </div>
          )}

          {/* Enemy Ultimate Impact FX on the Knight */}
          {enemyState === 'ultimate' && (
            <div
              key="enemy-ult-pillar"
              className="absolute left-1/2 -translate-x-1/2 bottom-0 pointer-events-none z-25 flex flex-col items-center"
              aria-hidden="true"
            >
              {/* Crimson Abyssal Sky Pillar */}
              <div className="fx-motion w-16 sm:w-24 h-64 bg-gradient-to-t from-rose-600 via-fuchsia-500/90 to-transparent animate-[ultimateBeam_0.8s_ease-out_forwards]" />
              <div className="fx-motion absolute bottom-0 w-6 sm:w-8 h-64 bg-gradient-to-t from-white via-rose-200 to-transparent animate-[ultimateBeam_0.65s_ease-out_forwards]" />
              {/* Stepped Pixel Shockwave Frames */}
              <div className="fx-motion absolute bottom-4 w-28 h-28 border-4 border-rose-500 animate-[pixelRingPop_0.6s_ease-out_forwards]" />
              <div className="fx-motion absolute bottom-6 w-20 h-20 border-2 border-fuchsia-300 animate-[pixelRingPop_0.48s_ease-out_forwards]" />
              {/* Multi-angle Dark-Outlined Abyssal Slashes */}
              {[35, -35, 80, -80].map((rot) => (
                <div
                  key={rot}
                  className="fx-motion absolute bottom-10 -left-[55px] w-[110px] h-[6px] bg-rose-300 border border-[#0d0a18] animate-[slashCross_0.5s_ease-out_forwards]"
                  style={{ ['--rot' as string]: `${rot}deg` }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Floating Combat Numbers / Hit text */}
        <div className="absolute inset-x-0 top-1/4 bottom-1/3 pointer-events-none flex items-center justify-center z-20 px-2">
          {floatingText.map((item) => (
            <div
              key={item.id}
              className={`absolute font-pixel animate-[floatUp_0.9s_ease-out_forwards] text-center drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] max-w-[90%] leading-tight ${
                item.isCrit
                  ? 'text-sm sm:text-xl font-bold text-amber-300'
                  : 'text-xs sm:text-sm font-bold'
              }`}
              style={{ color: item.color }}
            >
              {item.text}
            </div>
          ))}
        </div>

        {/* Enemy Entity Column */}
        <div
          className={`relative transition-all duration-500 ease-out flex flex-col items-center ${
            inCombat
              ? 'opacity-100 translate-x-0 scale-100'
              : 'opacity-0 translate-x-14 scale-90'
          }`}
        >
          {currentEnemy && (
            <>
              {/* Enemy Stats & HP Bar ABOVE Enemy Sprite */}
              <div
                className={`flex flex-col items-center gap-0.5 mb-2.5 sm:mb-3 bg-black/85 rounded border shadow-[0_2px_8px_rgba(0,0,0,0.8)] transition-all ${
                  isCompactStage
                    ? 'min-w-[88px] max-w-[116px] px-1.5 py-0.5'
                    : 'min-w-[122px] max-w-[185px] px-2 py-1'
                }`}
                style={{ borderColor: currentEnemy.colorTheme }}
              >
                <span
                  className="w-full font-pixel font-bold text-[7px] sm:text-[9px] text-center leading-tight truncate"
                  style={{ color: currentEnemy.colorTheme }}
                  title={currentEnemy.name}
                >
                  {isBossEncounter ? '👑 ' : '⚔️ '}
                  {currentEnemy.name.toUpperCase()}
                </span>
                {/* HP Bar */}
                <div className="w-full h-1.5 sm:h-2 bg-slate-900 rounded-xs overflow-hidden border border-slate-700">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 via-orange-500 to-rose-600 transition-all duration-500 shadow-[0_0_6px_rgba(244,63,94,0.6)]"
                    style={{ width: `${enemyHpPercent}%` }}
                  />
                </div>
                <span className="text-rose-300 font-mono text-[7px] sm:text-[9px] whitespace-nowrap leading-tight">
                  HP {effectiveEnemyHp}/{effectiveEnemyMaxHp}
                </span>
              </div>

              <PixelEnemy enemy={currentEnemy} state={enemyState} size={enemySize} />

              {/* Enemy Attack FX: Magic Spell Projectile for Casters, Melee Dash Streaks for Physical */}
              {enemyState === 'attack' &&
                (enemySpell ? (
                  <EnemySpellFx spell={enemySpell} enemySize={enemySize} />
                ) : (
                  <div className="absolute inset-0 pointer-events-none z-20" aria-hidden="true">
                    <div
                      className="fx-motion absolute -left-8 bottom-8 w-16 h-2 bg-rose-400 border border-[#0d0a18] animate-[enemyDashStreak_0.4s_ease-out_forwards]"
                    />
                    <div
                      className="fx-motion absolute -left-6 bottom-5 w-12 h-1.5 bg-amber-200 border border-[#0d0a18] animate-[enemyDashStreak_0.44s_ease-out_forwards]"
                    />
                  </div>
                ))}

              {/* Knight Ultimate Finisher FX on the Enemy (Fire / Frost / Lightning / Shadow) */}
              {knightState === 'ultimate' && (
                <div
                  key="knight-ult-pillar"
                  className="absolute left-1/2 -translate-x-1/2 bottom-0 pointer-events-none z-25 flex flex-col items-center"
                  aria-hidden="true"
                >
                  {/* Elemental Sky Beam Pillar */}
                  <div
                    className={`fx-motion w-20 sm:w-28 h-64 bg-gradient-to-t animate-[ultimateBeam_0.85s_ease-out_forwards] ${
                      magicType === 'fire'
                        ? 'from-red-600 via-orange-400/95 to-transparent'
                        : magicType === 'frost'
                        ? 'from-blue-600 via-cyan-300/95 to-transparent'
                        : magicType === 'lightning'
                        ? 'from-indigo-600 via-yellow-300/95 to-transparent'
                        : 'from-purple-900 via-fuchsia-500/95 to-transparent'
                    }`}
                  />
                  <div
                    className={`fx-motion absolute bottom-0 w-8 sm:w-10 h-64 bg-gradient-to-t animate-[ultimateBeam_0.7s_ease-out_forwards] ${
                      magicType === 'fire'
                        ? 'from-white via-amber-200 to-transparent'
                        : magicType === 'frost'
                        ? 'from-white via-sky-100 to-transparent'
                        : magicType === 'lightning'
                        ? 'from-white via-yellow-100 to-transparent'
                        : 'from-white via-fuchsia-200 to-transparent'
                    }`}
                  />
                  {/* Elemental Stepped Pixel Shockwave Frames */}
                  <div
                    className={`fx-motion absolute bottom-6 w-32 h-32 border-4 animate-[pixelRingPop_0.65s_ease-out_forwards] ${
                      magicType === 'fire'
                        ? 'border-orange-400'
                        : magicType === 'frost'
                        ? 'border-cyan-300'
                        : magicType === 'lightning'
                        ? 'border-yellow-300'
                        : 'border-purple-400'
                    }`}
                  />
                  <div
                    className={`fx-motion absolute bottom-8 w-24 h-24 border-2 animate-[pixelRingPop_0.5s_ease-out_forwards] ${
                      magicType === 'fire'
                        ? 'border-amber-200'
                        : magicType === 'frost'
                        ? 'border-sky-100'
                        : magicType === 'lightning'
                        ? 'border-yellow-100'
                        : 'border-fuchsia-200'
                    }`}
                  />
                  {/* Starburst Dark-Outlined Elemental Slashes */}
                  {[25, -25, 65, -65, 0].map((rot) => (
                    <div
                      key={rot}
                      className={`fx-motion absolute bottom-12 -left-[60px] w-[120px] h-[6px] border border-[#0d0a18] animate-[slashCross_0.5s_ease-out_forwards] ${
                        magicType === 'fire'
                          ? 'bg-amber-200'
                          : magicType === 'frost'
                          ? 'bg-sky-100'
                          : magicType === 'lightning'
                          ? 'bg-yellow-100'
                          : 'bg-fuchsia-200'
                      }`}
                      style={{ ['--rot' as string]: `${rot}deg` }}
                    />
                  ))}
                  {SPARKS.map((s, i) => (
                    <div
                      key={i}
                      className="fx-motion absolute bottom-12 border border-[#0d0a18] animate-[sparkFly_0.65s_ease-out_forwards]"
                      style={{
                        width: s.size + 1,
                        height: s.size + 1,
                        backgroundColor:
                          i % 2 === 0 ? knightSkill.primaryHex : knightSkill.coreHex,
                        ['--sx' as string]: `${Math.round(s.x * 1.25)}px`,
                        ['--sy' as string]: `${Math.round(s.y * 1.25)}px`,
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Impact FX on the enemy when hit or killed (Normal / Burned / Frozen / Shocked / Shadowed) */}
              {(enemyState === 'hurt' || enemyState === 'defeated' || isEnemyFinisherState) && (
                <div
                  key={`impact-${enemyState}`}
                  className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-20"
                  style={{ bottom: enemySize * 0.5 - 8 }}
                  aria-hidden="true"
                >
                  <div className="relative w-0 h-0">
                    {/* Expanding Stepped Pixel Shockwave */}
                    <div
                      className={`fx-motion absolute -left-[34px] -top-[34px] w-[68px] h-[68px] border-2 animate-[pixelRingPop_0.45s_ease-out_forwards] ${
                        enemyState === 'burned'
                          ? 'border-orange-400'
                          : enemyState === 'frozen'
                          ? 'border-cyan-200'
                          : enemyState === 'shocked'
                          ? 'border-yellow-300'
                          : enemyState === 'shadowed'
                          ? 'border-purple-400'
                          : 'border-amber-200'
                      }`}
                    />
                    {/* Dan the Man Style Layered Comic Starburst */}
                    <svg
                      width="94"
                      height="94"
                      viewBox="-47 -47 94 94"
                      shapeRendering="crispEdges"
                      className="fx-motion absolute -left-[47px] -top-[47px] overflow-visible animate-[impactBurst_0.48s_ease-out_forwards]"
                    >
                      <polygon
                        points="0,-42 9,-13 40,-15 15,5 25,36 0,17 -25,36 -15,5 -40,-15 -9,-13"
                        fill={
                          enemyState === 'burned'
                            ? '#dc2626'
                            : enemyState === 'frozen'
                            ? '#0284c7'
                            : enemyState === 'shocked'
                            ? '#eab308'
                            : enemyState === 'shadowed'
                            ? '#7e22ce'
                            : '#f97316'
                        }
                        stroke="#0d0a18"
                        strokeWidth="4"
                      />
                      <polygon
                        points="0,-30 6,-9 28,-10 10,3 17,25 0,11 -17,25 -10,3 -28,-10 -6,-9"
                        fill={
                          enemyState === 'burned'
                            ? '#fb923c'
                            : enemyState === 'frozen'
                            ? '#7dd3fc'
                            : enemyState === 'shocked'
                            ? '#fef08a'
                            : enemyState === 'shadowed'
                            ? '#c084fc'
                            : '#fef08a'
                        }
                      />
                      <polygon
                        points="0,-16 4,-5 15,-5 5,2 9,14 0,6 -9,14 -5,2 -15,-5 -4,-5"
                        fill={
                          enemyState === 'burned'
                            ? '#fef08a'
                            : '#ffffff'
                        }
                      />
                    </svg>
                    {/* Pixel Crescent Slash Overlay */}
                    <svg
                      width="68"
                      height="68"
                      viewBox="0 0 24 24"
                      shapeRendering="crispEdges"
                      className="fx-motion absolute -left-[34px] -top-[34px] overflow-visible animate-[slashCrescent_0.38s_ease-out_forwards]"
                      style={{ ['--rot' as string]: '-20deg' }}
                    >
                      <path
                        d="M5 4 H13 V6 H17 V10 H19 V16 H16 V20 H11 V18 H14 V15 H15 V10 H12 V7 H5 Z"
                        fill={
                          enemyState === 'burned'
                            ? '#fef08a'
                            : enemyState === 'frozen'
                            ? '#bae6fd'
                            : enemyState === 'shocked'
                            ? '#fef9c3'
                            : enemyState === 'shadowed'
                            ? '#f5d0fe'
                            : '#ffffff'
                        }
                        stroke="#0d0a18"
                        strokeWidth="1"
                      />
                    </svg>
                    {[45, -45].map((rot) => (
                      <div
                        key={rot}
                        className={`fx-motion absolute -left-[42px] -top-[3px] w-[84px] h-[6px] border border-[#0d0a18] animate-[slashCross_0.4s_ease-out_forwards] ${
                          enemyState === 'burned'
                            ? 'bg-orange-200'
                            : enemyState === 'frozen'
                            ? 'bg-sky-100'
                            : enemyState === 'shocked'
                            ? 'bg-yellow-100'
                            : enemyState === 'shadowed'
                            ? 'bg-fuchsia-200'
                            : 'bg-white'
                        }`}
                        style={{ ['--rot' as string]: `${rot}deg` }}
                      />
                    ))}
                    {SPARKS.map((s, i) => (
                      <div
                        key={i}
                        className="fx-motion absolute border border-[#0d0a18] animate-[sparkFly_0.55s_ease-out_forwards]"
                        style={{
                          width: s.size,
                          height: s.size,
                          backgroundColor:
                            enemyState === 'burned'
                              ? i % 2 === 0
                                ? '#f97316'
                                : '#fef08a'
                              : enemyState === 'frozen'
                              ? i % 2 === 0
                                ? '#38bdf8'
                                : '#e0f2fe'
                              : enemyState === 'shocked'
                              ? i % 2 === 0
                                ? '#facc15'
                                : '#fef9c3'
                              : enemyState === 'shadowed'
                              ? i % 2 === 0
                                ? '#a855f7'
                                : '#f5d0fe'
                              : s.color,
                          ['--sx' as string]: `${s.x}px`,
                          ['--sy' as string]: `${s.y}px`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Block Shield Deflection FX on the enemy when blocking Knight's attack */}
              {enemyState === 'block' && (
                <div
                  key="block-fx"
                  className="absolute left-1/4 -translate-x-1/2 pointer-events-none z-20"
                  style={{ bottom: enemySize * 0.5 - 6 }}
                  aria-hidden="true"
                >
                  <div className="relative w-0 h-0">
                    <div
                      className="fx-motion absolute -left-[30px] -top-[30px] w-[60px] h-[60px] border-2 animate-[pixelRingPop_0.42s_ease-out_forwards]"
                      style={{ borderColor: isBossEncounter ? '#fb7185' : '#38bdf8' }}
                    />
                    <svg
                      width="84"
                      height="84"
                      viewBox="-42 -42 84 84"
                      shapeRendering="crispEdges"
                      className="fx-motion absolute -left-[42px] -top-[42px] overflow-visible animate-[shieldWardPop_0.45s_ease-out_forwards]"
                    >
                      {/* Hexagonal Runic Aegis Ward */}
                      <polygon
                        points="0,-34 30,-17 30,17 0,34 -30,17 -30,-17"
                        fill={isBossEncounter ? 'rgba(244,63,94,0.28)' : 'rgba(56,189,248,0.28)'}
                        stroke="#0d0a18"
                        strokeWidth="5"
                      />
                      <polygon
                        points="0,-34 30,-17 30,17 0,34 -30,17 -30,-17"
                        fill="none"
                        stroke={isBossEncounter ? '#fb7185' : '#38bdf8'}
                        strokeWidth="2.5"
                      />
                      <polygon
                        points="0,-22 19,-11 19,11 0,22 -19,11 -19,-11"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                    </svg>
                    {SPARKS.slice(0, 5).map((s, i) => (
                      <div
                        key={i}
                        className="fx-motion absolute w-2 h-2 bg-sky-300 border border-[#0d0a18] animate-[sparkFly_0.45s_ease-out_forwards]"
                        style={{
                          ['--sx' as string]: `${-Math.abs(s.x)}px`,
                          ['--sy' as string]: `${s.y}px`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* JRPG / Anime Elemental Skill Cut-In Banner Overlay */}
      {cutInState === 'knight' && (
        <div
          key="cutin-knight"
          className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center overflow-hidden bg-slate-950/75 animate-[cutInBackdrop_0.85s_ease-out_forwards]"
          aria-hidden="true"
        >
          <div
            className={`relative w-[112%] h-24 sm:h-28 border-y-4 flex items-center justify-between px-6 sm:px-14 overflow-hidden animate-[cutInSlideKnight_0.85s_cubic-bezier(0.16,1,0.3,1)_forwards] ${
              magicType === 'fire'
                ? 'bg-gradient-to-r from-red-950 via-orange-600 to-amber-400 border-amber-200'
                : magicType === 'frost'
                ? 'bg-gradient-to-r from-slate-950 via-cyan-600 to-sky-300 border-sky-100'
                : magicType === 'lightning'
                ? 'bg-gradient-to-r from-indigo-950 via-amber-500 to-yellow-300 border-yellow-100'
                : 'bg-gradient-to-r from-[#120621] via-purple-700 to-fuchsia-500 border-fuchsia-200'
            }`}
          >
            {/* Speed lines */}
            <div className="absolute inset-0 opacity-35 pointer-events-none animate-[speedLinesMove_0.35s_linear_infinite]">
              <div className="w-[160%] h-1.5 bg-white/80 my-2.5" />
              <div
                className={`w-[160%] h-0.5 my-4 translate-x-8 ${
                  magicType === 'fire'
                    ? 'bg-amber-200'
                    : magicType === 'frost'
                    ? 'bg-cyan-100'
                    : magicType === 'lightning'
                    ? 'bg-yellow-100'
                    : 'bg-fuchsia-200'
                }`}
              />
              <div
                className={`w-[160%] h-2 my-3 -translate-x-6 ${
                  magicType === 'fire'
                    ? 'bg-orange-200/70'
                    : magicType === 'frost'
                    ? 'bg-sky-200/70'
                    : magicType === 'lightning'
                    ? 'bg-yellow-200/70'
                    : 'bg-purple-200/70'
                }`}
              />
              <div className="w-[160%] h-1 bg-white/90 my-3.5 translate-x-4" />
            </div>

            {/* Close-up Knight Portrait */}
            <div className="relative z-10 flex items-center gap-3 sm:gap-5">
              <div
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 flex items-center justify-center overflow-hidden shrink-0 ${
                  magicType === 'fire'
                    ? 'bg-red-950/90 border-amber-300'
                    : magicType === 'frost'
                    ? 'bg-slate-950/90 border-sky-200'
                    : magicType === 'lightning'
                    ? 'bg-indigo-950/90 border-yellow-200'
                    : 'bg-[#1a0b2e]/90 border-fuchsia-300'
                }`}
              >
                <PixelKnight
                  gender={knightGender}
                  state="ultimate"
                  size={86}
                  className="scale-125 translate-y-2"
                />
              </div>
              <div className="flex flex-col">
                <span
                  className={`font-pixel text-[8px] sm:text-[10px] tracking-widest uppercase ${
                    magicType === 'fire'
                      ? 'text-amber-200'
                      : magicType === 'frost'
                      ? 'text-sky-100'
                      : magicType === 'lightning'
                      ? 'text-yellow-100'
                      : 'text-fuchsia-200'
                  }`}
                >
                  {knightSkill.emoji} FIRST-TRY PERFECT CRACK! {knightSkill.emoji}
                </span>
                <span
                  className={`font-pixel text-sm sm:text-xl md:text-2xl text-white font-bold tracking-wider ${
                    magicType === 'fire'
                      ? 'drop-shadow-[0_2px_0_#9a3412]'
                      : magicType === 'frost'
                      ? 'drop-shadow-[0_2px_0_#0369a1]'
                      : magicType === 'lightning'
                      ? 'drop-shadow-[0_2px_0_#312e81]'
                      : 'drop-shadow-[0_2px_0_#4c1d95]'
                  }`}
                >
                  {knightSkill.skillName}!
                </span>
                <span
                  className={`font-mono text-[9px] sm:text-xs font-bold ${
                    magicType === 'fire'
                      ? 'text-amber-100'
                      : magicType === 'frost'
                      ? 'text-cyan-100'
                      : magicType === 'lightning'
                      ? 'text-yellow-100'
                      : 'text-fuchsia-100'
                  }`}
                >
                  {knightSkill.cutInSubtitle}
                </span>
              </div>
            </div>

            <div className="hidden sm:flex items-center justify-center text-3xl font-pixel text-white opacity-85">
              {knightSkill.emoji}⚔️{knightSkill.emoji}
            </div>
          </div>
        </div>
      )}

      {cutInState === 'enemy' && currentEnemy && (
        <div
          key="cutin-enemy"
          className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center overflow-hidden bg-black/80 animate-[cutInBackdrop_0.85s_ease-out_forwards]"
          aria-hidden="true"
        >
          <div className="relative w-[112%] h-24 sm:h-28 bg-gradient-to-l from-rose-950 via-red-700 to-fuchsia-900 border-y-4 border-rose-300 flex items-center justify-between px-6 sm:px-14 overflow-hidden animate-[cutInSlideEnemy_0.85s_cubic-bezier(0.16,1,0.3,1)_forwards]">
            {/* Speed lines */}
            <div className="absolute inset-0 opacity-35 pointer-events-none animate-[speedLinesMove_0.35s_linear_infinite]">
              <div className="w-[160%] h-1.5 bg-rose-200/80 my-2.5" />
              <div className="w-[160%] h-0.5 bg-fuchsia-300 my-4 -translate-x-8" />
              <div className="w-[160%] h-2 bg-red-300/70 my-3 translate-x-6" />
              <div className="w-[160%] h-1 bg-white/80 my-3.5 -translate-x-4" />
            </div>

            <div className="hidden sm:flex items-center justify-center text-3xl font-pixel text-rose-200 opacity-80">
              ☠️🔥☠️
            </div>

            {/* Close-up Enemy Portrait & Ultimate Callout */}
            <div className="relative z-10 flex items-center gap-3 sm:gap-5 ml-auto text-right">
              <div className="flex flex-col items-end">
                <span className="font-pixel text-[8px] sm:text-[10px] text-rose-200 tracking-widest uppercase">
                  💀 {currentEnemy.name.toUpperCase()} — FATAL RECKONING 💀
                </span>
                <span className="font-pixel text-sm sm:text-xl md:text-2xl text-white font-bold tracking-wider drop-shadow-[0_2px_0_#881337]">
                  ABYSSAL OBLITERATION!
                </span>
                <span className="font-mono text-[9px] sm:text-xs text-rose-100 font-bold">
                  ENEMY ULTIMATE SKILL — RUNE SHIELD SHATTERED
                </span>
              </div>
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-rose-950/90 border-2 border-rose-400 flex items-center justify-center overflow-hidden shrink-0">
                <PixelEnemy
                  enemy={currentEnemy}
                  state="attack"
                  size={84}
                  className="scale-125 translate-y-1"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Subtle CRT Scanlines */}
      <div className="absolute inset-0 scanlines opacity-35 pointer-events-none z-30" />
    </div>
  );
};
