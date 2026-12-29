import { AnimatedSpriteLayers, PixelGrid } from './pixelUtils';

export type ExtraEnemySpriteKey =
  | 'spider'
  | 'orc'
  | 'vampire'
  | 'minotaur'
  | 'elemental'
  | 'scorpion';

const INK = '#0d0a18';

// 14. VENOM WEAVER (Giant dark-emerald & obsidian arachnid with glowing lime venom sacs & 8 articulated legs)
function buildSpider(): AnimatedSpriteLayers {
  const back = new PixelGrid(48, 48);
  const body = new PixelGrid(48, 48);
  const upper = new PixelGrid(48, 48);
  const glow = new PixelGrid(48, 48);

  // Rear far-side spider legs (back layer)
  back.line(23, 27, 14, 19, '#1e293b', 1.8);
  back.line(14, 19, 8, 36, '#0f172a', 1.6);
  back.line(27, 27, 36, 17, '#1e293b', 1.8);
  back.line(36, 17, 43, 34, '#0f172a', 1.6);
  back.line(30, 29, 39, 24, '#1e293b', 1.7);
  back.line(39, 24, 44, 40, '#0f172a', 1.5);

  // Foreground articulated jagged spider legs planted on ground (body)
  // Front-left stalking leg
  body.line(19, 30, 10, 24, '#334155', 2);
  body.line(10, 24, 5, 41, '#1e293b', 1.8);
  body.line(10, 24, 7, 33, '#64748b', 0.9);
  // Mid-left leg
  body.line(22, 31, 14, 29, '#334155', 2);
  body.line(14, 29, 11, 42, '#1e293b', 1.8);
  body.set(14, 29, '#84cc16');
  // Mid-right leg
  body.line(28, 31, 34, 27, '#334155', 2);
  body.line(34, 27, 37, 42, '#1e293b', 1.8);
  body.set(34, 27, '#84cc16');
  // Rear-right anchoring leg
  body.line(32, 30, 41, 28, '#334155', 1.9);
  body.line(41, 28, 43, 41, '#1e293b', 1.7);

  // Bulbous segmented venom abdomen (upper body, stalking sway)
  upper.oval(31, 26, 9.2, 7.6, '#1f2937', '#475569', '#0f172a');
  // Glowing toxic lime hourglass & dorsal venom markings
  upper.oval(32, 24, 5.2, 4, '#365314', '#84cc16', '#1a2e05');
  upper.poly([[30, 21], [34, 21], [32, 25]], '#a3e635');
  upper.poly([[30, 27], [34, 27], [32, 24]], '#bef264');
  // Chitin cephalothorax & armored face (facing left)
  upper.oval(19, 30, 6.2, 5.2, '#1e293b', '#475569', '#0f172a');
  upper.line(16, 26, 23, 26, '#64748b', 1.1);
  // Dripping venom mandibles / chelicerae
  upper.poly([[13, 31], [10, 36], [13, 37], [16, 33]], '#14532d');
  upper.poly([[16, 32], [14, 38], [17, 37], [19, 33]], '#166534');
  upper.set(11, 36, '#bef264');
  upper.set(15, 37, '#bef264');

  // 6 glowing neon-lime arachnid eyes + pulsing venom sacs
  glow.set(14, 29, '#bef264', false);
  glow.set(16, 28, '#ffffff', false);
  glow.set(18, 29, '#a3e635', false);
  glow.set(15, 31, '#84cc16', false);
  glow.set(17, 31, '#bef264', false);
  glow.set(32, 24, '#ecfccb', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [26, 28],
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [24, 31],
    glowLayer: glow.compile(),
    weaponMotion: 'claw',
    spellTip: [11, 35],
    idleStyle: 'stalk',
  };
}

