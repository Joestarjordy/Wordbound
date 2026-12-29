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

// 15. IRONBOUND ORC (64x64 realistic scarred orc berserker in riveted iron armor with bearded waraxe)
function buildOrc(): AnimatedSpriteLayers {
  const back = new PixelGrid(64, 64);
  const body = new PixelGrid(64, 64);
  const upper = new PixelGrid(64, 64);
  const weapon = new PixelGrid(64, 64);
  const glow = new PixelGrid(64, 64);

  // Tattered wolf-pelt warcloak hanging behind shoulders (back layer)
  back.poly([[32, 20], [45, 22], [51, 37], [47, 48], [39, 44], [32, 46], [28, 30]], '#3f2a1d');
  back.line(35, 22, 46, 44, '#5c3d2e', 2);
  back.line(41, 24, 49, 40, '#27170e', 1.8);
  back.poly([[32, 19], [46, 20], [47, 25], [34, 24]], '#78716c'); // Wolf-fur collar ruff

  // Heavy athletic legs, fur-trimmed iron shin greaves & riveted warboots (planted)
  // Front-left leg
  body.poly([[20, 41], [29, 41], [27, 51], [19, 51]], '#365314');
  body.line(22, 42, 21, 50, '#4d7c0f', 1.8);
  body.poly([[18, 49], [27, 49], [26, 56], [17, 56]], '#475569');
  body.line(20, 50, 19, 55, '#94a3b8', 1.4);
  body.shadedRect(15, 55, 11, 5, '#334155', '#1e293b', '#0f172a');
  body.line(16, 55, 23, 55, '#cbd5e1', 1);
  // Rear-right planted leg
  body.poly([[34, 41], [43, 41], [45, 51], [36, 51]], '#2d4410');
  body.poly([[36, 49], [45, 49], [46, 56], [37, 56]], '#334155');
  body.line(39, 50, 40, 55, '#64748b', 1.2);
  body.shadedRect(36, 55, 11, 5, '#334155', '#1e293b', '#0f172a');
  body.line(38, 55, 45, 55, '#94a3b8', 1);

  // Studded leather war-belt, iron trophy buckle & layered battle tassets
  body.shadedRect(19, 37, 25, 5, '#5c2d16', '#3b1c0c', '#1c0d05');
  body.poly([[20, 41], [27, 41], [26, 47], [19, 46]], '#475569');
  body.poly([[36, 41], [43, 41], [44, 46], [37, 47]], '#334155');
  body.poly([[27, 41], [36, 41], [35, 50], [28, 50]], '#7f1d1d'); // Crimson battle tabard
  body.line(29, 49, 34, 49, '#b45309', 1.2);
  // Grim bone-skull belt trophy
  body.oval(31.5, 39.5, 3.2, 2.8, '#cbd5e1', '#f8fafc', '#64748b');
  body.set(30, 39, '#0f172a');
  body.set(33, 39, '#0f172a');

  // Hulking scarred orcish torso, rippling chest musculature & riveted plate armor (upper)
  upper.poly([[18, 20], [45, 20], [42, 38], [21, 38]], '#3f6212');
  // Defined chest pecs & abdominal ridges with 4-tone shading
  upper.oval(27, 26, 6.2, 4.6, '#4d7c0f', '#65a30d', '#2d4410');
  upper.oval(36, 26, 5.8, 4.4, '#3f6212', '#4d7c0f', '#1a2e05');
  upper.rect(25, 31, 4, 4, '#4d7c0f');
  upper.rect(31, 31, 4, 4, '#365314');
  // Diagonal pale battle scar across left pectoral
  upper.line(23, 24, 29, 29, '#a3e635', 1);
  // Heavy iron baldric strap & chain links across chest
  upper.line(20, 21, 41, 36, '#334155', 3.4);
  upper.line(21, 21, 40, 35, '#94a3b8', 1.2);
  upper.set(25, 24, '#e2e8f0');
  upper.set(31, 28, '#e2e8f0');
  upper.set(37, 33, '#e2e8f0');

  // Massive spiked riveted steel right pauldron (rear-right shoulder)
  upper.oval(43, 23, 7.2, 5.8, '#475569', '#cbd5e1', '#1e293b');
  upper.line(37, 25, 49, 25, '#94a3b8', 1.4);
  upper.poly([[44, 17], [49, 11], [47, 19]], '#e2e8f0'); // Upper steel spike
  upper.poly([[48, 22], [54, 19], [49, 25]], '#cbd5e1'); // Side steel spike
  upper.set(41, 22, '#f8fafc');
  upper.set(46, 23, '#f8fafc');
  // Muscular right offhand arm with spiked iron bracer
  upper.line(44, 27, 46, 36, '#365314', 4.6);
  upper.shadedRect(42, 33, 6, 5, '#475569', '#334155', '#0f172a');
  upper.oval(45, 39, 2.8, 2.6, '#4d7c0f', '#65a30d', '#1a2e05');

  // Muscular forward-left shoulder & weapon arm extending to axe haft
  upper.oval(20, 24, 5.4, 4.6, '#4d7c0f', '#84cc16', '#2d4410');
  upper.line(19, 26, 15, 36, '#3f6212', 4.8);
  upper.line(18, 26, 15, 34, '#65a30d', 1.4);
  upper.shadedRect(13, 32, 6, 5, '#475569', '#334155', '#0f172a'); // Iron vambrace
  upper.line(14, 33, 18, 33, '#cbd5e1', 1);

  // Fierce anatomically sculpted Orc Head (facing left)
  upper.oval(29, 15, 6.8, 6.6, '#4d7c0f', '#84cc16', '#2d4410');
  // Pointed notched orc ear on side of head
  upper.poly([[34, 14], [40, 11], [38, 17], [34, 17]], '#3f6212');
  upper.line(35, 14, 39, 12, '#65a30d', 1);
  // Riveted iron war-helm browplate + dark braided topknot
  upper.poly([[23, 11], [31, 8], [36, 11], [34, 13], [24, 13]], '#475569');
  upper.line(24, 10, 34, 10, '#cbd5e1', 1.2);
  upper.poly([[32, 8], [39, 4], [43, 10], [38, 13], [35, 10]], '#18181b');
  upper.line(34, 8, 40, 7, '#3f3f46', 1.2);
  // Heavy scowling brow ridge, slit crimson rage eyes & broad nose
  upper.line(23, 13, 31, 13, '#1a2e05', 1.8);
  upper.rect(24, 14, 2, 2, '#991b1b');
  upper.rect(28, 14, 2, 2, '#991b1b');
  upper.set(24, 14, '#ef4444');
  upper.set(28, 14, '#ef4444');
  upper.oval(25.5, 16.5, 2, 1.4, '#365314', '#4d7c0f', '#1a2e05');
  // Heavy underbite jaw & twin curved yellowed ivory tusks
  upper.poly([[22, 18], [32, 18], [31, 22], [23, 22]], '#365314');
  upper.rect(23, 18, 7, 2, '#1a0a0a');
  upper.poly([[23, 20], [21, 15], [24, 18]], '#fef3c7');
  upper.line(22, 16, 23, 19, '#ffffff', 0.9);
  upper.poly([[28, 20], [27, 16], [29, 18]], '#fde68a');

  // Main Weapon: Massive Forged-Steel Bearded Orcish Waraxe (left hand)
  weapon.oval(14, 36, 2.8, 2.6, '#4d7c0f', '#84cc16', '#1a2e05');
  // Leather-wrapped oak haft with iron pommel spike
  weapon.line(18, 53, 8, 9, '#5c2d16', 3.2);
  weapon.line(17, 52, 8, 10, '#92400e', 1.2);
  weapon.line(14, 41, 16, 46, '#27170e', 3.2);
  weapon.poly([[17, 52], [20, 56], [16, 55]], '#64748b');
  // Sweeping forged-steel bearded axe head facing left
  weapon.poly(
    [
      [10, 10],
      [3, 7],
      [1, 15],
      [2, 26],
      [8, 30],
      [11, 23],
      [12, 15],
    ],
    '#475569'
  );
  // Metallic bevel shading & razor honed edge
  weapon.poly([[10, 12], [5, 10], [4, 24], [8, 27], [11, 21]], '#64748b');
  weapon.line(3, 8, 1, 15, '#ffffff', 1.6);
  weapon.line(1, 15, 2, 26, '#e2e8f0', 1.6);
  weapon.line(2, 26, 7, 29, '#cbd5e1', 1.2);
  // Battle-notch & riveted steel haft collar + rear counter-spike
  weapon.set(2, 19, '#7f1d1d');
  weapon.shadedRect(9, 13, 5, 8, '#334155', '#1e293b', '#0f172a');
  weapon.poly([[13, 14], [19, 13], [14, 18]], '#94a3b8');

  glow.set(24, 14, '#fca5a5', false);
  glow.set(28, 14, '#fca5a5', false);

  return {
    gridSize: 64,
    backLayer: back.compile(INK),
    backPivot: [36, 22],
    backIdleAnim: 'cape',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [31, 38],
    weapon: weapon.compile(INK),
    weaponPivot: [14, 36],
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

// 17. LABYRINTH MINOTAUR (64x64 anatomically realistic horned bull-warrior with bronze gladiator armor & labrys)
function buildMinotaur(): AnimatedSpriteLayers {
  const back = new PixelGrid(64, 64);
  const body = new PixelGrid(64, 64);
  const upper = new PixelGrid(64, 64);
  const weapon = new PixelGrid(64, 64);
  const glow = new PixelGrid(64, 64);

  // Tufted muscular bull tail swaying behind hindquarters (back layer)
  back.line(43, 41, 52, 46, '#5c2210', 2.4);
  back.line(52, 46, 55, 52, '#3b1508', 2);
  back.poly([[53, 51], [58, 53], [56, 57], [52, 55]], '#1c0a04'); // Dark tail tuft

  // Realistic digitigrade bull hind-legs: powerful thigh -> rear-angled hock -> fetlock tuft -> cloven hooves
  // Front-left leg
  body.poly([[20, 39], [29, 39], [27, 48], [18, 47]], '#6b2712');
  body.line(22, 40, 20, 46, '#9a4220', 1.8);
  body.poly([[18, 47], [26, 47], [28, 52], [22, 53]], '#4c1a0a'); // Hock bend
  body.poly([[22, 52], [27, 52], [25, 57], [19, 57]], '#3b1508'); // Cannon bone
  body.poly([[24, 54], [28, 55], [27, 58], [24, 57]], '#1c0a04'); // Fetlock hair tuft
  // Split cloven obsidian hoof (front-left)
  body.shadedRect(16, 56, 9, 4, '#475569', '#1e293b', '#090d16');
  body.line(20, 57, 20, 60, '#090d16', 1);
  body.line(17, 56, 23, 56, '#94a3b8', 1);

  // Rear-right leg
  body.poly([[35, 39], [44, 39], [46, 48], [38, 48]], '#521d0c');
  body.poly([[38, 47], [46, 47], [48, 53], [42, 53]], '#3b1508');
  body.poly([[41, 52], [46, 52], [45, 57], [39, 57]], '#2c0f06');
  body.shadedRect(38, 56, 9, 4, '#334155', '#1e293b', '#090d16');
  body.line(42, 57, 42, 60, '#090d16', 1);

  // Bronze gladiator cingulum belt & studded crimson pteruges leather skirt
  body.shadedRect(19, 36, 26, 5, '#d97706', '#92400e', '#451a03');
  body.line(20, 37, 44, 37, '#fde047', 1);
  body.poly([[20, 41], [25, 41], [24, 48], [19, 47]], '#7f1d1d');
  body.poly([[27, 41], [37, 41], [36, 50], [28, 50]], '#991b1b');
  body.poly([[39, 41], [44, 41], [45, 47], [40, 48]], '#7f1d1d');
  body.line(28, 49, 36, 49, '#fbbf24', 1.2);
  body.oval(32, 38.5, 2.8, 2.4, '#facc15', '#fef08a', '#b45309'); // Bronze belt medallion

  // Towering hunched bull torso, sculpted pectoral fur & shaggy umber dorsal mane (upper)
  upper.poly([[18, 19], [46, 19], [44, 37], [20, 37]], '#6b2712');
  // Deeply shaded bull chest & shoulder musculature
  upper.oval(27, 26, 7.2, 5.4, '#7c3018', '#b45309', '#4c1a0a');
  upper.oval(37, 26, 6.8, 5.2, '#6b2712', '#9a3412', '#3b1508');
  upper.line(32, 23, 32, 33, '#3b1508', 1.5); // Sternum crease
  upper.rect(26, 31, 4, 4, '#7c3018');
  upper.rect(32, 31, 4, 4, '#5c2210');
  // Thick shaggy dark-umber neck hump & shoulder mane
  upper.poly([[22, 12], [35, 10], [45, 14], [48, 25], [38, 26], [24, 22]], '#2c1106');
  upper.line(26, 13, 34, 21, '#4c1a0a', 1.8);
  upper.line(34, 12, 42, 22, '#4c1a0a', 1.8);
  upper.line(39, 14, 46, 23, '#1c0a04', 1.6);

  // Battle-worn bronze gladiator pauldron + chained iron strap on right shoulder
  upper.oval(44, 23, 7, 5.8, '#b45309', '#fde047', '#5c2210');
  upper.line(38, 25, 50, 25, '#fef08a', 1.2);
  upper.line(41, 19, 46, 23, '#451a03', 1); // Battle scratch
  upper.line(21, 22, 42, 34, '#475569', 2.4); // Heavy iron chain across chest
  upper.set(27, 25, '#cbd5e1');
  upper.set(34, 29, '#cbd5e1');
  // Muscular right forearm & clenched hoof-fist
  upper.line(45, 27, 48, 37, '#5c2210', 5.2);
  upper.shadedRect(44, 33, 6, 5, '#b45309', '#78350f', '#451a03');
  upper.oval(47, 39, 3, 2.8, '#6b2712', '#9a3412', '#3b1508');

  // Massive forward-left bicep & bronze bracer gripping labrys haft
  upper.oval(19, 24, 5.6, 5, '#7c3018', '#b45309', '#4c1a0a');
  upper.line(18, 26, 14, 36, '#6b2712', 5.2);
  upper.line(17, 26, 14, 34, '#9a4220', 1.5);
  upper.shadedRect(12, 32, 6, 5, '#d97706', '#92400e', '#451a03');
  upper.line(13, 33, 17, 33, '#fde047', 1);

  // Anatomically sculpted Bull Head (facing left): broad skull, elongated dark muzzle, brass nose-ring & ridged horns
  upper.oval(28, 16, 6.8, 6.2, '#6b2712', '#9a4220', '#3b1508');
  // Pointed bovine ear behind horn
  upper.poly([[33, 14], [39, 13], [37, 17], [33, 17]], '#4c1a0a');
  // Elongated muscular snout & damp obsidian muzzle
  upper.poly([[16, 17], [26, 14], [27, 22], [17, 23]], '#521d0c');
  upper.poly([[15, 18], [19, 18], [20, 23], [16, 23]], '#1f1918'); // Dark damp nose leather
  upper.set(17, 20, '#090d16'); // Flared nostril
  upper.set(16, 19, '#57534e'); // Wet snout sheen
  // Gleaming heavy brass nose-ring hanging from septum
  upper.oval(17, 24, 2.6, 2.6, '#eab308', '#fef08a', '#92400e');
  upper.set(17, 24, '#0d0a18');
  // Sweeping bone-ridged ivory bull horns curving forward-upward to dark tips
  // Front-left horn (sweeping aggressively forward-up)
  upper.poly([[24, 12], [17, 9], [12, 5], [10, 1], [15, 3], [21, 7], [26, 10]], '#f5e6c8');
  upper.line(12, 3, 23, 10, '#ffffff', 1.2);
  upper.set(11, 2, '#3b2f2f'); // Dark horn tip
  upper.set(18, 8, '#a89274'); // Natural keratin ridge
  upper.set(21, 10, '#a89274');
  // Rear-right horn (sweeping majestically up-right)
  upper.poly([[32, 12], [40, 8], [45, 3], [48, 1], [45, 7], [39, 12], [33, 14]], '#e5cfa3');
  upper.line(46, 3, 34, 12, '#fef3c7', 1.2);
  upper.set(47, 2, '#3b2f2f');
  upper.set(37, 10, '#a89274');
  // Deep furrowed bull brow & blazing amber predator eye
  upper.line(20, 14, 26, 14, '#2c0f06', 1.6);
  upper.rect(21, 15, 3, 2, '#b45309');
  upper.set(22, 15, '#fef08a');

  // Main Weapon: Monumental Forged Steel & Bronze Double-Headed Labrys Greataxe
  weapon.oval(14, 36, 3, 2.8, '#6b2712', '#9a4220', '#3b1508');
  weapon.line(18, 56, 9, 8, '#5c2d16', 3.4);
  weapon.line(17, 55, 9, 9, '#92400e', 1.2);
  weapon.oval(18, 56, 2, 2, '#d97706', '#fde047', '#78350f'); // Bronze pommel cap
  // Front sweeping crescent blade (facing left)
  weapon.poly([[10, 10], [2, 6], [0, 17], [2, 29], [11, 24]], '#64748b');
  weapon.poly([[10, 12], [4, 9], [3, 26], [10, 22]], '#475569');
  weapon.line(2, 7, 0, 17, '#ffffff', 1.8);
  weapon.line(0, 17, 2, 28, '#e2e8f0', 1.8);
  weapon.line(6, 14, 6, 22, '#d97706', 1.2); // Bronze labyrinth inlay
  // Rear twin crescent blade
  weapon.poly([[12, 11], [20, 8], [22, 18], [20, 28], [12, 24]], '#475569');
  weapon.line(20, 9, 22, 18, '#cbd5e1', 1.4);
  weapon.line(22, 18, 20, 27, '#94a3b8', 1.4);
  // Ornate bronze labrys hub & top finial spike
  weapon.shadedRect(9, 13, 5, 9, '#d97706', '#92400e', '#451a03');
  weapon.poly([[9, 9], [11, 3], [13, 9]], '#cbd5e1');

  glow.set(22, 15, '#fef08a', false);

  return {
    gridSize: 64,
    backLayer: back.compile(INK),
    backPivot: [43, 41],
    backIdleAnim: 'tail',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [32, 38],
    weapon: weapon.compile(INK),
    weaponPivot: [14, 36],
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
