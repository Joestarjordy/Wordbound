import {
  AnimatedSpriteLayers,
  CompiledRect,
  PixelGrid,
  flattenSpriteLayers,
} from './pixelUtils';
import { buildBossYeti } from './snowEnemySprites';

export type BossSpriteKey =
  | 'boss_treant'
  | 'boss_ogre'
  | 'boss_lich'
  | 'boss_dragon'
  | 'boss_titan'
  | 'boss_deathknight'
  | 'boss_wyrm'
  | 'boss_phoenix'
  | 'boss_overlord'
  | 'boss_yeti';

const INK = '#0d0a18';

// 1. ELDERWOOD TREANT (Colossal ancient forest guardian with antler branches, heartwood core & Elderwood Staff)
function buildBossTreant(): AnimatedSpriteLayers {
  const back = new PixelGrid(64, 64);
  const body = new PixelGrid(64, 64);
  const upper = new PixelGrid(64, 64);
  const glow = new PixelGrid(64, 64);
  const weapon = new PixelGrid(64, 64);

  // Lush ancient canopy foliage & floating emerald forest wisps (back aura layer)
  back.oval(22, 13, 11, 7, '#166534', '#22c55e', '#14532d');
  back.oval(42, 12, 12, 7.5, '#15803d', '#4ade80', '#14532d');
  back.oval(32, 9, 10, 6.5, '#166534', '#4ade80', '#052e16');
  back.set(10, 22, '#86efac', false);
  back.set(53, 19, '#fef08a', false);
  back.set(48, 30, '#4ade80', false);

  // Planted gnarled oak root-legs & mossy ground claws
  body.poly([[18, 43], [28, 43], [24, 58], [13, 58]], '#451a03');
  body.poly([[36, 43], [46, 43], [51, 58], [39, 58]], '#3b2110');
  body.line(21, 44, 17, 57, '#78350f', 2);
  body.line(41, 44, 46, 57, '#78350f', 2);
  body.poly([[11, 56], [24, 56], [22, 59], [10, 59]], '#271206');
  body.poly([[40, 56], [54, 56], [55, 59], [41, 59]], '#271206');
  body.rect(16, 48, 7, 3, '#15803d');
  body.rect(41, 51, 6, 3, '#166534');

  // Towering cracked-bark torso, antler branches & glowing emerald heartwood core
  upper.poly([[18, 20], [46, 20], [44, 45], [20, 45]], '#57361d');
  upper.poly([[21, 21], [43, 21], [41, 44], [23, 44]], '#78350f');
  upper.dither(22, 22, 19, 21, '#451a03', 0);
  // Deep bark fissures
  upper.line(24, 24, 23, 42, '#271206', 1.5);
  upper.line(40, 24, 41, 42, '#271206', 1.5);
  // Antler-like twisted oak boughs rising from crown & shoulders
  upper.line(23, 21, 14, 7, '#57361d', 3.4);
  upper.line(14, 7, 19, 4, '#78350f', 2);
  upper.line(41, 21, 50, 7, '#451a03', 3.4);
  upper.line(50, 7, 45, 4, '#78350f', 2);
  // Heavy mossy shoulder burls
  upper.oval(18, 23, 6.2, 5, '#57361d', '#92400e', '#271206');
  upper.oval(46, 23, 6.4, 5.2, '#451a03', '#78350f', '#271206');
  upper.poly([[13, 19], [23, 19], [22, 23], [14, 23]], '#22c55e');
  upper.poly([[41, 19], [52, 19], [50, 23], [42, 23]], '#16a34a');
  // Carved ancient treant face & bearded moss
  upper.rect(24, 22, 14, 5, '#271206');
  upper.eye(26, 24, '#f59e0b', '#fef08a', INK, true);
  upper.eye(34, 24, '#f59e0b', '#fef08a', INK, true);
  upper.poly([[24, 27], [38, 27], [36, 32], [26, 32]], '#166534');
  // Luminous Heartwood Emerald Crystal Core in chest
  upper.poly([[32, 31], [37, 36], [32, 42], [27, 36]], '#15803d');
  upper.poly([[32, 32], [35, 36], [32, 40], [29, 36]], '#4ade80');
  upper.rect(31, 35, 2, 2, '#fef08a');
  // Gnarled branch arms
  upper.line(18, 26, 13, 36, '#57361d', 4.5);
  upper.line(46, 26, 52, 38, '#451a03', 4.5);

  // Main Weapon: Living-Root Runic Elderwood Staff (forward-left)
  weapon.oval(13, 36, 3, 2.8, '#78350f', '#92400e', '#271206');
  weapon.line(15, 56, 11, 16, '#451a03', 3);
  weapon.line(14, 55, 11, 17, '#92400e', 1.2);
  // Twisted root cradle holding glowing solar-nature orb
  weapon.line(11, 17, 6, 12, '#57361d', 2);
  weapon.line(11, 17, 16, 12, '#57361d', 2);
  weapon.oval(11, 13, 4.2, 4.2, '#22c55e', '#fef08a', '#15803d');
  weapon.set(11, 12, '#ffffff');

  glow.set(27, 24, '#fef08a', false);
  glow.set(35, 24, '#fef08a', false);
  glow.rect(31, 35, 2, 2, '#ffffff', false);
  glow.oval(11, 13, 2.5, 2.5, '#86efac', '#ffffff', '#22c55e', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [32, 14],
    backIdleAnim: 'aura',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [32, 44],
    glowLayer: glow.compile(),
    weapon: weapon.compile(INK),
    weaponPivot: [13, 36],
    weaponMotion: 'staff',
    spellTip: [11, 13],
    idleStyle: 'colossal',
  };
}