// 15. IRONBOUND ORC (Hulking tusked green berserker with spiked iron pauldrons & massive notched waraxe)
function buildOrc(): AnimatedSpriteLayers {
  const body = new PixelGrid(48, 48);
  const upper = new PixelGrid(48, 48);
  const weapon = new PixelGrid(48, 48);
  const glow = new PixelGrid(48, 48);

  // Heavy muscular legs & iron-shod warboots (planted)
  body.poly([[16, 31], [22, 31], [21, 41], [15, 41]], '#3f6212');
  body.poly([[26, 31], [32, 31], [33, 41], [27, 41]], '#365314');
  body.shadedRect(14, 38, 8, 5, '#475569', '#334155', '#0f172a');
  body.shadedRect(26, 38, 8, 5, '#475569', '#334155', '#0f172a');
  // Tattered leather battle loincloth & bone-clasp warbelt
  body.shadedRect(16, 29, 17, 4, '#78350f', '#451a03', '#271002');
  body.poly([[21, 32], [27, 32], [26, 38], [22, 38]], '#991b1b');
  body.oval(24, 31, 2.5, 2.2, '#e2e8f0', '#ffffff', '#64748b'); // Skull belt buckle

  // Broad muscular torso & scarred green-olive chest (upper)
  upper.poly([[14, 17], [34, 17], [32, 30], [16, 30]], '#4d7c0f');
  upper.line(16, 18, 22, 28, '#65a30d', 2);
  upper.line(25, 19, 31, 28, '#365314', 2);
  // Diagonal iron chain & rusted cuirass strap
  upper.line(16, 18, 31, 28, '#475569', 2.4);
  upper.line(17, 18, 30, 27, '#94a3b8', 1);
  // Heavy spiked iron pauldron on right shoulder
  upper.oval(32, 19, 5.4, 4.4, '#475569', '#94a3b8', '#1e293b');
  upper.poly([[33, 15], [37, 11], [36, 17]], '#cbd5e1');
  upper.poly([[36, 18], [41, 16], [37, 21]], '#94a3b8');
  // Left shoulder & muscular weapon arm
  upper.oval(15, 20, 4.2, 3.8, '#65a30d', '#84cc16', '#365314');
  upper.line(14, 21, 11, 27, '#4d7c0f', 3.6);
  // Sculpted brutal Orc head (facing left) with protruding lower ivory tusks
  upper.oval(22, 12, 5.6, 5.4, '#4d7c0f', '#84cc16', '#365314');
  // Iron browband & braided dark topknot
  upper.shadedRect(17, 8, 10, 2.5, '#64748b', '#334155', '#0f172a');
  upper.poly([[24, 7], [30, 4], [32, 9], [27, 10]], '#1e1b4b');
  // Heavy scowling brow & glowing crimson rage eyes
  upper.line(17, 11, 24, 11, '#1a2e05', 1.4);
  upper.set(18, 12, '#ef4444');
  upper.set(22, 12, '#ef4444');
  // Wide jaw & twin curved white tusks
  upper.rect(17, 15, 7, 2.2, '#1a2e05');
  upper.poly([[17, 16], [16, 13], [18, 15]], '#fefce8');
  upper.poly([[22, 16], [21, 13], [23, 15]], '#fefce8');

  // Main Weapon: Massive Notched Ironbound Cleaver Battleaxe (left hand)
  weapon.oval(11, 27, 2.3, 2.2, '#4d7c0f', '#84cc16', '#1a2e05');
  weapon.line(13, 39, 7, 9, '#78350f', 2.4);
  weapon.line(12, 38, 7, 10, '#a16207', 1);
  // Huge sweeping crescent axe head facing left
  weapon.poly(
    [
      [8, 9],
      [2, 7],
      [1, 14],
      [3, 22],
      [9, 20],
      [10, 13],
    ],
    '#64748b'
  );
  weapon.line(2, 8, 1, 14, '#f8fafc', 1.3);
  weapon.line(1, 14, 3, 21, '#e2e8f0', 1.3);
  weapon.set(2, 15, '#991b1b'); // Battle crimson edge nick
  weapon.rect(8, 11, 3, 6, '#334155'); // Iron haft collar

  glow.set(18, 12, '#fca5a5', false);
  glow.set(22, 12, '#fca5a5', false);

  return {
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [24, 30],
    weapon: weapon.compile(INK),
    weaponPivot: [11, 27],
    glowLayer: glow.compile(),
    weaponMotion: 'slash',
    idleStyle: 'breathe',
  };
}

