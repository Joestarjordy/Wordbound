import React from 'react';
import {
  DetailedPixelCloud,
  DetailedPixelMoon,
  MountainPeak,
  PixelDitherSky,
  PixelMistBand,
  PixelMountainPeak,
  PixelStar,
  StaticStarDust,
} from './sharedPixelBackdrop';

const SNOW_MICRO_STARS: readonly [number, number, string, number?][] = [
  [12, 10, '#e0f2fe', 0.8], [34, 24, '#ffffff', 0.85], [56, 12, '#bae6fd', 0.7],
  [78, 30, '#e0f2fe', 0.6], [96, 14, '#a7f3d0', 0.75], [118, 26, '#ffffff', 0.8],
  [140, 10, '#bae6fd', 0.7], [166, 22, '#e0f2fe', 0.65], [188, 12, '#ffffff', 0.85],
  [212, 28, '#99f6e4', 0.6], [244, 14, '#e0f2fe', 0.75], [278, 20, '#ffffff', 0.8],
  [302, 12, '#bae6fd', 0.75], [22, 42, '#bae6fd', 0.5], [134, 44, '#a7f3d0', 0.45],
  [288, 40, '#e0f2fe', 0.5],
];

const SNOW_PEAKS: MountainPeak[] = [
  { x: 46, y: 42, baseY: 146, leftW: 72, rightW: 78, capHeight: 28 },
  { x: 158, y: 26, baseY: 146, leftW: 88, rightW: 92, capHeight: 38 },
  { x: 282, y: 46, baseY: 146, leftW: 76, rightW: 74, capHeight: 26 },
  { x: 392, y: 30, baseY: 146, leftW: 86, rightW: 94, capHeight: 36 },
  { x: 506, y: 44, baseY: 146, leftW: 74, rightW: 78, capHeight: 28 },
  { x: 604, y: 34, baseY: 146, leftW: 74, rightW: 80, capHeight: 32 },
];

export const SnowSky: React.FC = () => (
  <svg
    viewBox="0 0 320 180"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none"
    style={{ shapeRendering: 'crispEdges' }}
  >
    {/* Crisp Arctic Alpine Twilight-to-Frost Dithered Sky */}
    <PixelDitherSky
      bands={[
        { y: 0, h: 24, color: '#030b1c' },
        { y: 24, h: 24, color: '#071734' },
        { y: 48, h: 26, color: '#0c2752' },
        { y: 74, h: 26, color: '#143c70' },
        { y: 100, h: 26, color: '#21598f' },
        { y: 126, h: 28, color: '#3b82b2' },
        { y: 154, h: 26, color: '#7dd3fc' },
      ]}
    />

    {/* Shimmering Northern Lights (Aurora Borealis Ribbons) */}
    <g className="animate-[auroraPulse_7s_ease-in-out_infinite]" style={{ transformOrigin: '160px 44px' }}>
      <polygon
        points="16,44 64,26 112,34 156,18 206,30 248,22 248,38 206,46 156,34 112,50 64,42 16,58"
        fill="#2dd4bf"
        opacity="0.22"
      />
      <polygon
        points="28,48 76,32 124,40 168,26 218,36 218,46 168,36 124,50 76,42 28,58"
        fill="#34d399"
        opacity="0.2"
      />
      <polygon
        points="54,34 106,24 152,20 198,28 198,35 152,27 106,31 54,41"
        fill="#a7f3d0"
        opacity="0.18"
      />
      {/* Vertical aurora pixel light curtains */}
      {[42, 68, 94, 122, 148, 174, 202].map((ax, i) => (
        <rect
          key={ax}
          x={ax}
          y={20 + (i % 3) * 5}
          width="3"
          height={24 + (i % 2) * 8}
          fill={i % 2 === 0 ? '#5eead4' : '#6ee7b7'}
          opacity="0.16"
        />
      ))}
    </g>

    <StaticStarDust points={SNOW_MICRO_STARS} />
    <PixelStar x={26} y={18} color="#ffffff" size={1} cross delay="0.1s" duration="2.8s" />
    <PixelStar x={82} y={24} color="#a7f3d0" size={1} cross delay="1.2s" duration="3.4s" />
    <PixelStar x={144} y={16} color="#e0f2fe" size={1} delay="0.7s" duration="2.6s" />
    <PixelStar x={198} y={22} color="#ffffff" size={1} cross delay="1.6s" duration="3.1s" />
    <PixelStar x={294} y={18} color="#bae6fd" size={1} cross delay="0.9s" duration="3.0s" />

    {/* Pale Silver-Blue Winter Frost Moon */}
    <DetailedPixelMoon
      cx={256}
      cy={38}
      core="#ffffff"
      main="#e0f2fe"
      mid="#7dd3fc"
      shade="#0284c7"
      crater="#38bdf8"
      glow="#bae6fd"
    />
  </svg>
);

