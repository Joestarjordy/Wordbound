import { AnimatedSpriteLayers, PixelGrid } from './pixelUtils';

export type SnowCommonSpriteKey = 'frost_wolf' | 'draugr' | 'cryomancer';

const INK = '#0d0a18';

// 1. ARCTIC FROSTWOLF (64x64 realistic snow-white alpine wolf with ice-crystal spine & bushy tail)
function buildFrostWolf(): AnimatedSpriteLayers {
  const back = new PixelGrid(64, 64);
  const body = new PixelGrid(64, 64);
  const upper = new PixelGrid(64, 64);
  const glow = new PixelGrid(64, 64);

  // Lush bushy silver-white arctic tail sweeping right (back layer, sways in idle)
  back.poly(
    [
      [44, 35],
      [51, 31],
      [58, 30],
      [61, 35],
      [57, 41],
      [49, 42],
      [44, 40],
    ],
    '#cbd5e1'
  );
  back.poly(
    [
      [46, 35],
      [53, 32],
      [59, 33],
      [56, 38],
      [48, 39],
    ],
    '#f8fafc'
  );
  back.line(48, 39, 57, 39, '#64748b', 1.4);
  back.line(54, 31, 60, 34, '#bae6fd', 1.2);
  // Far-side rear & front legs in cool arctic shadow
  back.poly([[23, 41], [28, 41], [26, 56], [22, 56]], '#475569');
  back.poly([[20, 55], [26, 55], [25, 58], [19, 58]], '#334155');
  back.poly([[41, 41], [46, 41], [49, 56], [44, 56]], '#475569');
  back.poly([[43, 55], [50, 55], [50, 58], [43, 58]], '#334155');

  // Foreground muscular wolf legs planted firmly on the snow (body)
  // Front-left striding leg with feathered white ankle fur & ice claws
  body.poly([[17, 39], [23, 39], [21, 51], [16, 51]], '#cbd5e1');
  body.line(18, 40, 17, 50, '#f8fafc', 1.8);
  body.poly([[16, 49], [21, 49], [19, 57], [14, 57]], '#e2e8f0');
  body.line(20, 49, 19, 56, '#94a3b8', 1.2);
  body.poly([[11, 56], [19, 56], [19, 59], [11, 59]], '#f1f5f9');
  body.set(11, 58, '#0284c7');
  body.set(13, 58, '#38bdf8');
  // Hind-left haunch & planted rear paw
  body.poly([[36, 38], [46, 38], [47, 48], [39, 48]], '#cbd5e1');
  body.line(38, 39, 44, 46, '#f8fafc', 2);
  body.poly([[40, 46], [46, 46], [43, 57], [38, 57]], '#e2e8f0');
  body.line(44, 47, 42, 56, '#94a3b8', 1.2);
  body.poly([[36, 56], [44, 56], [44, 59], [35, 59]], '#f1f5f9');
  body.set(35, 58, '#0284c7');
  body.set(37, 58, '#38bdf8');

  // Muscular lupine torso, frost-crystalline dorsal ridge & shaggy snow ruff (upperBody)
  upper.poly(
    [
      [18, 30],
      [33, 29],
      [46, 33],
      [47, 41],
      [35, 43],
      [21, 43],
      [16, 38],
    ],
    '#cbd5e1'
  );
  // Bright sunlit snowy back fur & cool slate underbelly shading
  upper.poly(
    [
      [19, 30],
      [34, 29],
      [45, 33],
      [43, 38],
      [21, 38],
    ],
    '#f8fafc'
  );
  upper.dither(24, 34, 20, 6, '#e2e8f0', 0);
  upper.line(22, 42, 41, 42, '#64748b', 1.6);
  // Shaggy frost-tipped fur tufts along flank
  upper.poly([[27, 36], [33, 35], [30, 40]], '#94a3b8');
  upper.poly([[35, 36], [41, 35], [38, 40]], '#94a3b8');

  // Jagged translucent glacier icicle spines cresting nape & shoulders
  upper.poly([[24, 29], [28, 21], [30, 29]], '#38bdf8');
  upper.line(26, 28, 28, 22, '#e0f2fe', 1.1);
  upper.poly([[30, 29], [35, 22], [36, 30]], '#0ea5e9');
  upper.line(32, 28, 35, 23, '#bae6fd', 1);
  upper.poly([[36, 31], [41, 26], [41, 32]], '#38bdf8');
  upper.line(38, 31, 41, 27, '#e0f2fe', 0.9);

  // Thick layered snow-white arctic neck mane ruff
  upper.poly(
    [
      [14, 25],
      [25, 24],
      [28, 34],
      [22, 42],
      [15, 40],
      [13, 33],
    ],
    '#e2e8f0'
  );
  upper.poly([[15, 26], [23, 26], [24, 35], [17, 38]], '#ffffff');
  upper.line(18, 34, 24, 38, '#94a3b8', 1.2);
  upper.line(16, 38, 21, 41, '#bae6fd', 1.1);

  // Realistic fierce lupine head facing left
  // Pointed snow-tufted wolf ears
  upper.poly([[18, 24], [21, 15], [24, 23]], '#cbd5e1');
  upper.line(20, 22, 21, 16, '#f8fafc', 1.2);
  upper.poly([[14, 25], [16, 17], [19, 24]], '#94a3b8');
  upper.set(16, 20, '#38bdf8');
  // Skull & silver-slate forehead mask
  upper.oval(15, 27, 6.2, 5.2, '#e2e8f0', '#ffffff', '#94a3b8');
  upper.poly([[11, 23], [20, 23], [19, 27], [10, 27]], '#64748b');
  upper.line(12, 24, 18, 24, '#cbd5e1', 1);
  // Long tapering wolf snout & wet obsidian nose
  upper.poly([[10, 26], [3, 28], [4, 31], [11, 31]], '#f8fafc');
  upper.line(5, 28, 10, 27, '#cbd5e1', 1);
  upper.rect(2, 28, 3, 2, '#0f172a');
  upper.set(3, 28, '#475569');
  // Open snarling jaws with sharp white fangs & cold tongue
  upper.poly([[5, 31], [12, 31], [11, 35], [5, 34]], '#1e1b4b');
  upper.poly([[5, 33], [11, 34], [12, 36], [6, 35]], '#cbd5e1');
  upper.set(6, 31, '#ffffff');
  upper.set(8, 31, '#ffffff');
  upper.set(7, 33, '#f8fafc');
  upper.set(9, 33, '#f8fafc');
  // Piercing ice-cyan wolf eye
  upper.rect(10, 26, 3, 2, '#0369a1');
  upper.set(11, 26, '#7dd3fc');
  // Frozen breath wisps trailing from jaws
  glow.set(11, 26, '#e0f2fe', false);
  glow.set(28, 22, '#e0f2fe', false);
  glow.set(35, 23, '#7dd3fc', false);
  glow.set(2, 32, '#bae6fd', false);
  glow.set(4, 34, '#7dd3fc', false);

  return {
    gridSize: 64,
    backLayer: back.compile(INK),
    backPivot: [45, 36],
    backIdleAnim: 'tail',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [31, 38],
    glowLayer: glow.compile(),
    weaponMotion: 'claw',
    idleStyle: 'stalk',
  };
}