// 16. CRIMSON VAMPIRE (Floating aristocratic nightblood lordling with high-collar cape & bloodglass scepter)
function buildVampire(): AnimatedSpriteLayers {
  const back = new PixelGrid(48, 48);
  const body = new PixelGrid(48, 48);
  const upper = new PixelGrid(48, 48);
  const weapon = new PixelGrid(48, 48);
  const glow = new PixelGrid(48, 48);

  // Sweeping high-collared obsidian & crimson aristocratic cape (back layer)
  back.poly(
    [
      [18, 11],
      [28, 8],
      [35, 13],
      [39, 34],
      [33, 41],
      [24, 39],
      [16, 36],
      [15, 17],
    ],
    '#18181b'
  );
  back.poly([[19, 12], [28, 10], [33, 15], [35, 34], [25, 36], [19, 32]], '#9f1239');
  back.line(31, 15, 35, 35, '#e11d48', 1.3);
  back.line(23, 15, 21, 34, '#4c0519', 1.4);

  // Hovering dark tailored legs & pointed aristocratic boots (body)
  body.poly([[19, 29], [28, 29], [29, 39], [18, 39]], '#18181b');
  body.line(23, 30, 23, 39, '#3f3f46', 1);
  body.poly([[18, 39], [22, 39], [21, 42], [16, 42]], '#09090b');
  body.poly([[25, 39], [29, 39], [29, 42], [24, 42]], '#09090b');

  // Crimson velvet doublet, gold filigree & sharp-angled vampire visage (upper)
  upper.poly([[18, 17], [29, 17], [28, 29], [19, 29]], '#881337');
  upper.line(23, 18, 23, 28, '#fbbf24', 1);
  upper.rect(21, 17, 5, 3, '#f8fafc'); // Crisp aristocratic cravat
  upper.set(23, 19, '#f43f5e'); // Blood ruby brooch
  upper.line(18, 19, 12, 25, '#18181b', 3); // Casting arm
  upper.line(29, 19, 33, 25, '#18181b', 2.8);
  // Pale sculpted noble face + swept midnight hair
  upper.oval(23, 12, 4.3, 4.7, '#e2e8f0', '#f8fafc', '#94a3b8');
  upper.poly([[18, 10], [21, 6], [27, 6], [29, 11], [26, 10], [23, 8], [20, 10]], '#0f172a');
  upper.line(21, 7, 26, 7, '#475569', 1);
  // Piercing scarlet eyes & white fangs
  upper.set(20, 12, '#f43f5e');
  upper.set(24, 12, '#f43f5e');
  upper.set(21, 15, '#ffffff');
  upper.set(23, 15, '#ffffff');

  // Main Weapon: Ornate Bloodglass Scepter (left hand, staff swing)
  weapon.oval(12, 25, 1.8, 1.8, '#e2e8f0', '#ffffff', '#64748b');
  weapon.line(14, 38, 9, 13, '#27272a', 2);
  weapon.line(13, 37, 9, 14, '#71717a', 0.9);
  // Bat-wing gold crown holding glowing crimson orb
  weapon.poly([[9, 14], [5, 11], [7, 15]], '#fbbf24');
  weapon.poly([[9, 14], [13, 11], [11, 15]], '#fbbf24');
  weapon.oval(9, 10, 3.2, 3.2, '#e11d48', '#fda4af', '#881337');
  weapon.set(8, 9, '#ffffff');

  glow.set(20, 12, '#fda4af', false);
  glow.set(24, 12, '#fda4af', false);
  glow.set(9, 10, '#ffe4e6', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [25, 16],
    backIdleAnim: 'cape',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [23, 29],
    weapon: weapon.compile(INK),
    weaponPivot: [12, 25],
    glowLayer: glow.compile(),
    weaponMotion: 'staff',
    spellTip: [9, 10],
    idleStyle: 'hover',
  };
}