export const SnowClouds: React.FC = () => (
  <g opacity="0.78">
    <DetailedPixelCloud
      x={20}
      y={18}
      rim="#ffffff"
      light="#e0f2fe"
      mid="#7dd3fc"
      shadow="#38bdf8"
      deep="#0c4a6e"
      scale={1.15}
    />
    <DetailedPixelCloud
      x={198}
      y={12}
      rim="#f8fafc"
      light="#bae6fd"
      mid="#38bdf8"
      shadow="#0284c7"
      deep="#082f49"
      scale={0.95}
      flip
    />
    <DetailedPixelCloud
      x={366}
      y={22}
      rim="#ffffff"
      light="#e0f2fe"
      mid="#7dd3fc"
      shadow="#0369a1"
      deep="#0c4a6e"
      scale={1.2}
    />
    <DetailedPixelCloud
      x={538}
      y={14}
      rim="#f8fafc"
      light="#bae6fd"
      mid="#7dd3fc"
      shadow="#0284c7"
      deep="#082f49"
      scale={0.92}
    />
  </g>
);

export const SnowFarMountains: React.FC<{ color: string }> = ({ color }) => (
  <g>
    {SNOW_PEAKS.map((peak, i) => (
      <PixelMountainPeak
        key={i}
        peak={peak}
        litColor="#475569"
        midColor={color}
        shadowColor="#0f172a"
        capLit="#ffffff"
        capShadow="#bae6fd"
      />
    ))}
    {/* Crisp freezing alpine mist drifting along valley base */}
    <PixelMistBand y={122} height={26} color="#bae6fd" opacity={0.28} />
  </g>
);

export const SnowMidFar: React.FC = () => (
  <g>
    {/* Distant Snow-Capped Glacial Ridge & Frozen Waterfall Cliff */}
    <path
      d="M0,150 L0,118 L34,104 L68,116 L108,96 L152,114 L194,102 L246,118 L296,94 L344,114 L392,100 L446,116 L496,98 L552,114 L602,102 L640,118 L640,150 Z"
      fill="#1e3a5f"
    />
    {/* Sunlit glacial snow ridges along the mid-far hills */}
    <path
      d="M28,107 L34,104 L46,109 L38,112 Z M100,100 L108,96 L124,103 L114,106 Z M286,99 L296,94 L314,102 L302,106 Z M486,102 L496,98 L512,105 L500,108 Z"
      fill="#e0f2fe"
      opacity="0.82"
    />

    {/* Distant Frozen Glacier Waterfall at x=108 */}
    <g transform="translate(108 104)">
      <rect x="-8" y="0" width="16" height="44" fill="#0284c7" opacity="0.85" />
      <rect x="-5" y="0" width="10" height="44" fill="#7dd3fc" />
      <rect x="-2" y="2" width="4" height="40" fill="#e0f2fe" />
      <rect x="3" y="8" width="2" height="28" fill="#ffffff" opacity="0.7" />
      {/* Frozen mist plume at base */}
      <rect x="-14" y="40" width="28" height="6" fill="#e0f2fe" opacity="0.7" />
      <rect x="-10" y="37" width="20" height="4" fill="#ffffff" opacity="0.6" />
    </g>

    {/* Distant Frosted Nordic Watchtower perched on Ridge at x=496 */}
    <g transform="translate(496 98)">
      <rect x="-9" y="-22" width="18" height="26" fill="#1e293b" />
      <rect x="-8" y="-21" width="6" height="25" fill="#475569" />
      {/* Steep snow-covered Nordic spire roof */}
      <polygon points="-12,-21 0,-34 12,-21" fill="#0f172a" />
      <polygon points="-10,-22 0,-32 10,-22" fill="#e0f2fe" />
      <polygon points="0,-32 10,-22 2,-22" fill="#7dd3fc" />
      {/* Warm distant beacon lantern */}
      <rect x="-2" y="-14" width="4" height="5" fill="#f59e0b" />
      <rect x="-1" y="-13" width="2" height="3" fill="#fef08a" />
    </g>

    {/* Distant Snow-Dusted Pine Silhouette Line */}
    {[18, 42, 66, 152, 174, 224, 250, 344, 372, 418, 444, 554, 580, 616].map((tx, idx) => {
      const h = 22 + (idx % 3) * 6;
      return (
        <g key={tx} transform={`translate(${tx} 148)`}>
          <polygon points={`0,${-h} -10,0 10,0`} fill="#0f2942" />
          <polygon points={`0,${-h} -6,${-Math.round(h * 0.45)} 4,${-Math.round(h * 0.45)}`} fill="#bae6fd" opacity="0.7" />
        </g>
      );
    })}

    <PixelMistBand y={134} height={18} color="#e0f2fe" opacity={0.22} />
  </g>
);

