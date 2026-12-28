import React, { useId } from 'react';
import { Enemy, EnemyAnimState } from '../../types/game';
import { getEnemySpell } from '../../data/enemySpells';
import { getEnemyBaseSize } from '../../data/enemyScale';
import { PixelLayer } from './sprites/pixelUtils';
import { COMMON_ENEMY_LAYERS, CommonSpriteKey } from './sprites/commonEnemySprites';
import { BOSS_ENEMY_LAYERS, BossSpriteKey } from './sprites/bossEnemySprites';

interface PixelEnemyProps {
  enemy: Enemy;
  state: EnemyAnimState;
  size?: number;
  className?: string;
}

const BURN_FLAMES = [
  { x: 0.22, h: 0.34, delay: '0s', outer: '#dc2626', mid: '#f97316', core: '#fef08a' },
  { x: 0.48, h: 0.44, delay: '0.08s', outer: '#b91c1c', mid: '#fb923c', core: '#ffffff' },
  { x: 0.72, h: 0.32, delay: '0.16s', outer: '#dc2626', mid: '#f97316', core: '#fef08a' },
  { x: 0.36, h: 0.28, delay: '0.22s', outer: '#ea580c', mid: '#fbbf24', core: '#fef08a' },
] as const;

const FROST_SHARDS = [
  { x: 0.16, y: 0.24, fx: '-14px', fy: '-16px', fx2: '-22px', fy2: '-24px', delay: '0s' },
  { x: 0.82, y: 0.22, fx: '16px', fy: '-14px', fx2: '24px', fy2: '-22px', delay: '0.06s' },
  { x: 0.14, y: 0.68, fx: '-16px', fy: '10px', fx2: '-24px', fy2: '18px', delay: '0.12s' },
  { x: 0.84, y: 0.66, fx: '15px', fy: '12px', fx2: '24px', fy2: '20px', delay: '0.16s' },
  { x: 0.5, y: 0.12, fx: '4px', fy: '-18px', fx2: '8px', fy2: '-28px', delay: '0.1s' },
] as const;

function isBossSprite(spriteType: Enemy['spriteType']): spriteType is BossSpriteKey {
  return spriteType in BOSS_ENEMY_LAYERS;
}