// 2. FROZEN DRAUGR (64x64 ancient frostbitten Nordic warrior in horned Viking helm & rime greatsword)
function buildDraugr(): AnimatedSpriteLayers {
  const back = new PixelGrid(64, 64);
  const body = new PixelGrid(64, 64);
  const upper = new PixelGrid(64, 64);
  const weapon = new PixelGrid(64, 64);
  const offhand = new PixelGrid(64, 64);
  const glow = new PixelGrid(64, 64);

  // Tattered frost-rimed dark Nordic warcloak flowing behind (back layer)
  back.poly(
    [
      [33, 21],
      [45, 22],
      [53, 39],
      [50, 52],
      [44, 48],
      [39, 53],
      [34, 47],
      [29, 32],
    ],
    '#1e293b'
  );
  back.line(37, 23, 49, 49, '#334155', 2);
  back.line(42, 25, 51, 43, '#0f172a', 1.6);
  // Frost-caked ragged hem edges
  back.line(39, 52, 44, 48, '#bae6fd', 1.2);
  back.line(46, 49, 50, 51, '#e0f2fe', 1.1);

  // Planted armored Nordic legs in chainmail, fur wraps & frost-iron boots (body)
  // Front-left leg
  body.poly([[21, 41], [29, 41], [27, 51], [20, 51]], '#334155');
  body.dither(21, 42, 7, 8, '#1e293b', 0);
  body.poly([[19, 49], [27, 49], [26, 56], [18, 56]], '#475569');
  body.line(21, 50, 20, 55, '#94a3b8', 1.3);
  body.rect(19, 48, 8, 2, '#cbd5e1'); // Fur boot cuff
  body.poly([[16, 55], [26, 55], [26, 59], [15, 59]], '#1e293b');
  body.line(16, 57, 24, 57, '#64748b', 1.2);
  // Rear-right leg
  body.poly([[34, 41], [42, 41], [44, 51], [36, 51]], '#1e293b');
  body.poly([[36, 49], [44, 49], [46, 56], [38, 56]], '#334155');
  body.rect(36, 48, 8, 2, '#94a3b8');
  body.poly([[37, 55], [48, 55], [49, 59], [38, 59]], '#0f172a');
  body.line(39, 57, 47, 57, '#475569', 1.1);

  // Weathered Nordic armored torso, wolf-pelt mantle & frost-bitten horned head (upperBody)
  // Lamellar scale hauberk & frozen leather cuirass
  upper.poly([[20, 22], [43, 22], [41, 42], [22, 42]], '#334155');
  upper.poly([[22, 23], [41, 23], [39, 40], [24, 40]], '#475569');
  upper.dither(23, 24, 16, 15, '#1e293b', 1);
  // Cracked bronze rib-straps & frosted chest plates
  upper.line(23, 26, 40, 26, '#92400e', 1.5);
  upper.line(23, 31, 40, 31, '#78350f', 1.5);
  upper.line(26, 24, 28, 38, '#bae6fd', 1.1); // Frost rime streak
  // Heavy studded Norse rune belt & fur-trimmed tasset
  upper.shadedRect(21, 38, 21, 4, '#5c2d16', '#3f1d0b', '#271206');
  upper.rect(28, 38, 6, 4, '#b45309');
  upper.rect(30, 39, 2, 2, '#38bdf8');
  upper.poly([[23, 42], [31, 42], [29, 47], [22, 46]], '#1e293b');
  upper.poly([[32, 42], [40, 42], [41, 46], [34, 47]], '#0f172a');
  upper.line(23, 45, 29, 46, '#94a3b8', 1);

  // Thick shaggy snow-caked wolf-fur shoulder mantle & weathered iron pauldrons
  upper.poly([[16, 20], [46, 20], [47, 26], [15, 26]], '#94a3b8');
  upper.poly([[18, 20], [44, 20], [44, 24], [18, 24]], '#e2e8f0');
  upper.oval(18, 24, 5.2, 4.2, '#475569', '#94a3b8', '#1e293b');
  upper.oval(44, 24, 5.2, 4.2, '#334155', '#64748b', '#0f172a');
  // Hanging icicles off the pauldrons
  upper.poly([[15, 26], [16, 32], [18, 26]], '#bae6fd');
  upper.poly([[44, 26], [46, 31], [47, 26]], '#7dd3fc');
  // Arms
  upper.line(18, 26, 15, 36, '#334155', 4.5);
  upper.line(17, 27, 15, 35, '#64748b', 1.5);
  upper.line(44, 26, 46, 35, '#1e293b', 4.2);

  // Ancient frostbitten Nordic head & curved horned Viking helm (facing left)
  // Sweeping curved Viking helm horns (frost-crusted ivory/bone)
  upper.poly([[23, 13], [16, 11], [13, 5], [16, 4], [19, 9], [24, 10]], '#cbd5e1');
  upper.line(14, 5, 19, 10, '#ffffff', 1.2);
  upper.poly([[37, 13], [44, 11], [47, 5], [44, 4], [41, 9], [36, 10]], '#94a3b8');
  upper.line(46, 5, 41, 10, '#e2e8f0', 1.1);
  // Domed rusted-iron Norse helm with bronze crest & noseguard
  upper.oval(30, 14, 7.2, 6.2, '#334155', '#64748b', '#0f172a');
  upper.poly([[23, 12], [37, 12], [36, 15], [24, 15]], '#475569');
  upper.line(24, 13, 36, 13, '#b45309', 1.2);
  upper.rect(28, 12, 2, 7, '#64748b'); // Iron nasal guard
  // Desiccated frost-blue undead face in deep helm shadow
  upper.rect(24, 15, 11, 5, '#0f172a');
  upper.rect(25, 16, 2, 2, '#0284c7');
  upper.rect(31, 16, 2, 2, '#0284c7');
  // Frozen braided silver-cyan Norse beard with icicles
  upper.poly([[24, 19], [35, 19], [33, 27], [29, 29], [25, 26]], '#cbd5e1');
  upper.line(26, 20, 26, 26, '#94a3b8', 1.1);
  upper.line(29, 20, 29, 28, '#f8fafc', 1.2);
  upper.line(32, 20, 32, 26, '#7dd3fc', 1.1);

  // Main Weapon: Rime-Crusted Nordic Frost Greatsword (left hand)
  weapon.oval(15, 36, 2.6, 2.4, '#475569', '#94a3b8', '#1e293b');
  // Leather-wrapped grip & bronze wolf pommel
  weapon.line(18, 43, 13, 33, '#5c2d16', 2.6);
  weapon.oval(18, 44, 2, 1.8, '#b45309', '#fbbf24', '#451a03');
  // Ornate bronze Norse crossguard with frost buildup
  weapon.line(9, 36, 18, 31, '#b45309', 2.6);
  weapon.line(10, 35, 17, 31, '#f59e0b', 1);
  // Broad frosted-steel blade angling upward-left with glowing glacier edge
  weapon.poly(
    [
      [12, 33],
      [3, 10],
      [5, 6],
      [9, 9],
      [16, 31],
    ],
    '#64748b'
  );
  weapon.poly([[12, 32], [4, 10], [6, 8], [13, 30]], '#cbd5e1');
  weapon.line(4, 10, 5, 6, '#ffffff', 1.4);
  weapon.line(4, 10, 12, 32, '#e0f2fe', 1.2);
  // Jagged glacier rime crystals encrusting the blade
  weapon.poly([[6, 16], [2, 14], [7, 20]], '#38bdf8');
  weapon.poly([[9, 22], [5, 22], [10, 26]], '#7dd3fc');
  weapon.line(6, 11, 12, 28, '#0284c7', 1); // Frost rune fuller

  // Offhand: Frost-Rimed Round Nordic Shield (right hand)
  offhand.oval(47, 34, 6.2, 8.2, '#451a03', '#78350f', '#1c1917');
  offhand.oval(47, 34, 4.8, 6.6, '#334155', '#475569', '#0f172a');
  offhand.oval(46, 34, 2.2, 2.6, '#94a3b8', '#e2e8f0', '#334155'); // Iron boss
  offhand.line(43, 28, 49, 27, '#bae6fd', 1.4); // Snow cap on top rim
  offhand.poly([[45, 41], [47, 45], [49, 41]], '#7dd3fc'); // Hanging icicle

  glow.set(25, 16, '#7dd3fc', false);
  glow.set(31, 16, '#7dd3fc', false);
  glow.set(30, 39, '#bae6fd', false);
  glow.set(7, 14, '#e0f2fe', false);
  glow.set(10, 22, '#7dd3fc', false);

  return {
    gridSize: 64,
    backLayer: back.compile(INK),
    backPivot: [36, 22],
    backIdleAnim: 'cape',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [31, 39],
    weapon: weapon.compile(INK),
    weaponPivot: [15, 36],
    offhandWeapon: offhand.compile(INK),
    offhandPivot: [46, 34],
    glowLayer: glow.compile(),
    weaponMotion: 'slash',
    idleStyle: 'breathe',
  };
}