// 2. IRONJAW OGRE (Hulking war-scarred mountain brute with steel jaw-guard, beast pelt & Spiked War-Cleaver)
function buildBossOgre(): AnimatedSpriteLayers {
  const back = new PixelGrid(64, 64);
  const body = new PixelGrid(64, 64);
  const upper = new PixelGrid(64, 64);
  const glow = new PixelGrid(64, 64);
  const weapon = new PixelGrid(64, 64);
  const offhand = new PixelGrid(64, 64);

  // Tattered wolf-pelt war cape hanging behind shoulders
  back.poly([[36, 22], [49, 25], [55, 45], [47, 51], [41, 46], [35, 49]], '#451a03');
  back.line(41, 25, 51, 46, '#78350f', 2);
  back.dither(40, 27, 11, 18, '#271206', 0);

  // Heavy braced legs with bolted iron shin greaves & war-boots
  body.poly([[19, 43], [29, 43], [27, 57], [17, 57]], '#6b4c3b');
  body.poly([[35, 43], [45, 43], [48, 57], [37, 57]], '#5c3f30');
  body.shadedRect(16, 48, 11, 9, '#94a3b8', '#475569', '#1e293b');
  body.shadedRect(37, 48, 11, 9, '#94a3b8', '#475569', '#1e293b');
  body.rect(15, 55, 13, 4, '#1e293b');
  body.rect(37, 55, 13, 4, '#1e293b');
  // Spiked iron war-kilt & skull buckle
  body.poly([[18, 41], [46, 41], [47, 48], [17, 48]], '#7f1d1d');
  body.shadedRect(18, 40, 28, 4, '#64748b', '#334155', '#0f172a');
  body.oval(31, 42, 3.6, 3, '#e2e8f0', '#ffffff', '#64748b');

  // Hulking scarred muscular torso + chained iron war-pauldron + horned Ironjaw helm
  upper.oval(32, 31, 15.5, 12.5, '#8c6248', '#b58463', '#5c3f30');
  upper.line(23, 25, 36, 35, '#991b1b', 1.6); // Diagonal chest battle scar
  upper.line(21, 23, 42, 39, '#475569', 2.4); // Heavy iron chain bandolier
  upper.line(22, 23, 43, 39, '#cbd5e1', 1);
  // Massive bolted steel shoulder pauldron with spikes (right shoulder)
  upper.oval(45, 25, 6.8, 5.5, '#64748b', '#e2e8f0', '#1e293b');
  upper.poly([[45, 20], [49, 13], [50, 21]], '#cbd5e1');
  upper.poly([[50, 24], [57, 21], [51, 28]], '#94a3b8');
  // Left shoulder leather strap & muscular arm
  upper.oval(18, 26, 5.2, 4.6, '#8c6248', '#b58463', '#5c3f30');
  upper.line(17, 29, 13, 38, '#8c6248', 6);
  upper.line(46, 29, 51, 39, '#6b4c3b', 5.8);

  // Brutal Ogre Head with Bolted Iron Jaw-Guard & Horned War-Helm
  upper.oval(30, 17, 7.2, 6.8, '#8c6248', '#b58463', '#5c3f30');
  // Bolted Ironjaw face plate + jutting tusks
  upper.poly([[23, 18], [36, 18], [35, 24], [24, 24]], '#475569');
  upper.line(24, 19, 35, 19, '#cbd5e1', 1);
  upper.poly([[24, 18], [22, 14], [26, 18]], '#f8fafc'); // Left tusk
  upper.poly([[32, 18], [34, 14], [30, 18]], '#f8fafc'); // Right tusk
  // Spiked Iron War-Helm
  upper.poly([[23, 14], [26, 8], [35, 8], [38, 14]], '#334155');
  upper.line(25, 10, 36, 10, '#94a3b8', 1.2);
  upper.poly([[24, 11], [17, 6], [21, 13]], '#cbd5e1');
  upper.poly([[36, 11], [43, 6], [39, 13]], '#cbd5e1');
  upper.eye(25, 15, '#ef4444', '#fef08a');
  upper.eye(31, 15, '#ef4444', '#fef08a');

  // Main Weapon: Colossal Spiked Iron War-Cleaver / Club (forward-left)
  weapon.oval(13, 38, 3.4, 3.2, '#64748b', '#cbd5e1', '#1e293b');
  weapon.line(16, 46, 8, 13, '#451a03', 3.4);
  weapon.poly([[9, 26], [2, 18], [4, 7], [11, 10], [13, 24]], '#475569');
  weapon.line(2, 18, 4, 7, '#f8fafc', 1.6); // Razor cleaver edge
  weapon.poly([[11, 12], [17, 9], [12, 16]], '#cbd5e1'); // Back spike
  weapon.set(6, 14, '#991b1b'); // Blood-stained notch

  // Offhand: Spiked Iron Knuckle Gauntlet
  offhand.oval(51, 39, 4, 3.8, '#475569', '#cbd5e1', '#1e293b');
  offhand.set(55, 38, '#f8fafc');
  offhand.set(55, 41, '#f8fafc');

  glow.set(26, 15, '#fef08a', false);
  glow.set(32, 15, '#fef08a', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [42, 24],
    backIdleAnim: 'cape',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [32, 43],
    glowLayer: glow.compile(),
    weapon: weapon.compile(INK),
    weaponPivot: [13, 38],
    offhandWeapon: offhand.compile(INK),
    offhandPivot: [51, 39],
    weaponMotion: 'slash',
    idleStyle: 'colossal',
  };
}