/** Realistic Snow-Laden Alpine Pine Tree with draped winter snowdrifts & icicles */
const SnowPineTree: React.FC<{ x: number; height: number }> = ({ x, height }) => (
  <g transform={`translate(${x} 150)`}>
    {/* Cold blue cast shadow on snow */}
    <rect x="-20" y="-2" width="40" height="4" fill="#0c4a6e" opacity="0.45" />
    {/* Frosted dark pine trunk */}
    <rect x="-5" y={-height + 24} width="10" height={height - 22} fill="#1e1b18" />
    <rect x="-4" y={-height + 24} width="8" height={height - 22} fill="#442718" />
    <rect x="-3" y={-height + 26} width="3" height={height - 26} fill="#78350f" />

    {[
      { yOff: 0, w: 16, h: 22 },
      { yOff: 14, w: 22, h: 24 },
      { yOff: 30, w: 28, h: 26 },
      { yOff: 46, w: 32, h: 24 },
    ].map((tier, idx) => {
      const top = -height + tier.yOff;
      const bot = top + tier.h;
      const snowBot = top + Math.round(tier.h * 0.52);
      const snowW = Math.round(tier.w * 0.78);
      return (
        <g key={idx}>
          {/* Crisp dark pine outline */}
          <polygon points={`0,${top - 1} ${-tier.w - 1},${bot + 1} ${tier.w + 1},${bot + 1}`} fill="#071929" />
          {/* Deep shadowed evergreen needles */}
          <polygon points={`0,${top} ${-tier.w},${bot} ${tier.w},${bot}`} fill="#0f3d4c" />
          {/* Cold pine green left bough */}
          <polygon points={`0,${top} ${-tier.w},${bot} ${Math.round(tier.w * 0.2)},${bot}`} fill="#115e59" />
          {/* Thick Blanketed Snow Cap draped over each conifer bough */}
          <polygon points={`0,${top} ${-snowW},${snowBot} ${snowW},${snowBot}`} fill="#bae6fd" />
          <polygon points={`0,${top} ${-snowW},${snowBot} ${Math.round(snowW * 0.25)},${snowBot}`} fill="#f8fafc" />
          {/* Scalloped snow overhang & tiny hanging icicles */}
          <rect x={-snowW + 2} y={snowBot} width="5" height="2" fill="#e0f2fe" />
          <rect x={-4} y={snowBot} width="7" height="3" fill="#ffffff" />
          <rect x={Math.round(snowW * 0.35)} y={snowBot} width="5" height="2" fill="#7dd3fc" />
          {idx >= 1 && (
            <>
              <rect x={-tier.w + 5} y={bot} width="1" height="4" fill="#e0f2fe" />
              <rect x={tier.w - 7} y={bot} width="1" height="3" fill="#7dd3fc" />
            </>
          )}
        </g>
      );
    })}
  </g>
);