// 3. FROST WITCH / CRYOMANCER (64x64 hovering winter sorceress in fur-trimmed sapphire robes & icicle staff)
function buildCryomancer(): AnimatedSpriteLayers {
  const back = new PixelGrid(64, 64);
  const body = new PixelGrid(64, 64);
  const weapon = new PixelGrid(64, 64);
  const offhand = new PixelGrid(64, 64);
  const glow = new PixelGrid(64, 64);

  // Billowing frost-silk royal cape & trailing boreal snow mist (back layer)
  back.poly(
    [
      [30, 17],
      [44, 19],
      [53, 35],
      [51, 51],
      [43, 47],
      [37, 54],
      [31, 48],
      [25, 30],
    ],
    '#1e3a8a'
  );
  back.line(35, 20, 49, 46, '#2563eb', 2.2);
  back.line(41, 22, 51, 39, '#0f172a', 1.6);
  back.line(38, 52, 44, 48, '#bae6fd', 1.4);
  back.set(54, 24, '#bae6fd', false);
  back.set(57, 36, '#7dd3fc', false);

  // Hovering slender winter sorceress silhouette in sapphire robes & snowy fox-fur trim (body)
  // Flowing tapered gown hem hovering cleanly above ground shadow
  body.poly(
    [
      [23, 32],
      [39, 32],
      [44, 53],
      [36, 56],
      [26, 56],
      [19, 53],
    ],
    '#1d4ed8'
  );
  body.poly([[25, 33], [36, 33], [39, 54], [24, 54]], '#2563eb');
  body.poly([[28, 34], [33, 34], [34, 54], [28, 54]], '#0c4a6e'); // Center silver-embroidered panel
  body.line(31, 35, 31, 53, '#7dd3fc', 1.1);
  // Thick snowy white fur trim along hem
  body.poly([[19, 51], [44, 51], [43, 55], [20, 55]], '#e2e8f0');
  body.line(21, 52, 42, 52, '#ffffff', 1.4);
  body.line(22, 54, 41, 54, '#94a3b8', 1);

  // Fitted silver-blue frosted bodice & crystal girdle
  body.poly([[24, 21], [38, 21], [37, 34], [25, 34]], '#1e3a8a');
  body.poly([[27, 22], [35, 22], [34, 33], [28, 33]], '#3b82f6');
  body.shadedRect(25, 31, 13, 3, '#cbd5e1', '#94a3b8', '#475569');
  body.rect(30, 31, 3, 3, '#38bdf8');
  // Thick snow-white fox-fur shawl collar over shoulders
  body.poly([[20, 19], [42, 19], [43, 25], [19, 25]], '#e2e8f0');
  body.line(21, 20, 41, 20, '#ffffff', 1.6);
  body.line(21, 24, 41, 24, '#94a3b8', 1.1);
  // Draped sleeves
  body.line(22, 23, 16, 33, '#1d4ed8', 4);
  body.rect(14, 31, 4, 3, '#f8fafc');
  body.line(40, 23, 45, 31, '#1e3a8a', 3.6);
  body.rect(43, 29, 4, 3, '#e2e8f0');

  // Deep pointed winter cowl hood, pale frosty face & crystalline ice diadem (facing left)
  body.poly([[23, 19], [25, 9], [32, 6], [39, 10], [40, 19]], '#1d4ed8');
  body.line(25, 10, 32, 7, '#60a5fa', 1.4);
  body.poly([[23, 11], [37, 11], [37, 19], [23, 19]], '#e2e8f0'); // White fur hood lining
  body.poly([[25, 12], [35, 12], [35, 19], [25, 19]], '#0f172a'); // Deep hood shadow
  // Pale frost-touched lower face & glowing glacial eyes
  body.poly([[26, 16], [33, 16], [32, 19], [27, 19]], '#cbd5e1');
  body.rect(26, 14, 2, 2, '#0ea5e9');
  body.rect(31, 14, 2, 2, '#0ea5e9');
  // Crystalline icicle crown spikes emerging above hood brow
  body.poly([[25, 11], [24, 6], [27, 10]], '#7dd3fc');
  body.poly([[29, 10], [30, 4], [32, 10]], '#e0f2fe');
  body.poly([[33, 11], [36, 6], [36, 11]], '#38bdf8');

  // Main Weapon: Permafrost Silverwood Glacier Staff (left hand, casts Blizzard Lance)
  weapon.oval(15, 33, 2.2, 2, '#e2e8f0', '#ffffff', '#94a3b8');
  // Twisted silver-frost staff shaft
  weapon.line(19, 55, 10, 14, '#475569', 2.4);
  weapon.line(18, 54, 10, 15, '#cbd5e1', 1);
  // Ornate crescent glacier finial cradling a glowing ice star
  weapon.poly([[6, 15], [5, 7], [9, 5], [14, 7], [13, 15], [10, 14]], '#0284c7');
  weapon.poly([[7, 14], [7, 8], [10, 7], [12, 9], [11, 14]], '#7dd3fc');
  weapon.oval(9.5, 10, 2.6, 2.6, '#38bdf8', '#ffffff', '#0369a1');
  // Hanging finial icicles
  weapon.poly([[6, 15], [5, 20], [8, 16]], '#bae6fd');
  weapon.poly([[13, 15], [15, 19], [12, 16]], '#7dd3fc');

  // Offhand: Floating Crystalline Frost Orb & Orbiting Ice Shards (right hand)
  offhand.oval(47, 28, 3.6, 3.6, '#0284c7', '#bae6fd', '#0c4a6e');
  offhand.oval(46.5, 27.5, 1.8, 1.8, '#e0f2fe', '#ffffff', '#38bdf8');
  offhand.poly([[42, 23], [44, 21], [44, 25]], '#7dd3fc');
  offhand.poly([[52, 25], [54, 27], [51, 28]], '#bae6fd');
  offhand.poly([[47, 33], [48, 36], [46, 35]], '#38bdf8');

  glow.set(26, 14, '#e0f2fe', false);
  glow.set(31, 14, '#e0f2fe', false);
  glow.oval(9.5, 10, 1.8, 1.8, '#ffffff', '#ffffff', '#7dd3fc', false);
  glow.set(30, 5, '#ffffff', false);
  glow.set(47, 27, '#ffffff', false);

  return {
    gridSize: 64,
    backLayer: back.compile(INK),
    backPivot: [34, 24],
    backIdleAnim: 'cape',
    body: body.compile(INK),
    weapon: weapon.compile(INK),
    weaponPivot: [15, 33],
    offhandWeapon: offhand.compile(INK),
    offhandPivot: [46, 29],
    glowLayer: glow.compile(),
    weaponMotion: 'staff',
    spellTip: [9, 10],
    idleStyle: 'hover',
  };
}