// 3. BARROW LICH (Levitating undead archmage with crowned skull, phylactery lantern & Soulfire Scythe Staff)
function buildBossLich(): AnimatedSpriteLayers {
  const back = new PixelGrid(64, 64);
  const body = new PixelGrid(64, 64);
  const glow = new PixelGrid(64, 64);
  const weapon = new PixelGrid(64, 64);
  const offhand = new PixelGrid(64, 64);

  // Sweeping shredded imperial burial cloak & spectral wisps
  back.poly([[36, 20], [50, 24], [57, 48], [49, 55], [44, 48], [39, 55], [34, 42]], '#134e4a');
  back.line(42, 25, 53, 47, '#14b8a6', 1.5);
  back.line(38, 28, 45, 52, '#042f2e', 2);
  back.set(54, 18, '#2dd4bf', false);
  back.set(58, 32, '#5eead4', false);

  // Floating imperial necromancer robes fading into jagged phantom hem
  body.poly([[20, 24], [44, 24], [48, 52], [41, 57], [36, 51], [31, 58], [26, 51], [19, 56], [17, 46]], '#0f172a');
  body.poly([[23, 25], [41, 25], [43, 50], [32, 54], [21, 50]], '#1e1b4b');
  // Ornate gilded necromantic stole & exposed skeletal rib-armor
  body.poly([[27, 26], [37, 26], [36, 51], [28, 51]], '#0f766e');
  body.line(27, 27, 28, 50, '#d97706', 1.2);
  body.line(37, 27, 36, 50, '#d97706', 1.2);
  for (let ry = 29; ry <= 37; ry += 3) {
    body.line(27, ry, 37, ry, '#e2e8f0', 1.5);
  }
  // Spiked gothic bone-and-gold shoulder mantle
  body.poly([[15, 22], [49, 22], [46, 29], [18, 29]], '#334155');
  body.line(16, 23, 48, 23, '#fbbf24', 1.5);
  body.poly([[16, 22], [12, 16], [19, 20]], '#e2e8f0');
  body.poly([[48, 22], [52, 16], [45, 20]], '#e2e8f0');

  // Crowned Undead Lich Skull with Horned Gold Diadem & Blazing Soulfire Eyes
  body.oval(31, 16, 6.2, 6.5, '#e2e8f0', '#ffffff', '#94a3b8');
  body.rect(27, 20, 8, 4, '#cbd5e1');
  body.set(28, 21, '#090d16');
  body.set(30, 21, '#090d16');
  body.set(32, 21, '#090d16');
  body.set(34, 21, '#090d16');
  // Jagged Imperial Gold Lich Crown
  body.poly([[24, 12], [25, 5], [28, 10], [31, 3], [34, 10], [37, 5], [38, 12]], '#d97706');
  body.line(25, 11, 37, 11, '#fef08a', 1.2);
  body.set(31, 9, '#2dd4bf'); // Soul gem
  // Hollow sockets with blazing emerald-cyan flame
  body.rect(26, 14, 3, 3, '#020617');
  body.rect(32, 14, 3, 3, '#020617');
  body.set(27, 15, '#2dd4bf');
  body.set(33, 15, '#2dd4bf');
  // Draped arms
  body.line(20, 26, 13, 33, '#1e1b4b', 4);
  body.line(44, 26, 51, 33, '#1e1b4b', 4);

  // Main Weapon: Towering Skull-and-Soulfire Scythe Staff (forward-left)
  weapon.oval(13, 33, 2.5, 2.5, '#e2e8f0', '#ffffff', '#64748b');
  weapon.line(16, 56, 10, 12, '#334155', 2.6);
  weapon.line(15, 55, 10, 13, '#94a3b8', 1);
  // Sweeping ghostly crescent scythe blade
  weapon.poly([[10, 12], [2, 15], [1, 26], [6, 21], [12, 17]], '#cbd5e1');
  weapon.line(10, 12, 1, 26, '#2dd4bf', 1.6);
  // Mounted skull & soulfire flame atop staff
  weapon.oval(10, 11, 3.2, 3, '#e2e8f0', '#ffffff', '#64748b');
  weapon.oval(10, 7, 2.8, 3.2, '#14b8a6', '#ccfbf1', '#0f766e', false);

  // Offhand: Hovering Chained Soul-Phylactery Lantern
  offhand.oval(51, 33, 2.2, 2.2, '#cbd5e1', '#ffffff', '#64748b');
  offhand.line(51, 31, 51, 24, '#d97706', 1.4);
  offhand.poly([[47, 21], [51, 15], [55, 21], [51, 26]], '#14b8a6');
  offhand.rect(50, 19, 2, 3, '#ccfbf1');

  glow.set(27, 15, '#ccfbf1', false);
  glow.set(33, 15, '#ccfbf1', false);
  glow.oval(10, 8, 2.2, 2.5, '#5eead4', '#ffffff', '#14b8a6', false);
  glow.rect(50, 19, 2, 3, '#ffffff', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [39, 24],
    backIdleAnim: 'cape',
    body: body.compile(INK),
    glowLayer: glow.compile(),
    weapon: weapon.compile(INK),
    weaponPivot: [13, 33],
    offhandWeapon: offhand.compile(INK),
    offhandPivot: [51, 33],
    weaponMotion: 'staff',
    spellTip: [10, 9],
    idleStyle: 'hover',
  };
}

