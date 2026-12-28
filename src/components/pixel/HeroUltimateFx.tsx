import React from 'react';
import { KnightMagicType, KnightSkillInfo } from '../../data/knightSkills';
import { PixelLayer } from './sprites/pixelUtils';
import {
  FIRE_HURRICANE_FRAMES,
  FIRE_HURRICANE_H,
  FIRE_HURRICANE_W,
} from './sprites/fireHurricaneSprite';

interface HeroUltimateFxProps {
  magicType: KnightMagicType;
  knightSkill: KnightSkillInfo;
  enemySize: number;
  stageHeight: number;
  travelDistance: number;
}

const ULTIMATE_SPARKS = [
  { x: 44, y: -36, size: 6 },
  { x: -42, y: -32, size: 5 },
  { x: 52, y: 8, size: 6 },
  { x: -50, y: 12, size: 5 },
  { x: 26, y: 42, size: 5 },
  { x: -24, y: 40, size: 6 },
  { x: 10, y: -54, size: 5 },
  { x: -12, y: 52, size: 5 },
] as const;

const THUNDER_BOLTS = [
  {
    id: 'center',
    offsetX: '0px',
    width: 72,
    vbHeight: 360,
    delay: '0s',
    points: '36,0 22,58 42,72 18,142 40,158 16,232 38,248 20,316 36,360',
    branch: '42,72 60,114 48,132',
    branch2: '18,142 6,184 16,198',
  },
  {
    id: 'left',
    offsetX: '-38px',
    width: 58,
    vbHeight: 360,
    delay: '0.14s',
    points: '20,0 34,62 16,78 34,154 14,172 34,254 18,270 36,360',
    branch: '16,78 4,118 14,134',
    branch2: '34,154 48,192 38,208',
  },
  {
    id: 'right',
    offsetX: '38px',
    width: 58,
    vbHeight: 360,
    delay: '0.26s',
    points: '38,0 22,60 40,76 22,152 42,170 22,252 38,268 20,360',
    branch: '40,76 54,116 44,132',
    branch2: '22,152 8,192 18,208',
  },
] as const;

// Advancing wave of sharp ice spikes racing from Frost Valkyrie across the ground into the enemy
const ICE_WAVE_SPIKES = [
  { id: 'wave-1', progress: -0.94, width: 20, height: 42, rotate: '18deg', delay: '0s' },
  { id: 'wave-2', progress: -0.76, width: 24, height: 58, rotate: '16deg', delay: '0.06s' },
  { id: 'wave-3', progress: -0.58, width: 28, height: 76, rotate: '14deg', delay: '0.12s' },
  { id: 'wave-4', progress: -0.4, width: 32, height: 96, rotate: '12deg', delay: '0.18s' },
  { id: 'wave-5', progress: -0.22, width: 38, height: 120, rotate: '10deg', delay: '0.24s' },
  { id: 'impact-core', progress: -0.04, width: 52, height: 164, rotate: '5deg', delay: '0.3s' },
  { id: 'impact-rear', progress: 0.14, width: 40, height: 126, rotate: '-10deg', delay: '0.36s' },
] as const;

const HURRICANE_EMBERS = [
  { ex0: '-30px', ex1: '32px', ex2: '-42px', ex3: '48px', size: 6, color: '#fef08a', delay: '0s' },
  { ex0: '26px', ex1: '-34px', ex2: '44px', ex3: '-50px', size: 5, color: '#f97316', delay: '0.08s' },
  { ex0: '-18px', ex1: '40px', ex2: '-36px', ex3: '56px', size: 7, color: '#fbbf24', delay: '0.16s' },
  { ex0: '22px', ex1: '-26px', ex2: '38px', ex3: '-44px', size: 5, color: '#ffffff', delay: '0.24s' },
  { ex0: '-24px', ex1: '28px', ex2: '-48px', ex3: '40px', size: 6, color: '#ef4444', delay: '0.32s' },
  { ex0: '16px', ex1: '-38px', ex2: '30px', ex3: '-54px', size: 6, color: '#fef08a', delay: '0.12s' },
] as const;

