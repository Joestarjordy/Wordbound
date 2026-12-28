import React, { useId } from 'react';
import { CharacterGender, KnightAnimState } from '../../types/game';
import { KNIGHT_SKILLS } from '../../data/knightSkills';
import { PixelLayer } from './sprites/pixelUtils';
import { KNIGHT_SPRITES } from './sprites/knightSprites';

interface PixelKnightProps {
  gender: CharacterGender;
  state: KnightAnimState;
  size?: number;
  className?: string;
}

export const PixelKnight: React.FC<PixelKnightProps> = ({
  gender,
  state,
  size = 110,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const slashGradId = `slashGrad-${uid}`;
  const victoryGlowId = `victoryGlow-${uid}`;
  const ultAuraId = `ultAura-${uid}`;

  const sprites = KNIGHT_SPRITES[gender] || KNIGHT_SPRITES.male;
  const skillInfo = KNIGHT_SKILLS[gender] || KNIGHT_SKILLS.male;

  // Elemental identity per hero (Fire, Frost, Lightning, Shadow)
  const elemPrimary = skillInfo.primaryHex;
  const elemCore = skillInfo.coreHex;
  const elemDeep = skillInfo.deepHex;

  const isFireUltimate = state === 'ultimate' && skillInfo.magicType === 'fire';
  const isFrostUltimate = state === 'ultimate' && skillInfo.magicType === 'frost';
  const isStormUltimate = state === 'ultimate' && skillInfo.magicType === 'lightning';
  const isShadowUltimate = state === 'ultimate' && skillInfo.magicType === 'shadow';

  let animClass = '';
  if (state === 'idle') animClass = 'animate-[knightIdle_2.6s_ease-in-out_infinite]';
  if (state === 'walk') animClass = 'animate-[knightWalk_0.6s_ease-in-out_infinite]';
  if (state === 'attack') animClass = 'animate-[knightSlash_0.65s_cubic-bezier(0.2,0.8,0.2,1)]';
  if (state === 'ultimate') {
    animClass = isFireUltimate
      ? 'animate-[knightFireCall_0.95s_cubic-bezier(0.16,1,0.3,1)]'
      : isFrostUltimate
      ? 'animate-[knightFrostSummon_0.95s_cubic-bezier(0.16,1,0.3,1)]'
      : isStormUltimate
      ? 'animate-[knightStormCall_0.95s_cubic-bezier(0.16,1,0.3,1)]'
      : isShadowUltimate
      ? 'animate-[knightShadowSummon_0.95s_cubic-bezier(0.16,1,0.3,1)]'
      : 'animate-[knightUltimate_0.95s_cubic-bezier(0.16,1,0.3,1)]';
  }
  if (state === 'counter') animClass = 'animate-[knightCounter_0.48s_cubic-bezier(0.16,1,0.3,1)]';
  if (state === 'hurt') animClass = 'animate-[knightHurt_0.4s_ease-in-out]';
  if (state === 'victory') animClass = 'animate-[knightVictory_0.9s_ease-in-out_infinite]';
  if (state === 'defeat') animClass = 'opacity-70 grayscale-[40%] translate-y-2';

  const isIdle = state === 'idle';
  const isWalk = state === 'walk';
  const isCounter = state === 'counter';
  const isAction = state === 'attack' || state === 'ultimate' || isCounter;

  const capeAnim = isWalk
    ? 'animate-[capeFlutter_0.5s_ease-in-out_infinite_alternate]'
    : isAction
    ? 'animate-[capeFlutter_0.3s_ease-in-out_infinite_alternate]'
    : isIdle
    ? 'animate-[knightCapeIdle_2.8s_ease-in-out_infinite]'
    : '';

  const torsoAnim = isWalk
    ? 'animate-[torsoWalk_0.6s_ease-in-out_infinite]'
    : isIdle
    ? 'animate-[knightBodyBreathe_2.4s_ease-in-out_infinite]'
    : '';

  const headAnim = isWalk
    ? 'animate-[headBob_0.6s_ease-in-out_infinite]'
    : isIdle
    ? 'animate-[knightHeadIdle_2.4s_ease-in-out_infinite]'
    : '';

  const plumeAnim = isWalk || isAction
    ? 'animate-[plumeFlutter_0.42s_ease-in-out_infinite_alternate]'
    : isIdle
    ? 'animate-[knightPlumeIdle_2.6s_ease-in-out_infinite]'
    : '';

  const shieldAnim = isCounter
    ? 'animate-[knightShieldParry_0.46s_ease-out]'
    : isWalk
    ? 'animate-[shieldWalk_0.6s_ease-in-out_infinite]'
    : isIdle
    ? 'animate-[knightShieldIdle_2.4s_ease-in-out_infinite]'
    : '';

  const swordIdleAnim = isWalk
    ? 'animate-[swordWalk_0.6s_ease-in-out_infinite]'
    : isIdle
    ? 'animate-[knightSwordIdle_2.4s_ease-in-out_infinite]'
    : '';

  return (
    <div
      className={`relative inline-block select-none pointer-events-none ${animClass} ${className}`}
      style={{ width: size, height: size }}
      aria-label={`${gender} Knight (${state})`}
    >
      <svg
        viewBox="0 0 48 48"
        width="100%"
        height="100%"
        className="w-full h-full overflow-visible drop-shadow-[0_6px_12px_rgba(0,0,0,0.75)]"
        style={{ shapeRendering: 'crispEdges' }}
      >
        <defs>
          <linearGradient id={slashGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={state === 'ultimate' ? elemPrimary : '#38bdf8'} stopOpacity="0.95" />
            <stop offset="50%" stopColor={state === 'ultimate' ? elemCore : '#fef08a'} stopOpacity="0.88" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={victoryGlowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="1" />
            <stop offset="70%" stopColor="#f59e0b" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={ultAuraId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={elemCore} stopOpacity="1" />
            <stop offset="65%" stopColor={elemPrimary} stopOpacity="0.5" />
            <stop offset="100%" stopColor={elemDeep} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground Shadow */}
        <ellipse
          cx="22.5"
          cy="44"
          rx={state === 'defeat' ? 14 : 11.5}
          ry={state === 'defeat' ? 2.8 : 2.5}
          fill="#000000"
          opacity={isWalk ? 0.48 : 0.5}
          className={
            isWalk
              ? 'animate-[shadowWalk_0.6s_ease-in-out_infinite]'
              : isIdle
              ? 'animate-[knightShadowIdle_2.4s_ease-in-out_infinite]'
              : ''
          }
          style={{ transformOrigin: '22.5px 44px' }}
        />

        {/* Elemental Ultimate Aura (Fire / Frost / Storm Sky Call / Shadow Summoning Seal) */}
        {state === 'ultimate' && (
          <g>
            <circle cx="24" cy="24" r="23" fill={`url(#${ultAuraId})`} opacity="0.9" />
            <circle
              cx="24"
              cy="24"
              r="19"
              fill="none"
              stroke={elemPrimary}
              strokeWidth="1.4"
              strokeDasharray="3,2"
            />
            {isStormUltimate ? (
              <g className="animate-[lightningBoltFlash_0.3s_steps(3)_infinite]">
                {/* Crackling sky-beacon lightning shooting up from raised blade */}
                <polyline
                  points="32,12 28,4 34,-2 26,-12"
                  fill="none"
                  stroke="#facc15"
                  strokeWidth="2.4"
                  strokeLinecap="square"
                />
                <polyline
                  points="32,12 28,4 34,-2 26,-12"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1"
                  strokeLinecap="square"
                />
                <polyline
                  points="10,20 6,13 12,8"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="1.4"
                  strokeLinecap="square"
                />
                <polyline
                  points="39,22 44,15 39,10"
                  fill="none"
                  stroke="#fef08a"
                  strokeWidth="1.4"
                  strokeLinecap="square"
                />
              </g>
            ) : isShadowUltimate ? (
              <g>
                {/* Glowing Umbral Summoning Circle under feet + rising shadow claws */}
                <ellipse
                  cx="23"
                  cy="43"
                  rx="18"
                  ry="4"
                  fill="rgba(88,28,135,0.7)"
                  stroke="#c084fc"
                  strokeWidth="1.4"
                />
                <ellipse
                  cx="23"
                  cy="43"
                  rx="12"
                  ry="2.2"
                  fill="none"
                  stroke="#f5d0fe"
                  strokeWidth="0.9"
                  strokeDasharray="2,2"
                />
                <path d="M9,42 L7,32 L10,35 L11,29 L13,38 Z" fill="#581c87" stroke="#c084fc" strokeWidth="0.7" />
                <path d="M36,42 L39,31 L36,34 L34,28 L33,38 Z" fill="#581c87" stroke="#e879f9" strokeWidth="0.7" />
              </g>
            ) : isFireUltimate ? (
              <g>
                {/* Swirling Solar Fire Hurricane Vortex around Solar Knight */}
                <ellipse
                  cx="23"
                  cy="41"
                  rx="17"
                  ry="4"
                  fill="rgba(220,38,38,0.55)"
                  stroke="#fb923c"
                  strokeWidth="1.4"
                />
                <path
                  d="M8,32 Q24,25 40,31"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                />
                <path
                  d="M11,20 Q24,14 38,19"
                  fill="none"
                  stroke="#fef08a"
                  strokeWidth="1.6"
                  strokeLinecap="square"
                />
                <rect x="6" y="13" width="3" height="3" fill="#f97316" />
                <rect x="39" y="10" width="2" height="2" fill="#fef08a" />
                <rect x="22" y="2" width="3" height="4" fill="#fb923c" />
              </g>
            ) : isFrostUltimate ? (
              <g>
                {/* Crystalline Ground Frost Seal + Emerging Mini Ice Spikes at Valkyrie's feet */}
                <ellipse
                  cx="24"
                  cy="43"
                  rx="18"
                  ry="4"
                  fill="rgba(2,132,199,0.55)"
                  stroke="#7dd3fc"
                  strokeWidth="1.4"
                />
                <polygon points="34,44 38,31 42,44" fill="#38bdf8" stroke="#0d0a18" strokeWidth="1" />
                <polygon points="36,44 38,34 40,44" fill="#e0f2fe" />
                <polygon points="7,44 10,34 13,44" fill="#7dd3fc" stroke="#0d0a18" strokeWidth="1" />
                <rect x="23" y="3" width="2" height="4" fill="#e0f2fe" />
                <rect x="39" y="14" width="2" height="2" fill="#7dd3fc" />
              </g>
            ) : (
              <>
                <rect x="23" y="1" width="2" height="5" fill={elemCore} />
                <rect x="2" y="18" width="4" height="2" fill={elemPrimary} />
                <rect x="42" y="18" width="4" height="2" fill={elemPrimary} />
                <rect x="7" y="6" width="2" height="2" fill={elemCore} />
                <rect x="39" y="6" width="2" height="2" fill={elemCore} />
              </>
            )}
          </g>
        )}

        {/* Flowing Cape */}
        {state !== 'defeat' && (
          <g className={capeAnim} style={{ transformOrigin: '18px 18px' }}>
            <PixelLayer rects={sprites.cape} />
          </g>
        )}

        {/* Articulated Armored Legs & Sabatons */}
        {isWalk ? (
          <g>
            <g
              className="animate-[legLeftWalk_0.6s_ease-in-out_infinite]"
              style={{ transformOrigin: '18px 31px' }}
            >
              <PixelLayer rects={sprites.legLeft} />
            </g>
            <g
              className="animate-[legRightWalk_0.6s_ease-in-out_infinite]"
              style={{ transformOrigin: '25px 31px' }}
            >
              <PixelLayer rects={sprites.legRight} />
            </g>
          </g>
        ) : state === 'defeat' ? (
          <g transform="translate(0, 4) scale(1, 0.85)" style={{ transformOrigin: '22px 43px' }}>
            <PixelLayer rects={sprites.legLeft} />
            <PixelLayer rects={sprites.legRight} />
          </g>
        ) : (
          <g>
            <PixelLayer rects={sprites.legLeft} />
            <PixelLayer rects={sprites.legRight} />
          </g>
        )}

        {/* Breathing Heroic Breastplate & Pauldrons */}
        <g
          transform={state === 'defeat' ? 'translate(1, 5) rotate(8 22 25)' : undefined}
          className={torsoAnim}
          style={{ transformOrigin: '22px 30px' }}
        >
          <PixelLayer rects={sprites.torso} />
        </g>

        {/* Animated Plume / Flowing Valkyrie Hair (behind helm) */}
        <g
          transform={state === 'defeat' ? 'translate(2, 6) rotate(12 22 14)' : undefined}
          className={plumeAnim}
          style={{ transformOrigin: '19px 10px' }}
        >
          <PixelLayer rects={sprites.plume} />
        </g>

        {/* Sculpted Heroic Helm / Head */}
        <g
          transform={
            state === 'defeat'
              ? 'translate(2, 6) rotate(14 22 14)'
              : state === 'hurt'
              ? 'translate(-1, 0) rotate(-6 22 14)'
              : undefined
          }
          className={headAnim}
          style={{ transformOrigin: '22px 17px' }}
        >
          <PixelLayer rects={sprites.head} />
        </g>

        {/* Sword & Combat Slash FX (right hand, drawn before front-left shield or layered cleanly) */}
        {state === 'ultimate' ? (
          isFireUltimate ? (
            <g>
              {/* Solar Knight whirls & raises blazing Pyreblade to summon the Fire Hurricane */}
              <g
                className="animate-[swordFireWhirl_0.92s_ease-out_forwards]"
                style={{ transformOrigin: '31px 26px' }}
              >
                <PixelLayer rects={sprites.swordUltimate} />
                <rect x="40" y="6" width="3" height="3" fill="#fef08a" />
                <rect x="45" y="3" width="2" height="2" fill="#f97316" />
                <rect x="35" y="14" width="2" height="2" fill="#ef4444" />
              </g>
            </g>
          ) : isFrostUltimate ? (
            <g>
              {/* Frost Valkyrie plunges Glacial Frostblade downward to erupt ground ice spikes */}
              <g
                className="animate-[swordFrostPlunge_0.92s_cubic-bezier(0.16,1,0.3,1)_forwards]"
                style={{ transformOrigin: '31px 26px' }}
              >
                <PixelLayer rects={sprites.swordUltimate} />
                <rect x="40" y="6" width="2" height="2" fill="#ffffff" />
                <rect x="44" y="3" width="3" height="3" fill="#7dd3fc" />
              </g>
            </g>
          ) : isStormUltimate ? (
            <g>
              {/* Storm Templar raises Thunderblade skyward to call down thunderbolts */}
              <g
                className="animate-[swordSkyRaise_0.92s_ease-out_forwards]"
                style={{ transformOrigin: '31px 26px' }}
              >
                <PixelLayer rects={sprites.swordUltimate} />
                <rect x="41" y="5" width="2" height="2" fill="#ffffff" />
                <rect x="44" y="2" width="3" height="3" fill="#fef08a" />
                <rect x="36" y="12" width="2" height="2" fill="#38bdf8" />
              </g>
            </g>
          ) : isShadowUltimate ? (
            <g>
              {/* Shadow Nightblade channels blade downward into the umbral seal to summon shadow hands */}
              <g
                className="animate-[swordShadowSeal_0.92s_ease-out_forwards]"
                style={{ transformOrigin: '31px 26px' }}
              >
                <PixelLayer rects={sprites.swordUltimate} />
                <rect x="40" y="7" width="2" height="2" fill="#f5d0fe" />
                <rect x="44" y="4" width="2" height="2" fill="#c084fc" />
              </g>
            </g>
          ) : (
            <g>
              <path
                d="M25,2 C51,6 56,24 46,43"
                fill="none"
                stroke={elemCore}
                strokeWidth="5.5"
                strokeLinecap="square"
                className="animate-[slashArc_0.7s_ease-out_forwards]"
              />
              <path
                d="M28,6 C47,10 53,25 43,40"
                fill="none"
                stroke={`url(#${slashGradId})`}
                strokeWidth="3.8"
                strokeLinecap="square"
                className="animate-[slashArc_0.65s_ease-out_0.1s_forwards]"
              />
              <g
                className="animate-[swordSwing_0.75s_cubic-bezier(0.3,0,0.2,1)_forwards]"
                style={{ transformOrigin: '31px 26px' }}
              >
                <PixelLayer rects={sprites.swordUltimate} />
                <rect x="40" y="7" width="2" height="2" fill={elemCore} />
                <rect x="45" y="4" width="2" height="2" fill={elemPrimary} />
                <rect x="35" y="15" width="2" height="2" fill={elemPrimary} />
              </g>
            </g>
          )
        ) : state === 'attack' ? (
          <g>
            <path
              d="M27,5 C48,9 54,25 44,40"
              fill="none"
              stroke={`url(#${slashGradId})`}
              strokeWidth="4"
              strokeLinecap="square"
              className="animate-[slashArc_0.5s_ease-out_forwards]"
            />
            <g
              className="animate-[swordSwing_0.55s_cubic-bezier(0.3,0,0.2,1)_forwards]"
              style={{ transformOrigin: '31px 26px' }}
            >
              <PixelLayer rects={sprites.sword} />
            </g>
          </g>
        ) : state === 'counter' ? (
          <g>
            <g
              className="animate-[knightSwordCounter_0.46s_cubic-bezier(0.2,0.8,0.2,1)]"
              style={{ transformOrigin: '31px 26px' }}
            >
              <PixelLayer rects={sprites.sword} />
              <rect x="37" y="10" width="2" height="2" fill="#ffffff" />
              <rect x="40" y="7" width="2" height="2" fill="#fde047" />
            </g>
          </g>
        ) : state === 'victory' ? (
          <g>
            <circle cx="38" cy="4" r="11" fill={`url(#${victoryGlowId})`} />
            <g transform="rotate(-18 31 26) translate(-1, -3)">
              <PixelLayer rects={sprites.sword} />
            </g>
            <g transform="translate(38, 3)" className="animate-spin" style={{ animationDuration: '4s' }}>
              <rect x="-4" y="-1" width="8" height="2" fill="#fef08a" />
              <rect x="-1" y="-4" width="2" height="8" fill="#fef08a" />
              <rect x="-1" y="-1" width="2" height="2" fill="#ffffff" />
            </g>
          </g>
        ) : state === 'defeat' ? (
          <g transform="translate(3, 10) rotate(58 31 26)">
            <PixelLayer rects={sprites.sword} />
          </g>
        ) : (
          <g className={swordIdleAnim} style={{ transformOrigin: '31px 26px' }}>
            <PixelLayer rects={sprites.sword} />
            {isIdle && (
              <g className="animate-[knightGlintPulse_2.2s_ease-in-out_infinite]">
                <PixelLayer rects={sprites.bladeGlint} />
              </g>
            )}
          </g>
        )}

        {/* Royal Kite Shield (Left Guard) */}
        {state !== 'defeat' && (
          <g transform={state === 'attack' ? 'translate(-2, 2) rotate(-10 18 27)' : undefined}>
            <g className={shieldAnim} style={{ transformOrigin: '18px 27px' }}>
              <PixelLayer rects={sprites.shield} />
            </g>
          </g>
        )}

        {/* Knight Parry / Counter Aegis Ward */}
        {state === 'counter' && (
          <g
            className="animate-[shieldWardPop_0.46s_ease-out_forwards]"
            style={{ transformOrigin: '37px 24px' }}
          >
            {/* Outer Aegis Arc */}
            <rect x="34" y="10" width="3" height="2" fill="#0d0a18" />
            <rect x="37" y="12" width="3" height="3" fill="#0d0a18" />
            <rect x="39" y="15" width="3" height="18" fill="#0d0a18" />
            <rect x="37" y="33" width="3" height="3" fill="#0d0a18" />
            <rect x="34" y="36" width="3" height="2" fill="#0d0a18" />

            {/* Glowing Sky-Gold Barrier */}
            <rect x="35" y="11" width="2" height="2" fill="#38bdf8" />
            <rect x="37" y="13" width="2" height="3" fill="#38bdf8" />
            <rect x="38" y="16" width="3" height="16" fill="#38bdf8" />
            <rect x="37" y="32" width="2" height="3" fill="#38bdf8" />
            <rect x="35" y="35" width="2" height="2" fill="#38bdf8" />

            {/* Bright White-Gold Core Spark */}
            <rect x="38" y="18" width="2" height="12" fill="#e0f2fe" />
            <rect x="39" y="21" width="2" height="6" fill="#fef08a" />
            <rect x="42" y="13" width="2" height="2" fill="#fde047" />
            <rect x="43" y="23" width="2" height="2" fill="#ffffff" />
            <rect x="42" y="33" width="2" height="2" fill="#7dd3fc" />
          </g>
        )}
      </svg>
    </div>
  );
};