// 4. CINDERMAW DRAGON (Majestic winged volcanic dragon with flapping crimson wings, armored scales & magma throat)
function buildBossDragon(): AnimatedSpriteLayers {
  const back = new PixelGrid(64, 64);
  const body = new PixelGrid(64, 64);
  const upper = new PixelGrid(64, 64);
  const glow = new PixelGrid(64, 64);

  // Sweeping massive dragon wings (flapping back layer!)
  back.poly([[30, 28], [46, 5], [61, 12], [58, 28], [48, 25], [40, 34]], '#7f1d1d');
  back.line(30, 28, 46, 6, '#1e293b', 2.8);
  back.line(46, 6, 60, 12, '#334155', 2.2);
  back.line(46, 6, 56, 26, '#475569', 1.5);
  back.line(35, 29, 57, 17, '#ea580c', 1.4);
  back.line(37, 31, 52, 23, '#f97316', 1.2);
  // Secondary far wing peeking behind neck
  back.poly([[26, 26], [19, 9], [28, 12], [31, 24]], '#450a0a');
  back.line(26, 26, 19, 9, '#334155', 1.8);

  // Planted muscular dragon hindlegs, foreclaws & spiked sweeping tail
  body.poly([[40, 44], [52, 46], [62, 54], [58, 58], [44, 52]], '#7f1d1d');
  body.line(44, 45, 60, 54, '#f97316', 1.6); // Tail magma spine
  body.poly([[35, 43], [44, 43], [45, 57], [36, 57]], '#7f1d1d');
  body.poly([[20, 42], [29, 42], [26, 57], [17, 57]], '#991b1b');
  body.line(22, 44, 19, 56, '#dc2626', 1.4);
  // Razor ivory dragon talons
  body.set(16, 57, '#fef08a');
  body.set(21, 57, '#fef08a');
  body.set(35, 57, '#e2e8f0');

  // Heavy obsidian-and-crimson scaled dragon torso, golden belly plates & fierce horned skull
  upper.oval(33, 40, 13.5, 9.5, '#991b1b', '#dc2626', '#450a0a');
  upper.dither(24, 34, 18, 11, '#7f1d1d', 0);
  // Armored golden volcanic belly plates
  upper.poly([[20, 38], [32, 38], [35, 48], [22, 47]], '#d97706');
  upper.line(21, 41, 33, 41, '#92400e', 1.2);
  upper.line(22, 45, 34, 45, '#92400e', 1.2);
  // Muscular arched dragon neck with dorsal flame-spines
  upper.poly([[20, 38], [16, 21], [27, 20], [32, 35]], '#b91c1c');
  upper.line(25, 20, 32, 34, '#f97316', 2);
  // Fierce horned Dragon Head (facing left) with glowing magma jaws
  upper.oval(17, 21, 7.5, 5.8, '#b91c1c', '#ef4444', '#7f1d1d');
  // Swept obsidian great-horns
  upper.poly([[20, 16], [30, 8], [26, 18]], '#1e293b');
  upper.line(21, 15, 29, 9, '#94a3b8', 1.2);
  upper.poly([[16, 16], [23, 10], [20, 17]], '#334155');
  // Elongated volcanic snout & roaring molten jaw
  upper.poly([[11, 19], [4, 21], [5, 25], [15, 24]], '#991b1b');
  upper.line(5, 21, 12, 20, '#ef4444', 1);
  upper.poly([[6, 24], [16, 24], [14, 29], [7, 27]], '#ea580c');
  upper.line(8, 25, 13, 25, '#fef08a', 1.2);
  upper.set(7, 24, '#ffffff');
  upper.set(10, 24, '#ffffff');
  upper.set(13, 24, '#ffffff');
  upper.eye(13, 19, '#facc15', '#ffffff', INK, true);

  glow.set(14, 19, '#fef08a', false);
  glow.line(8, 26, 13, 26, '#fef08a', 1.2, false);
  glow.set(5, 24, '#f97316', false);
  glow.set(26, 42, '#fbbf24', false);
  glow.set(30, 38, '#f97316', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [33, 29],
    backIdleAnim: 'wing',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [32, 43],
    glowLayer: glow.compile(),
    weaponMotion: 'innate',
    spellTip: [6, 24],
    idleStyle: 'colossal',
  };
}