/** Crisp dark-outlined pixel-art crystalline ice spike */
const PixelIceSpikeSvg: React.FC<{
  width: number;
  height: number;
  className?: string;
  style?: React.CSSProperties;
}> = ({ width, height, className = '', style }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 24 64"
    preserveAspectRatio="none"
    shapeRendering="crispEdges"
    className={className}
    style={style}
  >
    {/* Dark pixel ink outline */}
    <polygon
      points="12,0 23,40 20,64 4,64 1,40"
      fill="#0d0a18"
    />
    {/* Deep glacier blue shadow facet (right) */}
    <polygon
      points="12,4 21,40 18,62 12,62"
      fill="#0284c7"
    />
    {/* Bright cyan ice body facet (left) */}
    <polygon
      points="12,4 3,40 6,62 12,62"
      fill="#38bdf8"
    />
    {/* Specular frost highlight edge */}
    <polygon
      points="12,4 6,38 9,60 12,60"
      fill="#bae6fd"
    />
    {/* Razor white-hot tip & ridge */}
    <polygon
      points="12,4 10,22 12,34 14,22"
      fill="#ffffff"
    />
    {/* Small jagged side crystal shards */}
    <polygon points="1,48 5,36 7,58 2,62" fill="#7dd3fc" stroke="#0d0a18" strokeWidth="1" />
    <polygon points="23,46 19,34 17,58 22,62" fill="#0369a1" stroke="#0d0a18" strokeWidth="1" />
  </svg>
);