export const SnowMidground: React.FC = () => (
  <g>
    <SnowPineTree x={40} height={86} />
    <SnowPineTree x={118} height={74} />
    <SnowPineTree x={274} height={82} />
    <SnowPineTree x={356} height={90} />
    <SnowPineTree x={476} height={78} />
    <SnowPineTree x={586} height={86} />

    {/* Frozen Nordic Runic Arch & Hanging Icicles at x=196 */}
    <g transform="translate(196 150)">
      {/* Stone Pillars */}
      <rect x="-24" y="-56" width="12" height="56" fill="#0f172a" />
      <rect x="12" y="-56" width="12" height="56" fill="#0f172a" />
      <rect x="-23" y="-55" width="10" height="54" fill="#334155" />
      <rect x="13" y="-55" width="10" height="54" fill="#334155" />
      <rect x="-23" y="-55" width="3" height="54" fill="#94a3b8" />
      <rect x="13" y="-55" width="3" height="54" fill="#94a3b8" />
      {/* Carved Frost Lintel with Heavy Snow Blanket */}
      <rect x="-28" y="-66" width="56" height="11" fill="#0f172a" />
      <rect x="-27" y="-65" width="54" height="9" fill="#475569" />
      <rect x="-27" y="-68" width="54" height="5" fill="#e0f2fe" />
      <rect x="-25" y="-69" width="46" height="3" fill="#ffffff" />
      {/* Hanging Translucent Icicles under Arch */}
      {[-12, -5, 2, 8].map((ix, idx) => (
        <g key={ix}>
          <rect x={ix} y="-55" width="3" height={7 + (idx % 3) * 4} fill="#38bdf8" />
          <rect x={ix + 1} y="-55" width="1" height={6 + (idx % 3) * 4} fill="#ffffff" />
        </g>
      ))}
      {/* Glowing Cyan Frost Runes */}
      <rect x="-19" y="-38" width="4" height="7" fill="#0369a1" />
      <rect x="-18" y="-37" width="2" height="5" fill="#7dd3fc" />
      <rect x="17" y="-34" width="4" height="7" fill="#0369a1" />
      <rect x="18" y="-33" width="2" height="5" fill="#7dd3fc" />
      <rect x="-8" y="-61" width="16" height="3" fill="#38bdf8" />
      <rect x="-4" y="-61" width="8" height="2" fill="#ffffff" />
    </g>

    {/* Snowbound Timber Outpost Cabin with Warm Glowing Hearth Window at x=422 */}
    <g transform="translate(422 150)">
      {/* Timber wall body */}
      <rect x="-24" y="-32" width="48" height="32" fill="#1c0d05" />
      <rect x="-23" y="-31" width="46" height="30" fill="#5c2d16" />
      {/* Horizontal log seams */}
      {[-25, -19, -13, -7].map((ly) => (
        <rect key={ly} x="-23" y={ly} width="46" height="1" fill="#3b1c0c" />
      ))}
      {/* Stone chimney & gentle smoke puff */}
      <rect x="11" y="-54" width="9" height="22" fill="#334155" />
      <rect x="12" y="-54" width="3" height="22" fill="#64748b" />
      <rect x="10" y="-55" width="11" height="3" fill="#f8fafc" />
      <rect x="13" y="-62" width="5" height="4" fill="#e2e8f0" opacity="0.55" />
      <rect x="16" y="-68" width="6" height="4" fill="#f8fafc" opacity="0.35" />
      {/* Steep Snow-Blanketed Pitched Roof */}
      <polygon points="-29,-30 0,-52 29,-30" fill="#0f172a" />
      <polygon points="-27,-31 0,-50 27,-31" fill="#bae6fd" />
      <polygon points="-27,-31 0,-50 4,-31" fill="#ffffff" />
      {/* Warm Golden Cabin Window (cinematic contrast against winter night!) */}
      <rect x="-15" y="-23" width="12" height="10" fill="#1c0d05" />
      <rect x="-14" y="-22" width="10" height="8" fill="#f59e0b" />
      <rect x="-13" y="-21" width="8" height="6" fill="#fef08a" />
      <rect x="-10" y="-22" width="2" height="8" fill="#451a03" />
      <rect x="-14" y="-19" width="10" height="2" fill="#451a03" />
      {/* Heavy oak cabin door */}
      <rect x="4" y="-22" width="11" height="21" fill="#1c0d05" />
      <rect x="5" y="-21" width="9" height="20" fill="#78350f" />
      <rect x="11" y="-12" width="2" height="2" fill="#fbbf24" />
      {/* Piled snowdrift along cabin foundation */}
      <rect x="-26" y="-5" width="20" height="5" fill="#e0f2fe" />
      <rect x="-24" y="-6" width="14" height="2" fill="#ffffff" />
    </g>

    {/* Jagged Glacier Ice Crystal Clusters & Snow-Capped Boulders along Trail */}
    {[78, 314, 534].map((bx, i) => (
      <g key={bx} transform={`translate(${bx} 150)`}>
        <polygon points="-12,0 -6,-20 0,0" fill="#0284c7" stroke="#0d0a18" strokeWidth="1" />
        <polygon points="-11,0 -6,-18 -4,0" fill="#7dd3fc" />
        <polygon points="-2,0 5,-26 12,0" fill="#0369a1" stroke="#0d0a18" strokeWidth="1" />
        <polygon points="0,0 5,-24 7,0" fill="#bae6fd" />
        <rect x="4" y="-22" width="2" height="6" fill="#ffffff" />
        {i % 2 === 0 && (
          <>
            <rect x="-18" y="-9" width="14" height="9" fill="#334155" />
            <rect x="-17" y="-10" width="12" height="3" fill="#f8fafc" />
          </>
        )}
      </g>
    ))}
  </g>
);