// 5. AEGIS RUNE TITAN (Colossal bronze-and-obsidian war golem with floating runestones & Runic Greathammer)
function buildBossTitan(): AnimatedSpriteLayers {
  const back = new PixelGrid(64, 64);
  const body = new PixelGrid(64, 64);
  const upper = new PixelGrid(64, 64);
  const glow = new PixelGrid(64, 64);
  const weapon = new PixelGrid(64, 64);

  // Floating celestial runestone halo behind shoulders
  back.poly([[14, 14], [18, 9], [21, 15], [17, 20]], '#475569');
  back.set(17, 14, '#38bdf8');
  back.poly([[44, 13], [49, 8], [51, 15], [46, 19]], '#475569');
  back.set(47, 13, '#38bdf8');
  back.poly([[30, 4], [34, 2], [36, 7], [32, 9]], '#64748b');
  back.set(33, 5, '#7dd3fc');

  // Massive pillared temple-stone legs with bronze knee-guards
  body.shadedRect(19, 41, 10, 17, '#64748b', '#475569', '#1e293b');
  body.shadedRect(35, 41, 10, 17, '#64748b', '#334155', '#0f172a');
  body.shadedRect(19, 46, 10, 4, '#fbbf24', '#d97706', '#78350f');
  body.shadedRect(35, 46, 10, 4, '#fbbf24', '#d97706', '#78350f');
  body.rect(17, 55, 13, 4, '#1e293b');
  body.rect(35, 55, 13, 4, '#1e293b');

  // Colossal beveled granite-and-bronze chestplate housing blazing arcane reactor core
  upper.poly([[16, 20], [48, 20], [45, 42], [19, 42]], '#475569');
  upper.poly([[19, 21], [45, 21], [42, 41], [22, 41]], '#64748b');
  upper.line(18, 21, 46, 21, '#fbbf24', 1.6);
  upper.line(20, 40, 44, 40, '#d97706', 1.5);
  // Towering bronze-trimmed bastion pauldrons
  upper.poly([[10, 18], [21, 15], [22, 28], [11, 29]], '#475569');
  upper.line(11, 18, 21, 16, '#fbbf24', 1.6);
  upper.poly([[43, 15], [54, 18], [53, 29], [42, 28]], '#334155');
  upper.line(43, 16, 53, 18, '#fbbf24', 1.6);
  // Crested celestial monolith war-helm
  upper.poly([[25, 11], [39, 11], [41, 21], [23, 21]], '#64748b');
  upper.line(26, 12, 38, 12, '#fef08a', 1.2);
  upper.rect(26, 15, 12, 3, '#090d16');
  upper.rect(27, 15, 10, 2, '#0284c7');
  upper.rect(29, 15, 6, 1, '#e0f2fe');
  // Blazing Cyan Arcane Reactor Core in chest
  upper.poly([[32, 24], [38, 30], [32, 37], [26, 30]], '#0c4a6e');
  upper.poly([[32, 25], [36, 30], [32, 35], [28, 30]], '#38bdf8');
  upper.rect(31, 29, 2, 2, '#ffffff');
  // Massive armored arms
  upper.line(16, 27, 13, 37, '#64748b', 5.5);
  upper.line(48, 27, 52, 40, '#475569', 5.5);

  // Main Weapon: Colossal Runic Greathammer (forward-left)
  weapon.oval(13, 37, 3.2, 3, '#94a3b8', '#e2e8f0', '#334155');
  weapon.line(15, 53, 11, 16, '#78350f', 3);
  weapon.shadedRect(3, 9, 17, 11, '#cbd5e1', '#475569', '#1e293b');
  weapon.line(3, 10, 19, 10, '#fbbf24', 1.4);
  weapon.line(3, 19, 19, 19, '#d97706', 1.4);
  weapon.poly([[11, 11], [14, 14], [11, 18], [8, 14]], '#38bdf8');
  weapon.rect(10, 13, 2, 2, '#ffffff');

  glow.rect(29, 15, 6, 1, '#ffffff', false);
  glow.rect(31, 29, 2, 2, '#ffffff', false);
  glow.rect(10, 13, 2, 2, '#e0f2fe', false);
  glow.set(17, 14, '#7dd3fc', false);
  glow.set(47, 13, '#7dd3fc', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [32, 12],
    backIdleAnim: 'halo',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [32, 42],
    glowLayer: glow.compile(),
    weapon: weapon.compile(INK),
    weaponPivot: [13, 37],
    weaponMotion: 'slash',
    spellTip: [11, 14],
    idleStyle: 'colossal',
  };
}