// 17. LABYRINTH MINOTAUR (64x64 towering horned bull-warrior swinging a colossal double-headed labrys greataxe)
function buildMinotaur(): AnimatedSpriteLayers {
  const body = new PixelGrid(64, 64);
  const upper = new PixelGrid(64, 64);
  const weapon = new PixelGrid(64, 64);
  const glow = new PixelGrid(64, 64);

  // Powerful digitigrade bull legs & cloven obsidian hooves (planted)
  body.poly([[21, 39], [29, 39], [27, 51], [19, 51]], '#7c2d12');
  body.poly([[35, 39], [43, 39], [45, 51], [37, 51]], '#5c1d0c');
  body.poly([[19, 50], [26, 50], [24, 57], [17, 57]], '#431407');
  body.poly([[38, 50], [45, 50], [47, 57], [40, 57]], '#431407');
  // Cloven dark hooves
  body.shadedRect(16, 56, 8, 4, '#334155', '#1e293b', '#090d16');
  body.shadedRect(40, 56, 8, 4, '#334155', '#1e293b', '#090d16');
  // Gladiator bronze war-skirt & crimson sash
  body.shadedRect(20, 36, 24, 6, '#b45309', '#78350f', '#451a03');
  body.poly([[27, 41], [37, 41], [36, 50], [28, 50]], '#991b1b');
  body.line(28, 49, 36, 49, '#fbbf24', 1.2);

  // Massive hunched bull chest, shaggy mane & bronze gladiator pauldron (upper)
  upper.poly([[18, 20], [46, 20], [44, 38], [20, 38]], '#7c2d12');
  upper.oval(28, 27, 7, 5.5, '#9a3412', '#c2410c', '#5c1d0c');
  upper.oval(37, 27, 6.5, 5.2, '#7c2d12', '#9a3412', '#431407');
  // Thick dark shaggy neck mane across shoulders
  upper.poly([[22, 14], [44, 15], [47, 25], [38, 26], [24, 23]], '#271002');
  // Bronze gladiator pauldron on right shoulder
  upper.oval(44, 23, 6.5, 5.5, '#d97706', '#fde047', '#78350f');
  upper.line(39, 25, 49, 25, '#fef08a', 1.2);
  // Muscular left arm extending toward axe haft
  upper.oval(19, 24, 5.5, 4.8, '#9a3412', '#c2410c', '#5c1d0c');
  upper.line(18, 26, 15, 36, '#7c2d12', 5);
  upper.shadedRect(13, 32, 6, 4, '#d97706', '#b45309', '#78350f'); // Bronze bracer
  // Sculpted fierce Bull Head (facing left) + sweeping ivory horns + golden nose ring
  upper.oval(28, 16, 7.5, 6.6, '#7c2d12', '#b45309', '#431407');
  upper.poly([[17, 17], [26, 14], [27, 22], [18, 23]], '#5c1d0c'); // Broad snout
  upper.rect(17, 20, 4, 2, '#1c0a04'); // Nostrils
  // Golden brass nose ring
  upper.oval(18, 23, 2.4, 2.4, '#facc15', '#fef08a', '#b45309');
  upper.set(18, 23, '#0d0a18');
  // Sweeping huge curved ivory horns (left & right)
  upper.poly([[24, 12], [16, 7], [13, 2], [18, 5], [26, 9]], '#fef3c7');
  upper.line(14, 3, 23, 10, '#ffffff', 1.2);
  upper.poly([[32, 12], [41, 6], [46, 2], [42, 9], [34, 14]], '#fde68a');
  upper.line(45, 3, 34, 12, '#ffffff', 1.2);
  // Fierce glowing amber eyes
  upper.set(22, 15, '#f59e0b');
  upper.set(23, 15, '#fef08a');

  // Main Weapon: Colossal Double-Headed Bronze & Steel Labrys Greataxe
  weapon.oval(14, 35, 3, 2.8, '#7c2d12', '#c2410c', '#431407');
  weapon.line(18, 54, 10, 10, '#78350f', 3);
  weapon.line(17, 53, 10, 11, '#b45309', 1.2);
  // Front sweeping blade (facing left)
  weapon.poly([[10, 11], [2, 8], [1, 18], [3, 28], [11, 24]], '#94a3b8');
  weapon.line(2, 9, 1, 18, '#ffffff', 1.6);
  weapon.line(1, 18, 3, 27, '#e2e8f0', 1.6);
  // Rear twin blade
  weapon.poly([[12, 12], [20, 10], [21, 19], [19, 27], [12, 24]], '#64748b');
  weapon.line(20, 11, 21, 25, '#cbd5e1', 1.2);
  weapon.shadedRect(9, 14, 5, 8, '#d97706', '#b45309', '#78350f'); // Gold axe hub

  glow.set(23, 15, '#fef08a', false);

  return {
    gridSize: 64,
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [32, 39],
    weapon: weapon.compile(INK),
    weaponPivot: [14, 35],
    glowLayer: glow.compile(),
    weaponMotion: 'slash',
    idleStyle: 'colossal',
  };
}