export const PixelEnemy: React.FC<PixelEnemyProps> = ({
  enemy,
  state,
  size,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const abyssGlowId = `enemyAbyssGlow-${uid}`;
  const burnFilterId = `enemyBurnTint-${uid}`;
  const frostFilterId = `enemyFrostTint-${uid}`;
  const shockFilterId = `enemyShockTint-${uid}`;
  const shadowFilterId = `enemyShadowTint-${uid}`;

  const isBoss = enemy.type === 'boss';
  const { spriteType } = enemy;
  const effectiveSize = size || getEnemyBaseSize(spriteType);
  const useBossGrid = isBossSprite(spriteType);

  const layers = isBossSprite(spriteType)
    ? BOSS_ENEMY_LAYERS[spriteType]
    : COMMON_ENEMY_LAYERS[spriteType as CommonSpriteKey];

  const vb = layers.gridSize ?? (useBossGrid ? 64 : 48);
  const useLargeGrid = vb >= 64;

  const enemySpell = getEnemySpell(spriteType);
  const isIdle = state === 'idle';
  const isAttacking = state === 'attack' || state === 'ultimate';
  const idleStyle = layers.idleStyle ?? (isBoss ? 'colossal' : 'breathe');

  let animClass = '';
  if (isIdle) {
    // Grounded units keep their feet planted on the ground while upper body/cape/weapons animate;
    // hover units float smoothly in midair.
    if (idleStyle === 'hover') {
      animClass = isBoss
        ? 'animate-[enemyHoverIdle_2.8s_ease-in-out_infinite]'
        : 'animate-[enemyHoverIdle_2.2s_ease-in-out_infinite]';
    }
  } else if (state === 'attack') {
    animClass = enemySpell
      ? 'animate-[enemyCast_0.45s_cubic-bezier(0.16,1,0.3,1)]'
      : 'animate-[enemyLunge_0.4s_cubic-bezier(0.16,1,0.3,1)]';
  } else if (state === 'block') {
    animClass = 'animate-[enemyBlock_0.45s_cubic-bezier(0.16,1,0.3,1)]';
  } else if (state === 'ultimate') {
    animClass = 'animate-[enemyUltimate_0.9s_cubic-bezier(0.16,1,0.3,1)]';
  } else if (state === 'hurt') {
    animClass = 'animate-[enemyHurt_0.35s_ease-in-out]';
  } else if (state === 'defeated') {
    animClass = 'animate-[enemyDissolve_0.9s_ease-out_forwards]';
  } else if (state === 'burned') {
    animClass = 'animate-[enemyBurnDeath_0.95s_ease-out_forwards]';
  } else if (state === 'frozen') {
    animClass = 'animate-[enemyFreezeDeath_0.95s_ease-out_forwards]';
  } else if (state === 'shocked') {
    animClass = 'animate-[enemyShockDeath_0.95s_ease-out_forwards]';
  } else if (state === 'shadowed') {
    animClass = 'animate-[enemyShadowDeath_0.95s_ease-out_forwards]';
  }

  const shadowCy = useLargeGrid ? 59.5 : 44.5;
  const shadowCx = useLargeGrid ? 32 : 24;

  const backIdleClass = isIdle
    ? layers.backIdleAnim === 'wing'
      ? isBoss
        ? 'animate-[enemyWingFlap_1.9s_ease-in-out_infinite]'
        : 'animate-[enemyWingFlap_1.45s_ease-in-out_infinite]'
      : layers.backIdleAnim === 'cape'
      ? 'animate-[enemyCapeSway_2.7s_ease-in-out_infinite]'
      : layers.backIdleAnim === 'tail'
      ? 'animate-[enemyTailSway_2s_ease-in-out_infinite]'
      : layers.backIdleAnim === 'halo'
      ? 'animate-[enemyHaloFloat_2.6s_ease-in-out_infinite]'
      : layers.backIdleAnim === 'aura'
      ? 'animate-[enemyHaloFloat_2.4s_ease-in-out_infinite]'
      : undefined
    : undefined;

  const upperIdleClass = isIdle
    ? idleStyle === 'colossal'
      ? 'animate-[enemyUpperColossal_2.8s_ease-in-out_infinite]'
      : idleStyle === 'stalk'
      ? 'animate-[enemyUpperStalk_2.3s_ease-in-out_infinite]'
      : 'animate-[enemyUpperBreathe_2.2s_ease-in-out_infinite]'
    : undefined;

  const slimeIdleClass =
    isIdle && idleStyle === 'slime'
      ? 'animate-[enemySlimeSquish_2.1s_ease-in-out_infinite]'
      : undefined;

  const weaponAnimClass = isAttacking
    ? layers.weaponMotion === 'staff'
      ? 'animate-[enemyStaffCast_0.46s_cubic-bezier(0.16,1,0.3,1)_forwards]'
      : layers.weaponMotion === 'slash'
      ? 'animate-[enemyWeaponSlash_0.44s_cubic-bezier(0.16,1,0.3,1)_forwards]'
      : undefined
    : isIdle
    ? layers.weaponMotion === 'staff'
      ? 'animate-[enemyStaffIdle_2.5s_ease-in-out_infinite]'
      : 'animate-[enemyWeaponIdle_2.3s_ease-in-out_infinite]'
    : undefined;

  const backEl = layers.backLayer ? (
    <g
      className={backIdleClass}
      style={
        layers.backPivot
          ? { transformOrigin: `${layers.backPivot[0]}px ${layers.backPivot[1]}px` }
          : undefined
      }
    >
      <PixelLayer rects={layers.backLayer} />
    </g>
  ) : null;

  const upperEl = layers.upperBody ? (
    <g
      className={upperIdleClass}
      style={
        layers.upperPivot
          ? { transformOrigin: `${layers.upperPivot[0]}px ${layers.upperPivot[1]}px` }
          : undefined
      }
    >
      <PixelLayer rects={layers.upperBody} />
    </g>
  ) : null;

  const glowEl = layers.glowLayer ? (
    <g
      className={
        isIdle
          ? 'animate-[enemyAuraPulse_2.1s_ease-in-out_infinite]'
          : undefined
      }
    >
      <PixelLayer rects={layers.glowLayer} />
    </g>
  ) : null;

  const weaponEl = layers.weapon ? (
    <g
      className={weaponAnimClass}
      style={
        layers.weaponPivot
          ? { transformOrigin: `${layers.weaponPivot[0]}px ${layers.weaponPivot[1]}px` }
          : undefined
      }
    >
      <PixelLayer rects={layers.weapon} />
      {isAttacking && enemySpell && layers.spellTip && (
        <g transform={`translate(${layers.spellTip[0]}, ${layers.spellTip[1]})`}>
          <circle
            cx="0"
            cy="0"
            r={useLargeGrid ? 6.5 : 4.8}
            fill={enemySpell.primary}
            opacity="0.7"
          />
          <circle
            cx="0"
            cy="0"
            r={useLargeGrid ? 4 : 3}
            fill={enemySpell.secondary}
          />
          <rect x="-1.5" y="-1.5" width="3" height="3" fill={enemySpell.core} />
        </g>
      )}
    </g>
  ) : null;

  const offhandEl = layers.offhandWeapon ? (
    <g
      className={
        isAttacking
          ? 'animate-[enemyOffhandSlash_0.42s_cubic-bezier(0.16,1,0.3,1)_forwards]'
          : isIdle
          ? 'animate-[enemyOffhandIdle_2.4s_ease-in-out_infinite]'
          : undefined
      }
      style={
        layers.offhandPivot
          ? { transformOrigin: `${layers.offhandPivot[0]}px ${layers.offhandPivot[1]}px` }
          : undefined
      }
    >
      <PixelLayer rects={layers.offhandWeapon} />
    </g>
  ) : null;

  return (
    <div
      className={`relative inline-block select-none pointer-events-none ${animClass} ${className}`}
      style={{ width: effectiveSize, height: effectiveSize }}
      aria-label={`${enemy.name} (${state})`}
    >
      <svg
        viewBox={`0 0 ${vb} ${vb}`}
        width="100%"
        height="100%"
        className="w-full h-full overflow-visible drop-shadow-[0_6px_12px_rgba(0,0,0,0.75)]"
        style={{ shapeRendering: 'crispEdges' }}
      >
        <defs>
          <radialGradient id={abyssGlowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#9333ea" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
          <filter id={burnFilterId}>
            <feColorMatrix
              type="matrix"
              values="0.55 0.35 0.1 0 0.08  0.14 0.12 0.04 0 0  0.03 0.03 0.03 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id={frostFilterId}>
            <feColorMatrix
              type="matrix"
              values="0.35 0.35 0.25 0 0.12  0.4 0.55 0.45 0 0.32  0.55 0.75 0.95 0 0.45  0 0 0 1 0"
            />
          </filter>
          <filter id={shockFilterId}>
            <feColorMatrix
              type="matrix"
              values="0.9 0.45 0.1 0 0.18  0.7 0.75 0.15 0 0.16  0.2 0.25 0.55 0 0.05  0 0 0 1 0"
            />
          </filter>
          <filter id={shadowFilterId}>
            <feColorMatrix
              type="matrix"
              values="0.45 0.15 0.35 0 0.08  0.1 0.1 0.25 0 0  0.55 0.2 0.85 0 0.18  0 0 0 1 0"
            />
          </filter>
        </defs>

        {/* Ground Shadow */}
        <ellipse
          cx={shadowCx}
          cy={shadowCy}
          rx={useLargeGrid ? 22 : 14}
          ry={useLargeGrid ? 3.8 : 2.8}
          fill={
            state === 'frozen'
              ? '#0284c7'
              : state === 'burned'
              ? '#7c2d12'
              : state === 'shocked'
              ? '#eab308'
              : state === 'shadowed'
              ? '#581c87'
              : '#000000'
          }
          opacity="0.55"
          className={
            isIdle && (idleStyle === 'hover' || idleStyle === 'slime')
              ? 'animate-[enemyShadowIdle_2.2s_ease-in-out_infinite]'
              : undefined
          }
          style={{ transformOrigin: `${shadowCx}px ${shadowCy}px` }}
        />

        {/* Abyssal Ultimate Aura */}
        {state === 'ultimate' && (
          <g>
            <circle cx={shadowCx} cy={shadowCx} r={useLargeGrid ? 30 : 22} fill={`url(#${abyssGlowId})`} />
            <circle
              cx={shadowCx}
              cy={shadowCx}
              r={useLargeGrid ? 26 : 19}
              fill="none"
              stroke="#f43f5e"
              strokeWidth="1.5"
              strokeDasharray="4,3"
            />
            <rect x={shadowCx - 1} y={0} width="2" height="7" fill="#f43f5e" />
            <rect x={1} y={shadowCx - 5} width="5" height="2" fill="#a855f7" />
            <rect x={vb - 6} y={shadowCx - 5} width="5" height="2" fill="#a855f7" />
            <path
              d={`M${shadowCx},2 C${shadowCx - 22},12 ${shadowCx - 30},34 ${shadowCx - 16},${vb - 4}`}
              fill="none"
              stroke="#f43f5e"
              strokeWidth="5"
              strokeLinecap="square"
              className="animate-[slashArc_0.7s_ease-out_forwards]"
            />
          </g>
        )}

        {/* Multi-Part Realistic Pixel Art Sprite + Idle & Combat Layers */}
        <g
          filter={
            state === 'burned'
              ? `url(#${burnFilterId})`
              : state === 'frozen'
              ? `url(#${frostFilterId})`
              : state === 'shocked'
              ? `url(#${shockFilterId})`
              : state === 'shadowed'
              ? `url(#${shadowFilterId})`
              : undefined
          }
        >
          {backEl}
          {offhandEl}
          {layers.weaponBehindBody && weaponEl}
          <g
            className={slimeIdleClass}
            style={{ transformOrigin: `${shadowCx}px ${shadowCy - 2}px` }}
          >
            <PixelLayer rects={layers.body} />
          </g>
          {upperEl}
          {!layers.weaponBehindBody && weaponEl}
          {glowEl}
        </g>

        {/* Melee Weapon Crescent Slash Trail (Swords / Daggers / Clubs / Runeblade / Hammer) */}
        {isAttacking && layers.weaponMotion === 'slash' && (
          <g>
            <path
              d={`M${Math.round(vb * 0.34)},${Math.round(vb * 0.1)} C${Math.round(vb * 0.04)},${Math.round(vb * 0.24)} ${Math.round(vb * 0.02)},${Math.round(vb * 0.56)} ${Math.round(vb * 0.24)},${Math.round(vb * 0.8)}`}
              fill="none"
              stroke={enemySpell ? enemySpell.secondary : '#f8fafc'}
              strokeWidth={useBossGrid ? 4 : 3}
              strokeLinecap="square"
              className="animate-[slashArc_0.42s_ease-out_forwards]"
            />
            <path
              d={`M${Math.round(vb * 0.38)},${Math.round(vb * 0.14)} C${Math.round(vb * 0.1)},${Math.round(vb * 0.28)} ${Math.round(vb * 0.08)},${Math.round(vb * 0.54)} ${Math.round(vb * 0.26)},${Math.round(vb * 0.74)}`}
              fill="none"
              stroke={enemySpell ? enemySpell.core : '#fbbf24'}
              strokeWidth={useBossGrid ? 2 : 1.5}
              strokeLinecap="square"
              className="animate-[slashArc_0.42s_ease-out_forwards]"
            />
          </g>
        )}

        {/* Unarmed Beast Claw / Bite Slash Trails (Wolf, Harpy, Mimic) */}
        {isAttacking && layers.weaponMotion === 'claw' && (
          <g
            className="animate-[clawSlashSwipe_0.4s_ease-out_forwards]"
            style={{ transformOrigin: `${Math.round(vb * 0.18)}px ${Math.round(vb * 0.45)}px` }}
          >
            {[0, 5, 10].map((dy) => (
              <line
                key={dy}
                x1={Math.round(vb * 0.28)}
                y1={Math.round(vb * 0.3) + dy}
                x2={Math.round(vb * 0.02)}
                y2={Math.round(vb * 0.5) + dy}
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="square"
              />
            ))}
            {[0, 5, 10].map((dy) => (
              <line
                key={`glow-${dy}`}
                x1={Math.round(vb * 0.26)}
                y1={Math.round(vb * 0.3) + dy}
                x2={Math.round(vb * 0.04)}
                y2={Math.round(vb * 0.48) + dy}
                stroke="#f43f5e"
                strokeWidth="1"
                strokeLinecap="square"
              />
            ))}
          </g>
        )}

        {/* Magic Caster Runic Charge Sigil when casting a spell */}
        {state === 'attack' && enemySpell && (
          <g
            transform={`translate(${
              layers.spellTip ? layers.spellTip[0] : useLargeGrid ? 11 : 8
            }, ${layers.spellTip ? layers.spellTip[1] : useLargeGrid ? 30 : 22})`}
          >
            <g className="animate-[spellChargePop_0.44s_ease-out_forwards]">
              <circle
                cx="0"
                cy="0"
                r={useLargeGrid ? 9 : 7}
                fill="none"
                stroke={enemySpell.secondary}
                strokeWidth="1.4"
                strokeDasharray="3,2"
              />
              <polygon
                points="0,-6 5,0 0,6 -5,0"
                fill={enemySpell.primary}
                stroke="#0d0a18"
                strokeWidth="1"
              />
              <rect x="-2" y="-2" width="4" height="4" fill={enemySpell.core} />
            </g>
          </g>
        )}

        {/* Burned Death Overlay: Engulfing Pixel Flames & Rising Ash Embers */}
        {state === 'burned' && (
          <g>
            {BURN_FLAMES.map((f, idx) => {
              const fx = Math.round(vb * f.x);
              const fy = Math.round(vb * 0.78);
              const fh = Math.round(vb * f.h);
              return (
                <g
                  key={idx}
                  className="animate-[flameFlicker_0.45s_ease-in-out_infinite]"
                  style={{ animationDelay: f.delay, transformOrigin: `${fx}px ${fy}px` }}
                >
                  <polygon
                    points={`${fx - 5},${fy} ${fx - 3},${fy - fh * 0.6} ${fx},${fy - fh} ${fx + 4},${fy - fh * 0.55} ${fx + 5},${fy}`}
                    fill={f.outer}
                  />
                  <polygon
                    points={`${fx - 3},${fy} ${fx - 1},${fy - fh * 0.45} ${fx},${fy - fh * 0.78} ${fx + 2},${fy - fh * 0.4} ${fx + 3},${fy}`}
                    fill={f.mid}
                  />
                  <rect x={fx - 1} y={fy - fh * 0.45} width="2" height={Math.max(3, fh * 0.4)} fill={f.core} />
                </g>
              );
            })}
            {/* Scorched Glowing Ember Sparks */}
            <rect x={Math.round(vb * 0.28)} y={Math.round(vb * 0.25)} width="2" height="2" fill="#fef08a" />
            <rect x={Math.round(vb * 0.64)} y={Math.round(vb * 0.34)} width="2" height="2" fill="#fb923c" />
            <rect x={Math.round(vb * 0.45)} y={Math.round(vb * 0.16)} width="2" height="2" fill="#ffffff" />
          </g>
        )}

        {/* Frozen Death Overlay: Jagged Crystalline Ice Block Encasement & Frost Shards */}
        {state === 'frozen' && (
          <g
            className="animate-[iceCrystalPop_0.9s_ease-out_forwards]"
            style={{ transformOrigin: `${shadowCx}px ${vb * 0.55}px` }}
          >
            {/* Outer Ice Prison Facet */}
            <polygon
              points={`${vb * 0.18},${vb * 0.9} ${vb * 0.14},${vb * 0.36} ${vb * 0.3},${vb * 0.12} ${vb * 0.68},${vb * 0.1} ${vb * 0.86},${vb * 0.34} ${vb * 0.82},${vb * 0.9}`}
              fill="rgba(56,189,248,0.42)"
              stroke="#0d0a18"
              strokeWidth="1.4"
            />
            {/* Inner Ice Edge Rim */}
            <polygon
              points={`${vb * 0.22},${vb * 0.86} ${vb * 0.18},${vb * 0.38} ${vb * 0.32},${vb * 0.16} ${vb * 0.66},${vb * 0.14} ${vb * 0.82},${vb * 0.36} ${vb * 0.78},${vb * 0.86}`}
              fill="none"
              stroke="#e0f2fe"
              strokeWidth="1.2"
            />
            {/* Diagonal Specular Ice Reflection Streaks */}
            <polygon
              points={`${vb * 0.25},${vb * 0.26} ${vb * 0.35},${vb * 0.2} ${vb * 0.28},${vb * 0.68} ${vb * 0.22},${vb * 0.62}`}
              fill="rgba(255,255,255,0.5)"
            />
            <polygon
              points={`${vb * 0.56},${vb * 0.2} ${vb * 0.64},${vb * 0.18} ${vb * 0.44},${vb * 0.78} ${vb * 0.38},${vb * 0.74}`}
              fill="rgba(224,242,254,0.35)"
            />
            {/* Jagged Frost Spikes at Base */}
            <polygon
              points={`${vb * 0.12},${vb * 0.92} ${vb * 0.2},${vb * 0.72} ${vb * 0.28},${vb * 0.92}`}
              fill="#7dd3fc"
              stroke="#0d0a18"
              strokeWidth="1"
            />
            <polygon
              points={`${vb * 0.72},${vb * 0.92} ${vb * 0.8},${vb * 0.7} ${vb * 0.88},${vb * 0.92}`}
              fill="#bae6fd"
              stroke="#0d0a18"
              strokeWidth="1"
            />
          </g>
        )}

        {/* Electrocuted Death Overlay: Jagged Sky Lightning Bolts & Electric Arcs */}
        {state === 'shocked' && (
          <g
            className="animate-[lightningBoltFlash_0.35s_steps(3)_infinite]"
            style={{ transformOrigin: `${shadowCx}px ${vb * 0.5}px` }}
          >
            <polyline
              points={`${vb * 0.54},${-vb * 0.1} ${vb * 0.42},${vb * 0.24} ${vb * 0.56},${vb * 0.34} ${vb * 0.36},${vb * 0.68} ${vb * 0.5},${vb * 0.92}`}
              fill="none"
              stroke="#0d0a18"
              strokeWidth="5"
              strokeLinecap="square"
            />
            <polyline
              points={`${vb * 0.54},${-vb * 0.1} ${vb * 0.42},${vb * 0.24} ${vb * 0.56},${vb * 0.34} ${vb * 0.36},${vb * 0.68} ${vb * 0.5},${vb * 0.92}`}
              fill="none"
              stroke="#facc15"
              strokeWidth="3"
              strokeLinecap="square"
            />
            <polyline
              points={`${vb * 0.54},${-vb * 0.1} ${vb * 0.42},${vb * 0.24} ${vb * 0.56},${vb * 0.34} ${vb * 0.36},${vb * 0.68} ${vb * 0.5},${vb * 0.92}`}
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.2"
              strokeLinecap="square"
            />
            <polyline
              points={`${vb * 0.24},${vb * 0.28} ${vb * 0.34},${vb * 0.42} ${vb * 0.22},${vb * 0.58}`}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2"
              strokeLinecap="square"
            />
            <polyline
              points={`${vb * 0.78},${vb * 0.26} ${vb * 0.66},${vb * 0.46} ${vb * 0.78},${vb * 0.62}`}
              fill="none"
              stroke="#fef08a"
              strokeWidth="2"
              strokeLinecap="square"
            />
          </g>
        )}

        {/* Shadowed Death Overlay: Clutching Shadow Hands dragging the enemy into the Eclipse Rift */}
        {state === 'shadowed' && (
          <g
            className="animate-[voidSlashPop_0.9s_ease-out_forwards]"
            style={{ transformOrigin: `${shadowCx}px ${vb * 0.55}px` }}
          >
            {/* Dark Eclipse Rift beneath enemy */}
            <ellipse
              cx={shadowCx}
              cy={vb * 0.88}
              rx={vb * 0.36}
              ry={vb * 0.09}
              fill="rgba(30,16,56,0.9)"
              stroke="#c084fc"
              strokeWidth="1.4"
            />
            {/* Left Clutching Pixel Shadow Hand */}
            <g transform={`translate(${vb * 0.08}, ${vb * 0.28}) scale(${useLargeGrid ? 1.15 : 0.9})`}>
              <path
                d="M2 24 V14 H6 V8 H9 V13 H12 V6 H15 V12 H18 V8 H21 V16 H17 V24 Z"
                fill="#1e1038"
                stroke="#0d0a18"
                strokeWidth="1.4"
              />
              <rect x="7" y="13" width="9" height="6" fill="#4c1d95" />
              <rect x="6" y="8" width="2" height="2" fill="#f5d0fe" />
              <rect x="12" y="6" width="2" height="2" fill="#ffffff" />
              <rect x="18" y="8" width="2" height="2" fill="#e879f9" />
            </g>
            {/* Right Clutching Pixel Shadow Hand */}
            <g transform={`translate(${vb * 0.92}, ${vb * 0.28}) scale(${useLargeGrid ? -1.15 : -0.9}, ${useLargeGrid ? 1.15 : 0.9})`}>
              <path
                d="M2 24 V14 H6 V8 H9 V13 H12 V6 H15 V12 H18 V8 H21 V16 H17 V24 Z"
                fill="#1e1038"
                stroke="#0d0a18"
                strokeWidth="1.4"
              />
              <rect x="7" y="13" width="9" height="6" fill="#4c1d95" />
              <rect x="6" y="8" width="2" height="2" fill="#f5d0fe" />
              <rect x="12" y="6" width="2" height="2" fill="#ffffff" />
              <rect x="18" y="8" width="2" height="2" fill="#e879f9" />
            </g>
            <rect x={vb * 0.22} y={vb * 0.22} width="2.5" height="2.5" fill="#e879f9" />
            <rect x={vb * 0.74} y={vb * 0.24} width="2.5" height="2.5" fill="#f5d0fe" />
            <rect x={vb * 0.48} y={vb * 0.14} width="2.5" height="2.5" fill="#c084fc" />
          </g>
        )}

        {/* Enemy / Boss Active Block Shield & Deflection Ward */}
        {state === 'block' && (
          <g transform={`translate(${useLargeGrid ? 9 : 7}, ${useLargeGrid ? 34 : 26}) scale(${useLargeGrid ? 1.45 : 1.25})`}>
            <g className="animate-[shieldWardPop_0.45s_ease-out_forwards]">
              <path
                d="M2,-14 C-7,-7 -7,7 2,14"
                fill="none"
                stroke={isBoss ? '#f43f5e' : '#38bdf8'}
                strokeWidth="2.5"
                strokeLinecap="square"
              />
              <path
                d="M-1,-11 C-9,-5 -9,5 -1,11"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.2"
                strokeLinecap="square"
              />
              {/* Pixel Tower Shield */}
              <polygon
                points="-1,-9 7,-9 7,3 3,10 -1,3"
                fill={isBoss ? '#4c0519' : '#1e293b'}
                stroke={isBoss ? '#fb7185' : '#7dd3fc'}
                strokeWidth="1.5"
              />
              <polygon
                points="3,-5 5,-1 3,4 1,-1"
                fill={isBoss ? '#facc15' : '#38bdf8'}
              />
              <rect x="-7" y="-8" width="2" height="2" fill="#fef08a" />
              <rect x="-9" y="0" width="2" height="2" fill="#ffffff" />
              <rect x="-6" y="7" width="2" height="2" fill="#38bdf8" />
            </g>
          </g>
        )}
      </svg>

      {/* Detached Frost Shard Sparkles around Frozen Enemy */}
      {state === 'frozen' && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          {FROST_SHARDS.map((s, i) => (
            <div
              key={i}
              className="fx-motion absolute w-2 h-2 bg-sky-200 border border-[#0d0a18] animate-[frostShardFloat_0.85s_ease-out_forwards]"
              style={{
                left: `${s.x * 100}%`,
                top: `${s.y * 100}%`,
                animationDelay: s.delay,
                ['--fx' as string]: s.fx,
                ['--fy' as string]: s.fy,
                ['--fx2' as string]: s.fx2,
                ['--fy2' as string]: s.fy2,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};