// 6. DREAD LORD KAELEN / DEATH KNIGHT (Gothic horned obsidian dreadplate, crimson cloak & Soulreaver Greatsword)
function buildBossDeathKnight(): AnimatedSpriteLayers {
  const back = new PixelGrid(64, 64);
  const body = new PixelGrid(64, 64);
  const upper = new PixelGrid(64, 64);
  const glow = new PixelGrid(64, 64);
  const weapon = new PixelGrid(64, 64);

  // Sweeping shredded blood-crimson war-cloak
  back.poly([[36, 20], [50, 24], [58, 51], [50, 56], [44, 51], [39, 56], [35, 42]], '#7f1d1d');
  back.line(42, 24, 54, 49, '#b91c1c', 1.6);
  back.line(39, 28, 46, 52, '#450a0a', 2);

  // Planted blackened-steel sabatons, greaves & gothic tassets
  body.poly([[20, 41], [29, 41], [27, 56], [19, 56]], '#1e293b');
  body.poly([[35, 41], [44, 41], [46, 56], [37, 56]], '#0f172a');
  body.line(23, 42, 22, 55, '#64748b', 1.4);
  body.line(40, 42, 42, 55, '#475569', 1.4);
  body.poly([[16, 55], [28, 55], [28, 59], [16, 59]], '#334155');
  body.poly([[36, 55], [49, 55], [49, 59], [36, 59]], '#334155');
  // Draped obsidian-and-violet rune tabard
  body.poly([[27, 40], [37, 40], [36, 53], [28, 53]], '#3b0764');
  body.line(27, 41, 28, 52, '#a855f7', 1);
  body.line(37, 41, 36, 52, '#a855f7', 1);

  // Imposing fluted obsidian dreadplate, jagged pauldrons & horned gothic crown-helm
  upper.poly([[18, 21], [46, 21], [43, 41], [21, 41]], '#1e293b');
  upper.poly([[21, 22], [43, 22], [40, 40], [24, 40]], '#334155');
  upper.line(23, 23, 24, 39, '#94a3b8', 1.2);
  upper.line(41, 23, 40, 39, '#0f172a', 1.4);
  // Glowing violet dread-sigil on chest
  upper.poly([[32, 25], [36, 30], [32, 36], [28, 30]], '#581c87');
  upper.line(32, 26, 32, 35, '#e879f9', 1.4);
  upper.line(29, 30, 35, 30, '#a855f7', 1.2);
  // Jagged spiked obsidian dread-pauldrons
  upper.poly([[12, 20], [22, 18], [23, 28], [13, 29]], '#334155');
  upper.poly([[13, 20], [9, 13], [17, 18]], '#64748b');
  upper.poly([[42, 18], [52, 20], [51, 29], [41, 28]], '#1e293b');
  upper.poly([[51, 20], [56, 13], [47, 18]], '#64748b');
  // Gothic Horned Dread-Helm with blazing crimson-violet visor
  upper.oval(31, 15, 6.2, 6.4, '#334155', '#94a3b8', '#0f172a');
  upper.poly([[26, 11], [17, 4], [22, 14]], '#475569');
  upper.line(18, 5, 25, 11, '#cbd5e1', 1);
  upper.poly([[36, 11], [45, 4], [40, 14]], '#475569');
  upper.line(44, 5, 37, 11, '#cbd5e1', 1);
  upper.rect(25, 14, 11, 3, '#020617');
  upper.set(27, 15, '#e879f9');
  upper.set(28, 15, '#ffffff');
  upper.set(33, 15, '#e879f9');
  // Armored sword arm
  upper.line(18, 26, 13, 36, '#334155', 4.5);
  upper.line(46, 26, 50, 38, '#1e293b', 4.5);

  // Main Weapon: Massive Violet-Veined Soulreaver Greatsword (angled menacingly up-left)
  weapon.oval(13, 36, 2.8, 2.8, '#475569', '#cbd5e1', '#0f172a');
  weapon.line(17, 41, 12, 35, '#1e1b4b', 2.4);
  weapon.line(8, 37, 18, 31, '#64748b', 2.6); // Jagged winged crossguard
  weapon.set(13, 34, '#a855f7');
  weapon.poly([[12, 34], [2, 12], [2, 6], [6, 9], [16, 32]], '#475569');
  weapon.line(12, 34, 2, 6, '#e2e8f0', 1.4);
  weapon.line(13, 32, 4, 10, '#a855f7', 1.6); // Glowing soul-rune fuller

  glow.set(28, 15, '#ffffff', false);
  glow.set(33, 15, '#f0abfc', false);
  glow.line(11, 27, 5, 13, '#e879f9', 1, false);
  glow.set(32, 30, '#fae8ff', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [40, 23],
    backIdleAnim: 'cape',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [32, 41],
    glowLayer: glow.compile(),
    weapon: weapon.compile(INK),
    weaponPivot: [13, 36],
    weaponMotion: 'slash',
    spellTip: [5, 11],
    idleStyle: 'colossal',
  };
}

// 7. ASTRAL VOID WYRM (Ethereal serpentine cosmic dragon hovering in starlight S-coils with crystalline fins)
function buildBossWyrm(): AnimatedSpriteLayers {
  const back = new PixelGrid(64, 64);
  const body = new PixelGrid(64, 64);
  const upper = new PixelGrid(64, 64);
  const glow = new PixelGrid(64, 64);

  // Shimmering crystalline astral dorsal fins & stardust wings (flapping/pulsing back layer)
  back.poly([[28, 24], [43, 8], [52, 16], [42, 28]], '#0369a1');
  back.line(31, 23, 44, 10, '#7dd3fc', 1.6);
  back.poly([[39, 36], [56, 26], [60, 38], [46, 44]], '#1d4ed8');
  back.line(42, 36, 56, 28, '#38bdf8', 1.4);
  back.set(53, 12, '#e0f2fe', false);
  back.set(16, 10, '#7dd3fc', false);
  back.set(58, 48, '#38bdf8', false);

  // Coiling serpentine midnight-indigo astral body hovering smoothly
  body.line(21, 25, 36, 33, '#1e3a8a', 9.5);
  body.line(36, 33, 24, 46, '#1e1b4b', 9);
  body.line(24, 46, 46, 52, '#1e3a8a', 7.5);
  body.line(46, 52, 57, 45, '#312e81', 4.5);
  // Shimmering cyan belly scales along coils
  body.line(22, 27, 34, 34, '#38bdf8', 2.2);
  body.line(34, 35, 25, 45, '#06b6d4', 2);
  body.line(26, 48, 45, 53, '#38bdf8', 1.8);
  // Starlight speckles inside cosmic hide
  body.set(31, 31, '#e0f2fe');
  body.set(27, 42, '#7dd3fc');
  body.set(38, 49, '#ffffff');

  // Sleek horned cosmic serpent head with crystalline mane (facing left)
  upper.oval(18, 20, 8, 6, '#1e3a8a', '#3b82f6', '#0f172a');
  // Swept crystalline starlight horns
  upper.poly([[21, 15], [32, 7], [27, 17]], '#06b6d4');
  upper.line(22, 14, 31, 8, '#e0f2fe', 1.2);
  upper.poly([[17, 15], [24, 9], [21, 16]], '#38bdf8');
  // Elongated cosmic snout & luminous astral jaw
  upper.poly([[12, 18], [5, 20], [7, 24], [15, 24]], '#1e3a8a');
  upper.poly([[8, 22], [15, 22], [14, 26], [8, 25]], '#0284c7');
  upper.set(8, 22, '#ffffff');
  upper.set(11, 22, '#ffffff');
  upper.eye(14, 18, '#22d3ee', '#ffffff', INK, true);

  glow.set(15, 18, '#ffffff', false);
  glow.set(9, 23, '#cffafe', false);
  glow.set(31, 31, '#ffffff', false);
  glow.set(38, 49, '#7dd3fc', false);
  glow.set(44, 12, '#e0f2fe', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [34, 28],
    backIdleAnim: 'wing',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [22, 25],
    glowLayer: glow.compile(),
    weaponMotion: 'innate',
    spellTip: [7, 21],
    idleStyle: 'hover',
  };
}