// 18. GLACIER ELEMENTAL (Hovering crystalline frost spirit with orbiting ice halo & jagged glacier shoulders)
function buildElemental(): AnimatedSpriteLayers {
  const back = new PixelGrid(48, 48);
  const body = new PixelGrid(48, 48);
  const upper = new PixelGrid(48, 48);
  const glow = new PixelGrid(48, 48);

  // Orbiting crystalline frost halo shards behind elemental (back layer)
  back.poly([[24, 2], [27, 7], [24, 11], [21, 7]], '#7dd3fc');
  back.poly([[10, 11], [14, 14], [11, 18], [8, 14]], '#38bdf8');
  back.poly([[38, 11], [41, 15], [37, 18], [35, 14]], '#38bdf8');
  back.poly([[13, 32], [16, 36], [12, 39], [10, 35]], '#bae6fd');
  back.poly([[35, 32], [38, 36], [34, 39], [32, 35]], '#bae6fd');

  // Tapered levitating ice-vortex tail (body)
  body.poly([[18, 27], [30, 27], [27, 36], [24, 42], [21, 36]], '#0284c7');
  body.poly([[20, 28], [26, 28], [24, 39], [22, 34]], '#7dd3fc');
  body.line(23, 29, 24, 38, '#ffffff', 1);

  // Faceted crystalline glacier torso, floating shoulder spikes & icy crown head (upper)
  upper.poly([[15, 17], [24, 14], [33, 17], [31, 28], [17, 28]], '#0369a1');
  upper.poly([[17, 18], [24, 16], [28, 27], [19, 27]], '#38bdf8');
  upper.line(18, 19, 23, 26, '#e0f2fe', 1.4);
  // Jagged floating glacier pauldrons
  upper.poly([[14, 16], [8, 19], [10, 26], [16, 23]], '#7dd3fc');
  upper.line(9, 19, 14, 17, '#ffffff', 1.2);
  upper.poly([[34, 16], [40, 19], [38, 26], [32, 23]], '#0284c7');
  upper.line(35, 17, 39, 19, '#bae6fd', 1);
  // Sculpted crystalline diamond head with glowing frost-white eyes
  upper.poly([[19, 13], [24, 6], [29, 13], [27, 18], [21, 18]], '#7dd3fc');
  upper.poly([[19, 13], [24, 6], [24, 18], [21, 18]], '#bae6fd');
  upper.line(20, 12, 24, 7, '#ffffff', 1.1);
  upper.set(21, 13, '#0f172a');
  upper.set(22, 13, '#ffffff');
  upper.set(25, 13, '#0f172a');
  upper.set(26, 13, '#ffffff');
  // Floating icy casting claw on left
  upper.poly([[11, 24], [6, 26], [9, 30], [14, 28]], '#38bdf8');
  upper.set(7, 26, '#ffffff');

  // Pulsing runic diamond heart & eyes
  glow.poly([[24, 20], [26, 22], [24, 25], [22, 22]], '#ffffff');
  glow.set(22, 13, '#e0f2fe', false);
  glow.set(26, 13, '#e0f2fe', false);
  glow.set(24, 5, '#ffffff', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [24, 22],
    backIdleAnim: 'halo',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [24, 27],
    glowLayer: glow.compile(),
    weaponMotion: 'innate',
    spellTip: [7, 26],
    idleStyle: 'hover',
  };
}

