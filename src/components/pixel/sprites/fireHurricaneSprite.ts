import { CompiledRect, PixelGrid } from './pixelUtils';

const INK = '#0d0a18';

// 6-tone authentic 16-bit pixel-art fire ramp matching the reference
const C_DEEP = '#660b0f';
const C_DARK = '#8f1315';
const C_RED = '#c81e1e';
const C_ORANGE = '#f97316';
const C_GOLD = '#facc15';
const C_BRIGHT = '#fef08a';
const C_WHITE = '#ffffff';

export const FIRE_HURRICANE_W = 36;
export const FIRE_HURRICANE_H = 48;

function buildFireHurricaneFrame(phase: 0 | 1 | 2): CompiledRect[] {
  const g = new PixelGrid(FIRE_HURRICANE_W, FIRE_HURRICANE_H);

  // --- 1. Main Swirling Cylindrical Flame Column (x = 12..23, y = 7..41) ---
  // Tapered bottom rounded tip, subtle ring notches on sides just like the reference
  for (let y = 7; y <= 41; y++) {
    let halfW = 6;
    if (y === 7) halfW = 4;
    else if (y === 8) halfW = 5;
    else if (y === 38) halfW = 5;
    else if (y === 39) halfW = 4;
    else if (y === 40) halfW = 3;
    else if (y === 41) halfW = 2;

    // Subtle 1px indentation between twisted helical flame rings (shifts slightly by phase)
    const ringPhase = (y + phase * 2) % 5;
    if (y >= 13 && y <= 36 && ringPhase === 0) {
      halfW = 5;
    }

    const xMin = 18 - halfW;
    const xMax = 17 + halfW;

    for (let x = xMin; x <= xMax; x++) {
      // Top hollow vortex mouth (y = 7..12)
      if (y <= 12) {
        const dx = (x - 17.5) / 5.5;
        const dy = (y - 9.5) / 2.5;
        const dist = dx * dx + dy * dy;

        if (dist < 0.56) {
          // Hollow dark crimson interior of the spinning funnel mouth
          g.set(x, y, y <= 9 ? C_DEEP : C_DARK);
        } else if (dist < 0.78) {
          g.set(x, y, C_RED);
        } else {
          // Bright glowing orange-gold vortex rim around top oval
          const rimWave = (x + phase * 3 + y) % 6;
          if (y === 7 || y === 12) {
            g.set(x, y, rimWave <= 2 ? C_GOLD : C_ORANGE);
          } else {
            g.set(x, y, rimWave === 0 ? C_BRIGHT : rimWave <= 3 ? C_ORANGE : C_RED);
          }
        }
        continue;
      }

      // Helical swirling flame bands wrapping diagonally around the column (y = 13..41)
      // Tilt slightly downward from left to right and spin across frames
      const bandCoord = (y * 1.15 - x * 0.24 + phase * 1.65) % 5.0;
      const normBand = bandCoord < 0 ? bandCoord + 5.0 : bandCoord;

      // Cylindrical edge shading: darker on far left & right edges, brightest along shifting highlight spine
      const edgeDist = Math.min(x - xMin, xMax - x);
      const highlightCenter = 16.5 + Math.sin(y * 0.48 + phase * 2.1) * 2.2;
      const distFromHot = Math.abs(x - highlightCenter);

      let color = C_RED;

      if (normBand < 0.95) {
        // Dark shadow crease underneath each overlapping flame coil
        color = edgeDist === 0 ? C_DEEP : C_DARK;
      } else if (normBand < 1.95) {
        // Rich vermilion-red body of the flame band
        color = edgeDist === 0 ? C_DARK : C_RED;
      } else if (normBand < 3.1) {
        // Bright fiery orange band
        if (edgeDist === 0) color = C_DARK;
        else if (distFromHot < 1.8) color = C_GOLD;
        else color = C_ORANGE;
      } else if (normBand < 4.15) {
        // Blazing gold-yellow crest of the spinning ring
        if (edgeDist === 0) color = C_RED;
        else if (distFromHot < 1.35) color = C_WHITE;
        else if (distFromHot < 2.8) color = C_BRIGHT;
        else if (distFromHot < 4.2) color = C_GOLD;
        else color = C_ORANGE;
      } else {
        // Upper orange-red transition into next crease
        color = edgeDist === 0 ? C_DARK : distFromHot < 2.4 ? C_ORANGE : C_RED;
      }

      // Extra hot ember tip at the bottom vertex
      if (y >= 39 && distFromHot < 2.4) {
        color = y === 40 ? C_GOLD : C_ORANGE;
      }

      g.set(x, y, color);
    }
  }

  // Add inner dark-crimson contrast rim line right inside the top hollow mouth lip
  for (let x = 14; x <= 21; x++) {
    g.set(x, 8, x === 14 || x === 21 ? C_ORANGE : C_DARK);
  }
  g.set(16, 11, C_BRIGHT);
  g.set(17, 11, C_WHITE);
  g.set(19, 11, C_GOLD);

  // --- 2. Detached Black-Outlined Orbiting Pixel Sparks & Flame Wisps ---
  // Shift vertically & flicker slightly per phase for crisp 16-bit vortex energy
  const dyA = phase === 0 ? 0 : phase === 1 ? -2 : -1;
  const dyB = phase === 0 ? 0 : phase === 1 ? -1 : -3;

  // Helper: 1-pixel or 2-pixel crisp glowing spark (outlined automatically by PixelGrid.compile)
  const spark = (sx: number, sy: number, core: string, rim?: string) => {
    g.set(sx, sy, core);
    if (rim) {
      g.set(sx + 1, sy, rim);
    }
  };

  // Left upper star spark (bright yellow)
  spark(7, 10 + dyA, C_BRIGHT);
  // Left upper-mid angled flame wisp (orange -> bright yellow)
  g.set(5, 16 + dyB, C_ORANGE);
  g.set(6, 17 + dyB, C_GOLD);
  g.set(7, 17 + dyB, C_BRIGHT);
  // Left mid ember
  spark(4, 24 + dyA, C_ORANGE);
  // Left lower-mid spark
  spark(7, 29 + dyB, C_GOLD);
  // Left lower angled flame wisp
  g.set(5, 35 + dyA, C_ORANGE);
  g.set(6, 36 + dyA, C_GOLD);
  g.set(7, 36 + dyA, C_BRIGHT);

  // Right upper diagonal twin-ember spark
  g.set(27, 8 + dyB, C_ORANGE);
  g.set(28, 9 + dyB, C_GOLD);
  // Right upper-mid curved flame droplet
  g.set(29, 17 + dyA, C_GOLD);
  g.set(29, 18 + dyA, C_ORANGE);
  g.set(28, 19 + dyA, C_BRIGHT);
  // Right lower sweeping curved flame arc (iconic detail from reference!)
  const arcShift = phase === 0 ? 0 : phase === 1 ? -1 : 1;
  g.set(30, 29 + arcShift, C_GOLD);
  g.set(31, 30 + arcShift, C_BRIGHT);
  g.set(31, 31 + arcShift, C_ORANGE);
  g.set(30, 32 + arcShift, C_ORANGE);
  g.set(30, 33 + arcShift, C_RED);
  g.set(29, 34 + arcShift, C_RED);
  g.set(28, 35 + arcShift, C_DARK);
  // Right bottom glowing gold spark
  g.set(26, 39 + dyB, C_GOLD);
  g.set(27, 39 + dyB, C_BRIGHT);

  return g.compile(INK);
}

export const FIRE_HURRICANE_FRAMES: readonly [CompiledRect[], CompiledRect[], CompiledRect[]] = [
  buildFireHurricaneFrame(0),
  buildFireHurricaneFrame(1),
  buildFireHurricaneFrame(2),
];