export const SnowGround: React.FC<{ groundColor: string; pathColor: string }> = ({
  groundColor,
  pathColor,
}) => (
  <g>
    {/* Thick Sculpted Snowbank Verge Overhang */}
    <rect x="0" y="147" width="640" height="10" fill={groundColor} />
    <rect x="0" y="147" width="640" height="4" fill="#e0f2fe" />
    <rect x="0" y="147" width="640" height="2" fill="#ffffff" />
    {/* Frozen Cobble & Snow-Packed Mountain Roadbed */}
    <rect x="0" y="156" width="640" height="24" fill={pathColor} />
    <rect x="0" y="156" width="640" height="2" fill="#0c4a6e" />
    <rect x="0" y="175" width="640" height="5" fill="#082f49" opacity="0.6" />

    {/* Frosted Beveled Stone Pavers, Snow Drifts & Shimmering Ice Patches (16 x 40 = 640 exact) */}
    {Array.from({ length: 16 }).map((_, i) => {
      const x = i * 40;
      const alt = i % 2 === 0;
      return (
        <g key={i} transform={`translate(${x} 159)`}>
          {/* Row 1 frosted stone blocks */}
          <rect x="1" y="0" width="16" height="7" fill="#1e293b" />
          <rect x="2" y="1" width="14" height="5" fill="#64748b" />
          <rect x="2" y="1" width="12" height="2" fill="#e2e8f0" />

          <rect x="19" y="1" width="19" height="7" fill="#1e293b" />
          <rect x="20" y="2" width="17" height="5" fill="#475569" />
          <rect x="20" y="2" width="14" height="2" fill="#bae6fd" />

          {/* Row 2 staggered pavers & frozen puddles */}
          <rect x={alt ? 6 : 4} y="9" width="18" height="8" fill="#0f172a" />
          <rect
            x={alt ? 7 : 5}
            y="10"
            width="16"
            height="6"
            fill={i % 3 === 0 ? '#38bdf8' : '#475569'}
          />
          <rect
            x={alt ? 7 : 5}
            y="10"
            width="13"
            height="2"
            fill={i % 3 === 0 ? '#ffffff' : '#cbd5e1'}
          />

          <rect x={alt ? 26 : 24} y="10" width="12" height="7" fill="#0f172a" />
          <rect x={alt ? 27 : 25} y="11" width="10" height="5" fill="#334155" />
          <rect x={alt ? 27 : 25} y="11" width="8" height="1" fill="#94a3b8" />

          {/* Crisp snow tufts settled in crevices */}
          {i % 2 === 0 && <rect x="15" y="0" width="6" height="2" fill="#ffffff" />}
          {i % 3 === 1 && <rect x="22" y="9" width="5" height="2" fill="#e0f2fe" />}
        </g>
      );
    })}

    {/* Frosted Pine Shrubs & Sculpted Snow Mounds along Verge (20 x 32 = 640 exact) */}
    {Array.from({ length: 20 }).map((_, i) => {
      const x = i * 32 + 4;
      return (
        <g key={i} transform={`translate(${x} 148)`}>
          {i % 2 === 0 ? (
            <>
              <rect x="0" y="-4" width="12" height="4" fill="#bae6fd" />
              <rect x="2" y="-6" width="8" height="3" fill="#ffffff" />
            </>
          ) : (
            <>
              <rect x="1" y="-5" width="2" height="5" fill="#0f766e" />
              <rect x="4" y="-7" width="2" height="7" fill="#14b8a6" />
              <rect x="4" y="-7" width="2" height="2" fill="#ffffff" />
              <rect x="7" y="-4" width="2" height="4" fill="#0f766e" />
            </>
          )}
        </g>
      );
    })}
  </g>
);