/** Crisp dark-outlined pixel-art spectral shadow hand */
const PixelShadowHandSvg: React.FC<{
  className?: string;
  style?: React.CSSProperties;
  mirrored?: boolean;
  size?: number;
}> = ({ className = '', style, mirrored = false, size = 76 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 28"
    shapeRendering="crispEdges"
    className={className}
    style={style}
  >
    <g transform={mirrored ? 'translate(28, 0) scale(-1, 1)' : undefined}>
      {/* Dark pixel ink silhouette */}
      <path
        d="M9 27 V18 H6 V11 H4 V6 H7 V10 H9 V4 H12 V9 H14 V2 H17 V9 H19 V4 H22 V11 H24 V8 H26 V15 H23 V20 H20 V27 Z"
        fill="#0d0a18"
      />
      {/* Deep obsidian-violet shadow forearm & palm */}
      <rect x="10" y="18" width="9" height="9" fill="#1e1038" />
      <rect x="8" y="12" width="13" height="7" fill="#2e1065" />
      <rect x="11" y="14" width="7" height="5" fill="#4c1d95" />
      {/* Five grasping spectral fingers */}
      <rect x="5" y="7" width="2" height="6" fill="#3b0764" />
      <rect x="10" y="5" width="2" height="8" fill="#581c87" />
      <rect x="15" y="3" width="2" height="10" fill="#6b21a8" />
      <rect x="20" y="5" width="2" height="8" fill="#581c87" />
      <rect x="23" y="9" width="2" height="6" fill="#3b0764" />
      {/* Razor glowing amethyst-white shadow claws */}
      <rect x="5" y="6" width="2" height="2" fill="#f5d0fe" />
      <rect x="10" y="4" width="2" height="2" fill="#ffffff" />
      <rect x="15" y="2" width="2" height="2" fill="#ffffff" />
      <rect x="20" y="4" width="2" height="2" fill="#f5d0fe" />
      <rect x="23" y="8" width="2" height="2" fill="#e879f9" />
      {/* Glowing runic eye / sigil on palm */}
      <rect x="13" y="15" width="3" height="2" fill="#c084fc" />
      <rect x="14" y="15" width="1" height="2" fill="#ffffff" />
      {/* Spectral purple outline highlights */}
      <rect x="11" y="20" width="2" height="5" fill="#7e22ce" />
      <rect x="16" y="21" width="2" height="5" fill="#9333ea" />
    </g>
  </svg>
);

export const HeroUltimateFx: React.FC<HeroUltimateFxProps> = ({
  magicType,
  knightSkill,
  enemySize,
  stageHeight,
  travelDistance,
}) => {
  // --- 1. STORM TEMPLAR: CALLING THE THUNDERBOLTS ---
  if (magicType === 'lightning') {
    const boltHeight = Math.max(180, stageHeight);
    const cloudBottom = Math.max(115, stageHeight - 54);

    return (
      <div
        key="knight-ult-thunderbolts"
        className="absolute left-1/2 -translate-x-1/2 bottom-0 pointer-events-none z-25 flex flex-col items-center"
        aria-hidden="true"
      >
        {/* Pixel Storm Cloud perched right at the top of the sky background */}
        <svg
          width="176"
          height="54"
          viewBox="0 0 52 18"
          shapeRendering="crispEdges"
          className="fx-motion absolute overflow-visible animate-[stormCloudAppear_0.92s_ease-out_forwards]"
          style={{ bottom: cloudBottom }}
        >
          <path
            d="M8 14 H44 V10 H47 V7 H41 V4 H33 V2 H20 V4 H12 V7 H5 V10 H8 Z"
            fill="#0d0a18"
          />
          <rect x="9" y="8" width="34" height="5" fill="#1e1b4b" />
          <rect x="13" y="5" width="26" height="5" fill="#312e81" />
          <rect x="20" y="3" width="13" height="4" fill="#4338ca" />
          {/* Charged golden-cyan underbelly glow */}
          <rect x="12" y="12" width="28" height="2" fill="#eab308" />
          <rect x="18" y="13" width="16" height="1" fill="#fef08a" />
          <rect x="15" y="10" width="3" height="2" fill="#38bdf8" />
          <rect x="33" y="10" width="3" height="2" fill="#38bdf8" />
        </svg>

        {/* Three Staggered Striking Pixel Thunderbolts from the very top of the background to Enemy */}
        {THUNDER_BOLTS.map((bolt) => (
          <svg
            key={bolt.id}
            width={bolt.width}
            height={boltHeight}
            viewBox={`0 0 ${bolt.width} ${bolt.vbHeight}`}
            preserveAspectRatio="none"
            shapeRendering="crispEdges"
            className="fx-motion absolute bottom-2 overflow-visible animate-[thunderboltStrike_0.48s_steps(4)_forwards]"
            style={{
              transformOrigin: '50% 0%',
              marginLeft: bolt.offsetX,
              animationDelay: bolt.delay,
              opacity: 0,
            }}
          >
            {/* Thick dark pixel outline */}
            <polyline
              points={bolt.points}
              fill="none"
              stroke="#0d0a18"
              strokeWidth="11"
              strokeLinecap="square"
              strokeLinejoin="miter"
              vectorEffect="non-scaling-stroke"
            />
            {/* Electric gold outer lightning body */}
            <polyline
              points={bolt.points}
              fill="none"
              stroke="#facc15"
              strokeWidth="7"
              strokeLinecap="square"
              strokeLinejoin="miter"
              vectorEffect="non-scaling-stroke"
            />
            {/* White-hot lightning core */}
            <polyline
              points={bolt.points}
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="square"
              strokeLinejoin="miter"
              vectorEffect="non-scaling-stroke"
            />
            {/* Forked cyan plasma offshoots */}
            <polyline
              points={bolt.branch}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="3"
              strokeLinecap="square"
              strokeLinejoin="miter"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points={bolt.branch2}
              fill="none"
              stroke="#fef08a"
              strokeWidth="2.5"
              strokeLinecap="square"
              strokeLinejoin="miter"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        ))}

        {/* Electric Ground Impact Shockwaves */}
        <div className="fx-motion absolute bottom-3 w-36 h-12 border-4 border-yellow-300 bg-yellow-400/20 animate-[pixelRingPop_0.58s_ease-out_forwards]" />
        <div
          className="fx-motion absolute bottom-5 w-24 h-24 border-2 border-cyan-300 animate-[pixelRingPop_0.52s_ease-out_0.12s_forwards]"
          style={{ opacity: 0 }}
        />

        {/* High-Voltage Impact Sparks */}
        {ULTIMATE_SPARKS.map((s, i) => (
          <div
            key={i}
            className="fx-motion absolute bottom-12 border border-[#0d0a18] animate-[sparkFly_0.65s_ease-out_forwards]"
            style={{
              width: s.size + 1,
              height: s.size + 1,
              backgroundColor: i % 3 === 0 ? '#38bdf8' : i % 2 === 0 ? '#facc15' : '#ffffff',
              ['--sx' as string]: `${Math.round(s.x * 1.3)}px`,
              ['--sy' as string]: `${Math.round(s.y * 1.25)}px`,
            }}
          />
        ))}
      </div>
    );
  }

  // --- 2. SHADOW NIGHTBLADE: SUMMONING THE SHADOW HANDS ---
  if (magicType === 'shadow') {
    const handSize = Math.round(Math.max(66, Math.min(96, enemySize * 0.72)));
    return (
      <div
        key="knight-ult-shadow-hands"
        className="absolute left-1/2 -translate-x-1/2 bottom-0 pointer-events-none z-25 flex flex-col items-center"
        aria-hidden="true"
      >
        {/* Umbral Void Summoning Portal under Enemy */}
        <div className="fx-motion absolute bottom-0 w-40 sm:w-48 h-10 rounded-full bg-[#090514] border-4 border-purple-500 shadow-[0_0_24px_rgba(168,85,247,0.85)] animate-[shadowPortalOpen_0.92s_ease-out_forwards]">
          <div className="absolute inset-1.5 rounded-full border-2 border-dashed border-fuchsia-300/80" />
        </div>

        {/* Left Giant Clawed Shadow Hand lunging inward to grab/crush */}
        <div
          className="fx-motion absolute"
          style={{
            bottom: Math.round(enemySize * 0.16),
            left: `calc(50% - ${Math.round(handSize * 0.96)}px)`,
          }}
        >
          <PixelShadowHandSvg
            size={handSize}
            className="overflow-visible animate-[shadowHandLeft_0.84s_cubic-bezier(0.16,1,0.3,1)_forwards]"
          />
        </div>

        {/* Right Giant Clawed Shadow Hand lunging inward to crush */}
        <div
          className="fx-motion absolute"
          style={{
            bottom: Math.round(enemySize * 0.16),
            left: `calc(50% - ${Math.round(handSize * 0.04)}px)`,
          }}
        >
          <PixelShadowHandSvg
            size={handSize}
            mirrored
            className="overflow-visible animate-[shadowHandRight_0.84s_cubic-bezier(0.16,1,0.3,1)_0.08s_forwards]"
            style={{ opacity: 0 }}
          />
        </div>

        {/* Colossal Center Shadow Hand erupting straight up from the portal */}
        <div className="fx-motion absolute bottom-2">
          <PixelShadowHandSvg
            size={Math.round(handSize * 1.15)}
            className="overflow-visible animate-[shadowHandRise_0.86s_cubic-bezier(0.16,1,0.3,1)_0.14s_forwards]"
            style={{ opacity: 0 }}
          />
        </div>

        {/* Spectral Claw Slash Rip Marks across Enemy */}
        {[30, -30, 0].map((rot) => (
          <div
            key={rot}
            className="fx-motion absolute bottom-12 -left-[56px] w-[112px] h-[6px] bg-fuchsia-200 border border-[#0d0a18] animate-[slashCross_0.48s_ease-out_0.22s_forwards]"
            style={{ opacity: 0, ['--rot' as string]: `${rot}deg` }}
          />
        ))}

        {/* Expanding Dark Void Shockwave & Amethyst Wisps */}
        <div className="fx-motion absolute bottom-6 w-32 h-32 border-4 border-purple-400 animate-[pixelRingPop_0.65s_ease-out_0.16s_forwards]" style={{ opacity: 0 }} />
        {ULTIMATE_SPARKS.map((s, i) => (
          <div
            key={i}
            className="fx-motion absolute bottom-12 border border-[#0d0a18] animate-[sparkFly_0.68s_ease-out_0.12s_forwards]"
            style={{
              opacity: 0,
              width: s.size + 1,
              height: s.size + 1,
              backgroundColor: i % 2 === 0 ? '#a855f7' : '#f5d0fe',
              ['--sx' as string]: `${Math.round(s.x * 1.25)}px`,
              ['--sy' as string]: `${Math.round(s.y * 1.25)}px`,
            }}
          />
        ))}
      </div>
    );
  }

  // --- 3. SOLAR KNIGHT: PIXEL-ART SWIRLING FIRE HURRICANE (3-FRAME SPRITE COLUMN) ---
  if (magicType === 'fire') {
    const hurricaneHeight = Math.round(
      Math.max(250, Math.min(stageHeight + 42, Math.max(enemySize * 2.45, 320)))
    );
    const hurricaneWidth = Math.round(
      ((hurricaneHeight * FIRE_HURRICANE_W) / FIRE_HURRICANE_H) * 1.18
    );

    return (
      <div
        key="knight-ult-fire-hurricane"
        className="absolute left-1/2 -translate-x-1/2 bottom-0 pointer-events-none z-25 flex flex-col items-center"
        aria-hidden="true"
      >
        {/* Crisp 3-Frame Animated Pixel-Art Swirling Flame Column */}
        <div
          className="fx-motion absolute -bottom-3 animate-[fireHurricaneRise_0.94s_ease-out_forwards]"
          style={{ transformOrigin: '50% 100%' }}
        >
          <svg
            width={hurricaneWidth}
            height={hurricaneHeight}
            viewBox={`0 0 ${FIRE_HURRICANE_W} ${FIRE_HURRICANE_H}`}
            shapeRendering="crispEdges"
            className="overflow-visible drop-shadow-[0_0_20px_rgba(249,115,22,0.85)] animate-[fireHurricaneVibrate_0.16s_steps(2)_infinite]"
          >
            <g className="animate-[fireFrame0_0.27s_steps(1)_infinite]">
              <PixelLayer rects={FIRE_HURRICANE_FRAMES[0]} />
            </g>
            <g className="animate-[fireFrame1_0.27s_steps(1)_infinite]" style={{ opacity: 0 }}>
              <PixelLayer rects={FIRE_HURRICANE_FRAMES[1]} />
            </g>
            <g className="animate-[fireFrame2_0.27s_steps(1)_infinite]" style={{ opacity: 0 }}>
              <PixelLayer rects={FIRE_HURRICANE_FRAMES[2]} />
            </g>
          </svg>
        </div>

        {/* Scorching Ground Vortex Ring & Heat Shockwave */}
        <div className="fx-motion absolute bottom-0 w-44 sm:w-56 h-10 rounded-full bg-gradient-to-r from-red-950/75 via-orange-500/80 to-red-950/75 border-4 border-amber-300 shadow-[0_0_28px_rgba(249,115,22,0.9)] animate-[shadowPortalOpen_0.92s_ease-out_forwards]" />
        <div className="fx-motion absolute bottom-4 w-36 h-36 border-4 border-orange-400 animate-[pixelRingPop_0.65s_ease-out_forwards]" />

        {/* Spiraling Upward Fire Embers */}
        {HURRICANE_EMBERS.map((e, i) => (
          <div
            key={i}
            className="fx-motion absolute bottom-4 border border-[#0d0a18] animate-[emberSpiralUp_0.78s_ease-out_forwards]"
            style={{
              opacity: 0,
              width: e.size,
              height: e.size,
              backgroundColor: e.color,
              animationDelay: e.delay,
              ['--ex0' as string]: e.ex0,
              ['--ex1' as string]: e.ex1,
              ['--ex2' as string]: e.ex2,
              ['--ex3' as string]: e.ex3,
            }}
          />
        ))}
      </div>
    );
  }

  // --- 4. FROST VALKYRIE: ADVANCING WAVE OF SHARP ICE SPIKES MOVING TOWARD THE ENEMY ---
  const spikeScale = Math.max(0.72, Math.min(1.12, enemySize / 120));
  const waveSpan = Math.round(Math.max(120, travelDistance));

  return (
    <div
      key="knight-ult-ice-spikes"
      className="absolute left-1/2 -translate-x-1/2 bottom-0 pointer-events-none z-25 flex flex-col items-center"
      aria-hidden="true"
    >
      {/* Advancing Frozen Ground Trail racing from Frost Valkyrie (left) right into the Enemy */}
      <div
        className="fx-motion absolute bottom-1 h-4 bg-gradient-to-r from-sky-500/35 via-cyan-300/90 to-white border-y-2 border-[#0d0a18] animate-[frostGroundSurge_0.68s_ease-out_forwards]"
        style={{
          width: waveSpan + 48,
          right: '-24px',
          transformOrigin: '0% 50%',
        }}
      />

      {/* Ground Glacier Impact Fissure beneath the Enemy */}
      <div
        className="fx-motion absolute bottom-0 w-44 sm:w-52 h-9 rounded-full bg-sky-950/85 border-4 border-sky-300 shadow-[0_0_24px_rgba(56,189,248,0.85)] animate-[shadowPortalOpen_0.82s_ease-out_0.22s_forwards]"
        style={{ opacity: 0 }}
      />

      {/* 7 Staggered Razor-Sharp Ice Spikes Erupting Sequentially FROM Knight TOWARD Enemy */}
      {ICE_WAVE_SPIKES.map((spike) => {
        const w = Math.round(spike.width * spikeScale);
        const h = Math.round(spike.height * spikeScale);
        const offsetX = Math.round(spike.progress * waveSpan);
        return (
          <div
            key={spike.id}
            className="fx-motion absolute bottom-1"
            style={{
              left: '50%',
              marginLeft: `${offsetX - Math.round(w / 2)}px`,
              transform: `rotate(${spike.rotate})`,
              transformOrigin: '50% 100%',
            }}
          >
            <PixelIceSpikeSvg
              width={w}
              height={h}
              className="overflow-visible animate-[iceSpikeErupt_0.74s_cubic-bezier(0.16,1,0.3,1)_forwards]"
              style={{
                transformOrigin: '50% 100%',
                animationDelay: spike.delay,
                opacity: 0,
              }}
            />
          </div>
        );
      })}

      {/* Shattering Crystalline Shockwaves & Frost Shards on Enemy Impact */}
      <div
        className="fx-motion absolute bottom-6 w-32 h-32 border-4 border-cyan-300 animate-[pixelRingPop_0.62s_ease-out_0.28s_forwards]"
        style={{ opacity: 0 }}
      />
      <div
        className="fx-motion absolute bottom-8 w-24 h-24 border-2 border-sky-100 animate-[pixelRingPop_0.5s_ease-out_0.34s_forwards]"
        style={{ opacity: 0 }}
      />
      {ULTIMATE_SPARKS.map((s, i) => (
        <div
          key={i}
          className="fx-motion absolute bottom-12 border border-[#0d0a18] animate-[sparkFly_0.66s_ease-out_0.28s_forwards]"
          style={{
            opacity: 0,
            width: s.size + 1,
            height: s.size + 1,
            backgroundColor: i % 2 === 0 ? knightSkill.primaryHex : knightSkill.coreHex,
            ['--sx' as string]: `${Math.round(s.x * 1.3)}px`,
            ['--sy' as string]: `${Math.round(s.y * 1.25 - 16)}px`,
          }}
        />
      ))}
    </div>
  );
};