// 19. CINDER SCORPION (Armored volcanic chitin monster with twin snapping pincers & arched molten stinger tail)
function buildScorpion(): AnimatedSpriteLayers {
  const back = new PixelGrid(48, 48);
  const body = new PixelGrid(48, 48);
  const upper = new PixelGrid(48, 48);
  const glow = new PixelGrid(48, 48);

  // Arched segmented volcanic stinger tail curving forward over its back (back layer, tail sway!)
  back.oval(36, 27, 3.6, 3.2, '#7c2d12', '#c2410c', '#431407');
  back.oval(39, 21, 3.4, 3.4, '#9a3412', '#ea580c', '#431407');
  back.oval(36, 14, 3.2, 3, '#b45309', '#f97316', '#7c2d12');
  back.oval(29, 10, 3.2, 2.8, '#c2410c', '#fb923c', '#7c2d12');
  back.oval(22, 10, 3.2, 2.8, '#ea580c', '#fbbf24', '#9a3412');
  // Razor glowing molten ember stinger barb pointing left
  back.poly([[19, 9], [12, 11], [15, 14], [20, 13]], '#f59e0b');
  back.line(13, 11, 18, 10, '#fef08a', 1.2);
  back.set(12, 11, '#ffffff');

  // Armored scorpion chitin legs planted firmly on the ground (body)
  body.line(19, 34, 14, 42, '#7c2d12', 2);
  body.line(24, 34, 21, 42, '#7c2d12', 2);
  body.line(29, 34, 29, 42, '#7c2d12', 2);
  body.line(34, 34, 37, 42, '#7c2d12', 2);
  body.set(14, 41, '#fb923c');
  body.set(21, 41, '#fb923c');
  body.set(29, 41, '#fb923c');
  body.set(37, 41, '#fb923c');

  // Heavy segmented magma-crusted carapace & twin snapping pincers (upper)
  upper.oval(27, 31, 10.5, 5.8, '#7c2d12', '#c2410c', '#431407');
  // Armored dorsal plate ridges with glowing lava seams
  upper.line(22, 26, 22, 35, '#431407', 1.4);
  upper.line(27, 26, 27, 35, '#431407', 1.4);
  upper.line(32, 26, 32, 35, '#431407', 1.4);
  upper.line(21, 27, 33, 27, '#f97316', 1.2);
  // Head & snapping front pincer claws reaching left
  upper.oval(17, 32, 4.8, 4.2, '#9a3412', '#ea580c', '#431407');
  // Upper pincer claw
  upper.line(15, 29, 9, 25, '#b45309', 2.4);
  upper.poly([[9, 25], [4, 22], [5, 26], [3, 28], [10, 28]], '#dc2626');
  upper.line(5, 23, 9, 25, '#fbbf24', 1);
  // Lower pincer claw
  upper.line(15, 34, 9, 36, '#9a3412', 2.4);
  upper.poly([[9, 36], [4, 33], [5, 37], [4, 40], [10, 39]], '#b91c1c');
  upper.line(5, 34, 9, 36, '#f97316', 1);

  // Glowing amber eyes & molten stinger tip
  glow.set(14, 31, '#fef08a', false);
  glow.set(16, 31, '#f59e0b', false);
  glow.set(13, 11, '#fef08a', false);
  glow.set(24, 28, '#fbbf24', false);
  glow.set(29, 28, '#fbbf24', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [36, 28],
    backIdleAnim: 'tail',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [26, 33],
    glowLayer: glow.compile(),
    weaponMotion: 'claw',
    spellTip: [12, 11],
    idleStyle: 'stalk',
  };
}

export const EXTRA_ENEMY_LAYERS: Record<ExtraEnemySpriteKey, AnimatedSpriteLayers> = {
  spider: buildSpider(),
  orc: buildOrc(),
  vampire: buildVampire(),
  minotaur: buildMinotaur(),
  elemental: buildElemental(),
  scorpion: buildScorpion(),
};