// 8. SOLARIS PHOENIX (Radiant mythical firebird hovering aloft with blazing solar wings & golden tail plumes)
function buildBossPhoenix(): AnimatedSpriteLayers {
  const back = new PixelGrid(64, 64);
  const body = new PixelGrid(64, 64);
  const glow = new PixelGrid(64, 64);

  // Sweeping multi-layered blazing solar fire wings (flapping back layer!)
  // Right grand solar wing
  back.poly([[34, 28], [50, 5], [62, 13], [59, 28], [49, 34], [38, 33]], '#dc2626');
  back.poly([[36, 27], [50, 9], [59, 16], [53, 27], [40, 30]], '#f97316');
  back.line(38, 26, 53, 12, '#fef08a', 2);
  back.line(42, 28, 56, 21, '#facc15', 1.6);
  // Left grand solar wing sweeping up-left
  back.poly([[26, 26], [12, 6], [3, 15], [8, 28], [18, 32], [26, 30]], '#b91c1c');
  back.poly([[25, 26], [13, 10], [7, 18], [15, 27], [24, 28]], '#ea580c');
  back.line(23, 25, 11, 13, '#fef08a', 1.8);
  back.line(21, 27, 9, 22, '#facc15', 1.4);

  // Streaming molten golden-crimson phoenix tail plumes
  body.poly([[32, 37], [48, 49], [57, 57], [45, 55], [35, 45]], '#dc2626');
  body.line(34, 39, 53, 55, '#facc15', 2);
  body.poly([[30, 39], [38, 55], [31, 59], [26, 44]], '#ea580c');
  body.line(30, 41, 33, 57, '#fef08a', 1.5);

  // Sculpted armored crimson-and-gold phoenix body & curved golden talons
  body.oval(29, 31, 8.5, 9.5, '#dc2626', '#f97316', '#991b1b');
  body.poly([[24, 27], [34, 27], [32, 37], [26, 37]], '#f59e0b');
  body.line(29, 28, 29, 36, '#fef08a', 1.6);
  // Golden talons
  body.line(25, 40, 21, 47, '#facc15', 2.2);
  body.line(31, 40, 29, 47, '#eab308', 2.2);

  // Noble hawk-like Phoenix Head with blazing triple solar crown crest
  body.oval(24, 19, 6.2, 5.5, '#ea580c', '#fbbf24', '#991b1b');
  body.poly([[24, 14], [34, 7], [30, 16]], '#facc15');
  body.poly([[22, 14], [28, 5], [26, 15]], '#fef08a');
  // Curved golden beak facing left
  body.poly([[18, 18], [11, 20], [16, 23], [20, 22]], '#facc15');
  body.line(12, 20, 18, 19, '#ffffff', 1);
  body.eye(20, 18, '#fef08a', '#ffffff', INK, true);

  glow.set(21, 18, '#ffffff', false);
  glow.oval(29, 31, 3, 3.5, '#fef08a', '#ffffff', '#f59e0b', false);
  glow.set(52, 13, '#ffffff', false);
  glow.set(12, 13, '#ffffff', false);
  glow.set(53, 55, '#fef08a', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [30, 28],
    backIdleAnim: 'wing',
    body: body.compile(INK),
    glowLayer: glow.compile(),
    weaponMotion: 'innate',
    spellTip: [11, 21],
    idleStyle: 'hover',
  };
}