// 4. BOSS: FROSTKING BOREAS (64x64 colossal horned Arctic Yeti Sovereign with glacier spikes & Frost Maul)
export function buildBossYeti(): AnimatedSpriteLayers {
  const back = new PixelGrid(64, 64);
  const body = new PixelGrid(64, 64);
  const upper = new PixelGrid(64, 64);
  const weapon = new PixelGrid(64, 64);
  const glow = new PixelGrid(64, 64);

  // Jagged glacier crystal spires & swirling blizzard frost aura behind shoulders (back layer)
  back.poly([[18, 22], [11, 8], [16, 6], [23, 19]], '#0284c7');
  back.line(13, 8, 19, 18, '#e0f2fe', 1.4);
  back.poly([[44, 21], [53, 8], [56, 12], [48, 24]], '#0284c7');
  back.line(52, 10, 47, 20, '#bae6fd', 1.4);
  back.poly([[39, 18], [45, 5], [48, 8], [43, 20]], '#38bdf8');
  back.line(45, 7, 42, 17, '#ffffff', 1.1);
  // Floating ambient ice motes
  back.set(9, 25, '#bae6fd', false);
  back.set(57, 24, '#7dd3fc', false);
  back.set(54, 41, '#e0f2fe', false);

  // Massive planted shaggy yeti legs, bronze runic shackles & clawed frost feet (body)
  // Front-left pillar leg
  body.poly([[17, 41], [28, 41], [27, 56], [15, 56]], '#cbd5e1');
  body.poly([[19, 42], [26, 42], [25, 54], [17, 54]], '#f1f5f9');
  body.line(18, 46, 25, 48, '#94a3b8', 1.4);
  body.shadedRect(16, 51, 11, 3, '#b45309', '#78350f', '#451a03'); // Ancient bronze shackle
  body.poly([[12, 55], [27, 55], [27, 59], [11, 59]], '#334155');
  body.set(12, 58, '#bae6fd');
  body.set(15, 58, '#7dd3fc');
  body.set(18, 58, '#bae6fd');
  // Rear-right pillar leg
  body.poly([[36, 41], [47, 41], [49, 56], [38, 56]], '#94a3b8');
  body.poly([[38, 42], [45, 42], [47, 54], [39, 54]], '#cbd5e1');
  body.shadedRect(37, 51, 11, 3, '#92400e', '#78350f', '#451a03');
  body.poly([[37, 55], [52, 55], [53, 59], [38, 59]], '#1e293b');
  body.set(49, 58, '#7dd3fc');
  body.set(51, 58, '#bae6fd');

  // Colossal hunched snow-fur torso, frost-slate chest musculature & crystal shoulders (upperBody)
  upper.poly(
    [
      [15, 19],
      [49, 19],
      [47, 43],
      [17, 43],
    ],
    '#cbd5e1'
  );
  // Thick snow-white shaggy back & shoulder mantle
  upper.poly([[16, 19], [48, 19], [46, 33], [18, 33]], '#f8fafc');
  upper.dither(18, 22, 28, 18, '#e2e8f0', 0);
  // Exposed frost-hardened slate-blue chest pecs & abdominal ridges
  upper.oval(26, 29, 5.2, 4.2, '#475569', '#64748b', '#1e293b');
  upper.oval(37, 29, 5.2, 4.2, '#334155', '#475569', '#0f172a');
  upper.line(25, 29, 29, 31, '#bae6fd', 1.1); // Frozen battle scar
  upper.rect(25, 34, 13, 5, '#475569');
  upper.line(26, 36, 37, 36, '#1e293b', 1.2);
  // Heavy frosted Nordic bronze warbelt with hanging glacier shards
  upper.shadedRect(18, 39, 28, 4, '#92400e', '#78350f', '#451a03');
  upper.rect(28, 39, 7, 4, '#d97706');
  upper.rect(30, 40, 3, 2, '#38bdf8');
  upper.poly([[20, 43], [22, 48], [24, 43]], '#bae6fd');
  upper.poly([[39, 43], [41, 48], [43, 43]], '#7dd3fc');

  // Massive hunched yeti shoulders erupting with glacier ice crystals
  upper.oval(17, 23, 6.8, 5.6, '#e2e8f0', '#ffffff', '#94a3b8');
  upper.oval(46, 23, 6.8, 5.6, '#cbd5e1', '#f8fafc', '#64748b');
  // Shoulder ice plates
  upper.poly([[12, 21], [15, 14], [19, 21]], '#38bdf8');
  upper.line(14, 20, 15, 15, '#ffffff', 1);
  upper.poly([[45, 21], [49, 14], [52, 22]], '#0ea5e9');
  upper.line(48, 20, 49, 15, '#e0f2fe', 1);

  // Huge muscular yeti arms (left arm gripping Frost Maul, right arm raised in threat)
  upper.line(16, 26, 13, 36, '#e2e8f0', 6.2);
  upper.line(15, 27, 13, 35, '#ffffff', 2);
  upper.line(47, 26, 52, 37, '#cbd5e1', 6.2);
  upper.oval(53, 39, 4.2, 3.8, '#475569', '#64748b', '#1e293b');
  upper.poly([[51, 42], [53, 45], [55, 42]], '#bae6fd'); // Clawed frost fist

  // Terrifying horned Arctic Yeti Sovereign head (facing left)
  // Twin monumental curved frosted ram horns sweeping up and outward
  upper.poly(
    [
      [25, 13],
      [18, 9],
      [15, 3],
      [19, 2],
      [23, 7],
      [27, 10],
    ],
    '#334155'
  );
  upper.line(16, 4, 22, 9, '#bae6fd', 1.4);
  upper.poly(
    [
      [37, 13],
      [44, 9],
      [47, 3],
      [43, 2],
      [39, 7],
      [35, 10],
    ],
    '#1e293b'
  );
  upper.line(46, 4, 40, 9, '#7dd3fc', 1.3);

  // Shaggy white yeti crown & broad slate-blue frostbitten face
  upper.oval(30, 16, 8.2, 7, '#e2e8f0', '#ffffff', '#94a3b8');
  upper.oval(29, 17, 6.2, 5.2, '#475569', '#64748b', '#1e293b');
  // Heavy furrowed snowy brow ridge & blazing cyan sovereign eyes
  upper.line(23, 14, 34, 14, '#f8fafc', 2.2);
  upper.rect(24, 15, 3, 2, '#0284c7');
  upper.rect(30, 15, 3, 2, '#0284c7');
  upper.set(25, 15, '#e0f2fe');
  upper.set(31, 15, '#e0f2fe');
  // Roaring fanged maw & frozen icicle beard
  upper.rect(24, 19, 9, 3, '#0f172a');
  upper.set(25, 19, '#ffffff');
  upper.set(27, 19, '#f8fafc');
  upper.set(30, 19, '#f8fafc');
  upper.set(32, 19, '#ffffff');
  upper.set(26, 21, '#e2e8f0');
  upper.set(31, 21, '#e2e8f0');
  upper.poly([[23, 22], [35, 22], [32, 27], [28, 28], [24, 26]], '#e2e8f0');
  upper.line(26, 22, 26, 26, '#bae6fd', 1.1);
  upper.line(29, 22, 29, 27, '#ffffff', 1.2);

  // Main Weapon: Monumental Glacier Frost Maul (left hand)
  weapon.oval(13, 36, 3.4, 3.2, '#475569', '#64748b', '#1e293b');
  // Heavy permafrost timber haft with iron pommel spike
  weapon.line(17, 52, 7, 15, '#451a03', 3.4);
  weapon.line(16, 51, 7, 16, '#78350f', 1.3);
  weapon.poly([[16, 51], [19, 56], [15, 55]], '#94a3b8');
  // Colossal carved solid-glacier hammer head bound in Nordic bronze bands
  weapon.poly(
    [
      [1, 11],
      [12, 7],
      [17, 15],
      [14, 24],
      [3, 26],
      [0, 18],
    ],
    '#0284c7'
  );
  weapon.poly([[2, 12], [11, 9], [14, 16], [12, 22], [4, 23]], '#38bdf8');
  weapon.poly([[3, 12], [9, 10], [11, 15], [4, 17]], '#bae6fd');
  weapon.line(2, 12, 9, 10, '#ffffff', 1.5);
  // Bronze binding chains & protruding razor icicle spikes
  weapon.line(5, 9, 9, 24, '#b45309', 2);
  weapon.line(9, 8, 13, 23, '#92400e', 1.8);
  weapon.poly([[1, 15], [0, 12], [3, 14]], '#ffffff');
  weapon.poly([[3, 25], [2, 29], [6, 25]], '#e0f2fe');
  weapon.poly([[12, 7], [14, 3], [15, 9]], '#bae6fd');

  // Glowing eyes, rune buckle, and glacier maul frost core
  glow.set(25, 15, '#ffffff', false);
  glow.set(31, 15, '#ffffff', false);
  glow.set(31, 41, '#e0f2fe', false);
  glow.oval(7, 16, 2, 2, '#e0f2fe', '#ffffff', '#38bdf8', false);
  glow.set(14, 4, '#ffffff', false);

  return {
    gridSize: 64,
    backLayer: back.compile(INK),
    backPivot: [32, 24],
    backIdleAnim: 'aura',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [32, 40],
    weapon: weapon.compile(INK),
    weaponPivot: [13, 36],
    glowLayer: glow.compile(),
    weaponMotion: 'slash',
    spellTip: [7, 14],
    idleStyle: 'colossal',
  };
}

export const SNOW_COMMON_LAYERS: Record<SnowCommonSpriteKey, AnimatedSpriteLayers> = {
  frost_wolf: buildFrostWolf(),
  draugr: buildDraugr(),
  cryomancer: buildCryomancer(),
};