// 9. ARCHON VEXALOR / OVERLORD (Supreme final boss with imperial gilded dreadplate, crimson halo, Forbidden Grimoire & Astral Halberd)
function buildBossOverlord(): AnimatedSpriteLayers {
  const back = new PixelGrid(64, 64);
  const body = new PixelGrid(64, 64);
  const glow = new PixelGrid(64, 64);
  const weapon = new PixelGrid(64, 64);
  const offhand = new PixelGrid(64, 64);

  // Floating Spiked Crimson-Gold Imperial Halo + shredded sovereign mantle (back halo layer)
  for (let a = 0; a < 12; a++) {
    const rad = (a * Math.PI) / 6;
    const x1 = 32 + Math.cos(rad) * 14;
    const y1 = 21 + Math.sin(rad) * 14;
    const x2 = 32 + Math.cos(rad) * 19;
    const y2 = 21 + Math.sin(rad) * 19;
    back.line(x1, y1, x2, y2, a % 2 === 0 ? '#fbbf24' : '#e11d48', 1.8, false);
  }
  back.poly([[36, 22], [52, 26], [59, 52], [49, 58], [43, 51], [37, 57]], '#4c0519');
  back.line(43, 27, 54, 51, '#be123c', 1.6);
  back.line(39, 31, 46, 54, '#fbbf24', 1);

  // Hovering Imperial Obsidian-and-Crimson Plate Armor + Sovereign Tabard
  body.poly([[20, 24], [44, 24], [47, 53], [40, 58], [32, 53], [24, 58], [18, 52]], '#0f172a');
  body.poly([[23, 25], [41, 25], [42, 48], [32, 52], [22, 48]], '#1e1b4b');
  // Gilded imperial cuirass & crimson sovereign stole
  body.poly([[22, 23], [42, 23], [39, 39], [25, 39]], '#1e293b');
  body.poly([[28, 24], [36, 24], [35, 51], [29, 51]], '#9f1239');
  body.line(28, 25, 29, 50, '#fbbf24', 1.2);
  body.line(36, 25, 35, 50, '#fbbf24', 1.2);
  // Glowing golden-crimson chest lexicon core
  body.poly([[32, 27], [36, 31], [32, 36], [28, 31]], '#f43f5e');
  body.rect(31, 30, 2, 2, '#fef08a');
  // Towering winged sovereign pauldrons
  body.poly([[12, 20], [23, 19], [24, 29], [14, 29]], '#334155');
  body.line(13, 20, 23, 20, '#fbbf24', 1.6);
  body.poly([[41, 19], [52, 20], [50, 29], [40, 29]], '#1e293b');
  body.line(41, 20, 51, 20, '#fbbf24', 1.6);

  // Sovereign Horned Crown-Helm + Blazing Imperial Eyes
  body.oval(32, 15, 6.2, 6.2, '#1e293b', '#64748b', '#090d16');
  // Swept imperial obsidian-gold crown spikes
  body.poly([[26, 11], [19, 3], [24, 13]], '#d97706');
  body.poly([[38, 11], [45, 3], [40, 13]], '#d97706');
  body.poly([[29, 10], [32, 2], [35, 10]], '#fbbf24');
  body.rect(26, 14, 12, 3, '#020617');
  body.set(28, 15, '#f43f5e');
  body.set(29, 15, '#fef08a');
  body.set(34, 15, '#f43f5e');
  body.set(35, 15, '#fef08a');
  // Armored arms
  body.line(19, 26, 13, 33, '#334155', 4);
  body.line(45, 26, 51, 32, '#1e293b', 4);

  // Main Weapon: Colossal Twin-Crescent Astral Halberd-Staff (forward-left)
  weapon.oval(13, 33, 2.6, 2.6, '#64748b', '#e2e8f0', '#0f172a');
  weapon.line(16, 58, 10, 9, '#334155', 2.8);
  weapon.line(15, 57, 10, 10, '#fbbf24', 1.1);
  // Twin crimson-edged crescent halberd blades
  weapon.poly([[10, 10], [2, 13], [2, 23], [7, 18], [11, 15]], '#e2e8f0');
  weapon.line(10, 10, 2, 23, '#f43f5e', 1.5);
  weapon.poly([[11, 10], [17, 13], [16, 20], [11, 15]], '#94a3b8');
  weapon.oval(10, 8, 3.2, 3.2, '#e11d48', '#fef08a', '#881337');

  // Offhand: Levitating Open Forbidden Lexicon Grimoire
  offhand.oval(51, 32, 2.4, 2.4, '#475569', '#cbd5e1', '#0f172a');
  offhand.poly([[45, 22], [51, 24], [51, 16], [45, 15]], '#fef3c7');
  offhand.poly([[51, 24], [58, 22], [58, 15], [51, 16]], '#fde68a');
  offhand.line(45, 23, 58, 23, '#9f1239', 1.6);
  offhand.set(48, 18, '#e11d48');
  offhand.set(54, 18, '#a855f7');

  glow.set(29, 15, '#ffffff', false);
  glow.set(35, 15, '#ffffff', false);
  glow.rect(31, 30, 2, 2, '#ffffff', false);
  glow.oval(10, 8, 2, 2, '#fef08a', '#ffffff', '#f43f5e', false);
  glow.set(51, 19, '#fbbf24', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [32, 21],
    backIdleAnim: 'halo',
    body: body.compile(INK),
    glowLayer: glow.compile(),
    weapon: weapon.compile(INK),
    weaponPivot: [13, 33],
    offhandWeapon: offhand.compile(INK),
    offhandPivot: [51, 32],
    weaponMotion: 'staff',
    spellTip: [10, 8],
    idleStyle: 'hover',
  };
}

export const BOSS_ENEMY_LAYERS: Record<BossSpriteKey, AnimatedSpriteLayers> = {
  boss_treant: buildBossTreant(),
  boss_ogre: buildBossOgre(),
  boss_lich: buildBossLich(),
  boss_dragon: buildBossDragon(),
  boss_titan: buildBossTitan(),
  boss_deathknight: buildBossDeathKnight(),
  boss_wyrm: buildBossWyrm(),
  boss_phoenix: buildBossPhoenix(),
  boss_overlord: buildBossOverlord(),
  boss_yeti: buildBossYeti(),
};

export const BOSS_ENEMY_SPRITES: Record<BossSpriteKey, CompiledRect[]> = {
  boss_treant: flattenSpriteLayers(BOSS_ENEMY_LAYERS.boss_treant),
  boss_ogre: flattenSpriteLayers(BOSS_ENEMY_LAYERS.boss_ogre),
  boss_lich: flattenSpriteLayers(BOSS_ENEMY_LAYERS.boss_lich),
  boss_dragon: flattenSpriteLayers(BOSS_ENEMY_LAYERS.boss_dragon),
  boss_titan: flattenSpriteLayers(BOSS_ENEMY_LAYERS.boss_titan),
  boss_deathknight: flattenSpriteLayers(BOSS_ENEMY_LAYERS.boss_deathknight),
  boss_wyrm: flattenSpriteLayers(BOSS_ENEMY_LAYERS.boss_wyrm),
  boss_phoenix: flattenSpriteLayers(BOSS_ENEMY_LAYERS.boss_phoenix),
  boss_overlord: flattenSpriteLayers(BOSS_ENEMY_LAYERS.boss_overlord),
  boss_yeti: flattenSpriteLayers(BOSS_ENEMY_LAYERS.boss_yeti),
};
