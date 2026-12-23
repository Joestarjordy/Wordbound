import {
  AnimatedSpriteLayers,
  CompiledRect,
  PixelGrid,
  flattenSpriteLayers,
} from './pixelUtils';

export type CommonSpriteKey =
  | 'goblin'
  | 'bandit'
  | 'skeleton'
  | 'slime'
  | 'wolf'
  | 'harpy'
  | 'golem'
  | 'mushroom'
  | 'imp'
  | 'mimic'
  | 'wraith'
  | 'drake'
  | 'cultist';

const INK = '#0d0a18';

// 1. GOBLIN SCOUT (Hunched dark-fantasy raider with iron pauldron, serrated dagger & hooked offhand knife)
function buildGoblin(): AnimatedSpriteLayers {
  const back = new PixelGrid(48, 48);
  const body = new PixelGrid(48, 48);
  const upper = new PixelGrid(48, 48);
  const glow = new PixelGrid(48, 48);
  const weapon = new PixelGrid(48, 48);
  const offhand = new PixelGrid(48, 48);

  // Back tattered crimson scarf trailing right
  back.poly([[27, 20], [36, 19], [40, 24], [35, 28], [28, 25]], '#991b1b');
  back.line(29, 21, 38, 23, '#dc2626', 1.2);
  back.line(30, 24, 36, 26, '#450a0a', 1);

  // Planted digitigrade legs & wrapped leather boots
  body.poly([[18, 33], [23, 33], [21, 42], [17, 42]], '#3f6212');
  body.poly([[27, 33], [32, 33], [33, 42], [28, 42]], '#4d7c0f');
  body.shadedRect(16, 38, 6, 5, '#78350f', '#451a03', '#271206');
  body.shadedRect(28, 38, 6, 5, '#92400e', '#78350f', '#451a03');
  body.line(17, 39, 21, 39, '#b45309', 1);
  body.line(29, 39, 33, 39, '#d97706', 1);

  // Hunched muscular torso in scavenged studded leather + leather bandolier + iron pauldron
  upper.poly([[17, 21], [31, 21], [32, 34], [18, 34]], '#57361d');
  upper.poly([[19, 22], [29, 22], [30, 33], [20, 33]], '#78350f');
  upper.line(18, 22, 30, 32, '#451a03', 2); // Diagonal strap
  upper.set(22, 25, '#fbbf24');
  upper.set(26, 28, '#cbd5e1');
  upper.shadedRect(18, 31, 14, 3, '#334155', '#1e293b', '#0f172a');
  upper.rect(22, 31, 3, 3, '#d97706');
  // Scavenged bolted iron shoulder pauldron
  upper.oval(29, 22, 4.2, 3.2, '#64748b', '#cbd5e1', '#1e293b');
  upper.set(30, 21, '#f8fafc');
  upper.line(26, 23, 32, 23, '#334155', 1);

  // Fierce scarred goblin head (facing left) with long notched ears & battle hood
  upper.poly([[26, 13], [38, 10], [34, 17], [26, 17]], '#4d7c0f'); // Rear swept ear
  upper.line(28, 14, 36, 12, '#84cc16', 1);
  upper.oval(22, 16, 6.2, 5.4, '#4d7c0f', '#84cc16', '#365314');
  upper.poly([[15, 16], [9, 13], [12, 18], [16, 18]], '#65a30d'); // Front swept ear
  // Pointed hooked goblin nose & snarl with tusks
  upper.poly([[16, 16], [12, 18], [16, 19]], '#84cc16');
  upper.rect(16, 19, 6, 2, '#1c1917');
  upper.set(17, 19, '#f8fafc');
  upper.set(20, 19, '#f8fafc');
  // Dark cowl band & brow ridge
  upper.poly([[17, 11], [28, 11], [29, 14], [16, 14]], '#7f1d1d');
  upper.line(18, 12, 27, 12, '#b91c1c', 1);
  upper.eye(17, 15, '#f59e0b', '#fef08a');
  upper.eye(22, 15, '#f59e0b', '#fef08a');
  glow.set(18, 15, '#fef08a', false);
  glow.set(23, 15, '#fef08a', false);

  // Arms
  upper.line(18, 23, 14, 29, '#65a30d', 3);
  upper.line(29, 24, 34, 29, '#4d7c0f', 2.8);

  // Main Hand: Jagged Serrated Bone-Steel Raider Dagger (left-facing)
  weapon.oval(14, 29, 2, 2, '#65a30d', '#a3e635', '#365314');
  weapon.line(15, 31, 13, 27, '#78350f', 2);
  weapon.line(11, 28, 16, 26, '#d97706', 1.6);
  weapon.poly([[13, 27], [4, 17], [6, 15], [14, 24]], '#cbd5e1');
  weapon.line(13, 27, 4, 17, '#ffffff', 1);
  weapon.line(14, 24, 6, 15, '#475569', 1);
  weapon.set(7, 20, '#991b1b'); // Crimson notch glint

  // Offhand: Hooked Hunting Knife
  offhand.oval(34, 29, 1.8, 1.8, '#4d7c0f', '#84cc16', '#365314');
  offhand.poly([[34, 29], [41, 25], [40, 29], [34, 32]], '#94a3b8');
  offhand.line(35, 28, 41, 25, '#f8fafc', 1);

  return {
    backLayer: back.compile(INK),
    backPivot: [28, 22],
    backIdleAnim: 'cape',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [24, 33],
    glowLayer: glow.compile(),
    weapon: weapon.compile(INK),
    weaponPivot: [14, 29],
    offhandWeapon: offhand.compile(INK),
    offhandPivot: [34, 29],
    weaponMotion: 'slash',
    idleStyle: 'breathe',
  };
}

// 2. SHADOW BANDIT (Grim hooded highwayman assassin with crimson mask, curved scimitar & stiletto)
function buildBandit(): AnimatedSpriteLayers {
  const back = new PixelGrid(48, 48);
  const body = new PixelGrid(48, 48);
  const upper = new PixelGrid(48, 48);
  const glow = new PixelGrid(48, 48);
  const weapon = new PixelGrid(48, 48);
  const offhand = new PixelGrid(48, 48);

  // Billowing dark charcoal assassin cloak (back)
  back.poly([[27, 17], [36, 20], [41, 35], [36, 42], [29, 39], [25, 29]], '#1e293b');
  back.line(31, 20, 38, 39, '#0f172a', 1.8);
  back.line(34, 22, 39, 36, '#334155', 1.1);
  back.line(30, 40, 39, 41, '#7f1d1d', 1);

  // Grounded agile boots & dark breeches
  body.poly([[18, 31], [23, 31], [21, 42], [16, 42]], '#1e293b');
  body.poly([[26, 31], [31, 31], [33, 42], [28, 42]], '#334155');
  body.shadedRect(15, 37, 6, 6, '#57361d', '#3b2110', '#1c1917');
  body.shadedRect(28, 37, 6, 6, '#78350f', '#451a03', '#1c1917');
  body.line(16, 38, 20, 38, '#94a3b8', 1);
  body.line(29, 38, 33, 38, '#cbd5e1', 1);

  // Studded leather brigandine vest, belts, shoulder mantle
  upper.poly([[18, 19], [30, 19], [31, 32], [18, 32]], '#334155');
  upper.poly([[20, 20], [28, 20], [29, 31], [20, 31]], '#475569');
  upper.dither(20, 21, 8, 9, '#1e293b', 0);
  // Crossed leather straps & silver buckles
  upper.line(19, 20, 29, 30, '#78350f', 2);
  upper.line(29, 20, 19, 30, '#451a03', 1.6);
  upper.rect(23, 24, 2, 2, '#e2e8f0');
  upper.shadedRect(18, 29, 13, 3, '#78350f', '#451a03', '#1c1917');
  upper.rect(22, 29, 3, 3, '#fbbf24');
  // Steel-trimmed rogue shoulder guards
  upper.oval(29, 20, 3.8, 2.8, '#475569', '#cbd5e1', '#0f172a');
  upper.oval(18, 20, 3.4, 2.6, '#334155', '#94a3b8', '#0f172a');

  // Deep shadow assassin hood + crimson face-wrap mask
  upper.poly([[16, 17], [18, 8], [25, 7], [30, 11], [29, 18]], '#1e293b');
  upper.line(18, 9, 26, 8, '#475569', 1.2);
  upper.oval(22, 14, 4.4, 4.2, '#090d16');
  // Crimson bandana mask over lower face
  upper.poly([[17, 15], [26, 15], [25, 19], [18, 19]], '#991b1b');
  upper.line(18, 16, 25, 16, '#ef4444', 1);
  // Sharp narrowed rogue eyes
  upper.eye(18, 13, '#f8fafc', '#ffffff');
  upper.eye(23, 13, '#f8fafc', '#ffffff');
  glow.set(19, 13, '#fef08a', false);
  glow.set(24, 13, '#fef08a', false);

  // Arms with leather vambraces
  upper.line(17, 21, 13, 27, '#334155', 3);
  upper.line(29, 21, 34, 27, '#1e293b', 2.8);

  // Main Hand: Sweeping Curved Assassin Scimitar
  weapon.oval(13, 27, 2, 1.9, '#451a03', '#78350f', '#1c1917');
  weapon.line(15, 29, 12, 26, '#92400e', 1.8);
  weapon.line(10, 27, 15, 25, '#fbbf24', 1.5);
  weapon.poly([[12, 26], [5, 18], [3, 10], [7, 11], [9, 17], [14, 24]], '#cbd5e1');
  weapon.line(12, 26, 3, 10, '#ffffff', 1);
  weapon.line(14, 24, 7, 11, '#475569', 1);

  // Offhand: Gleaming Throwing Stiletto
  offhand.oval(34, 27, 1.8, 1.8, '#451a03', '#78350f', '#1c1917');
  offhand.line(34, 27, 42, 22, '#e2e8f0', 1.6);
  offhand.line(35, 27, 42, 22, '#ffffff', 1);

  return {
    backLayer: back.compile(INK),
    backPivot: [28, 19],
    backIdleAnim: 'cape',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [24, 31],
    glowLayer: glow.compile(),
    weapon: weapon.compile(INK),
    weaponPivot: [13, 27],
    offhandWeapon: offhand.compile(INK),
    offhandPivot: [34, 27],
    weaponMotion: 'slash',
    idleStyle: 'breathe',
  };
}

// 3. RISEN SKELETON (Armored undead vanguard with horned cracked helm, tattered cloak, broadsword & buckler)
function buildSkeleton(): AnimatedSpriteLayers {
  const back = new PixelGrid(48, 48);
  const body = new PixelGrid(48, 48);
  const upper = new PixelGrid(48, 48);
  const glow = new PixelGrid(48, 48);
  const weapon = new PixelGrid(48, 48);
  const offhand = new PixelGrid(48, 48);

  // Shredded midnight-indigo grave cloak
  back.poly([[27, 18], [35, 21], [39, 36], [34, 41], [31, 37], [28, 41], [25, 31]], '#1e1b4b');
  back.line(31, 21, 36, 38, '#312e81', 1.2);
  back.line(28, 24, 31, 39, '#0f172a', 1.4);

  // Skeletal legs with weathered shin greaves & iron sabatons
  body.line(20, 31, 18, 41, '#cbd5e1', 2.4);
  body.line(28, 31, 30, 41, '#e2e8f0', 2.4);
  body.oval(19, 36, 1.8, 1.8, '#94a3b8', '#f1f5f9', '#475569');
  body.oval(29, 36, 1.8, 1.8, '#94a3b8', '#f1f5f9', '#475569');
  body.poly([[15, 41], [22, 41], [22, 43], [15, 43]], '#475569');
  body.poly([[27, 41], [34, 41], [34, 43], [27, 43]], '#64748b');
  // Pelvis & tattered crimson-slate loincloth
  body.rect(19, 29, 10, 3, '#cbd5e1');
  body.poly([[21, 31], [27, 31], [26, 38], [22, 37]], '#4c1d95');
  body.line(22, 32, 22, 37, '#94a3b8', 1);

  // Articulated Spine & Ribcage with corroded iron pauldrons
  upper.line(24, 18, 24, 30, '#e2e8f0', 2.2);
  for (let ry = 20; ry <= 27; ry += 2.5) {
    upper.line(19, ry, 29, ry, '#f1f5f9', 1.4);
    upper.line(20, ry + 1, 28, ry + 1, '#64748b', 0.9);
  }
  // Rusted iron pauldrons with battle cracks
  upper.oval(18, 20, 3.8, 3, '#475569', '#94a3b8', '#1e293b');
  upper.oval(30, 20, 4, 3.2, '#64748b', '#cbd5e1', '#1e293b');
  upper.set(30, 19, '#d97706'); // Rusted rivet

  // Grim Skull under Cracked Horned Iron Helm
  upper.oval(23, 13, 5.2, 5.2, '#e2e8f0', '#ffffff', '#94a3b8');
  upper.rect(19, 16, 7, 3, '#cbd5e1');
  upper.set(20, 17, '#0f172a');
  upper.set(22, 17, '#0f172a');
  upper.set(24, 17, '#0f172a');
  // Cracked iron war-helm cap + curved bone/iron horns
  upper.poly([[18, 11], [20, 7], [27, 7], [29, 11]], '#475569');
  upper.line(19, 9, 28, 9, '#94a3b8', 1);
  upper.poly([[19, 9], [14, 5], [16, 11]], '#cbd5e1');
  upper.poly([[28, 9], [33, 5], [31, 11]], '#cbd5e1');
  // Hollow eye sockets with spectral cyan embers
  upper.rect(19, 12, 2, 2, '#090d16');
  upper.rect(24, 12, 2, 2, '#090d16');
  upper.set(19, 12, '#22d3ee');
  upper.set(24, 12, '#22d3ee');
  glow.set(19, 12, '#67e8f9', false);
  glow.set(24, 12, '#67e8f9', false);

  // Skeletal arms
  upper.line(18, 21, 13, 27, '#e2e8f0', 2);
  upper.line(30, 21, 34, 27, '#cbd5e1', 2);

  // Main Hand: Notched Ancient Steel Broadsword
  weapon.oval(13, 27, 1.8, 1.8, '#e2e8f0', '#ffffff', '#64748b');
  weapon.line(15, 29, 12, 26, '#78350f', 1.8);
  weapon.line(10, 28, 15, 24, '#94a3b8', 1.8);
  weapon.poly([[12, 26], [3, 12], [4, 9], [7, 11], [14, 24]], '#cbd5e1');
  weapon.line(12, 26, 4, 9, '#ffffff', 1);
  weapon.set(7, 15, '#1e293b'); // Battle notch

  // Offhand: Splintered Iron-Rimmed Round Buckler
  offhand.oval(34, 27, 5, 6.2, '#64748b', '#cbd5e1', '#1e293b');
  offhand.oval(34, 27, 3.6, 4.6, '#78350f', '#92400e', '#451a03');
  offhand.oval(34, 27, 1.5, 1.8, '#cbd5e1', '#ffffff', '#475569');

  return {
    backLayer: back.compile(INK),
    backPivot: [28, 19],
    backIdleAnim: 'cape',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [24, 30],
    glowLayer: glow.compile(),
    weapon: weapon.compile(INK),
    weaponPivot: [13, 27],
    offhandWeapon: offhand.compile(INK),
    offhandPivot: [34, 27],
    weaponMotion: 'slash',
    idleStyle: 'breathe',
  };
}

// 4. VENOMOUS SLIME (Alchemical translucent abyssal ooze with suspended skull, glowing core & toxic bubbles)
function buildSlime(): AnimatedSpriteLayers {
  const back = new PixelGrid(48, 48);
  const body = new PixelGrid(48, 48);
  const glow = new PixelGrid(48, 48);

  // Floating toxic vapor droplets & bubbles
  back.oval(11, 17, 1.8, 1.8, '#a855f7', '#f5d0fe', '#581c87', false);
  back.oval(37, 15, 1.6, 1.6, '#c084fc', '#fae8ff', '#6b21a8', false);
  back.set(23, 11, '#e879f9', false);
  back.set(32, 11, '#a855f7', false);

  // Spread viscous base puddle + dripping tendrils
  body.oval(24, 39, 18.5, 4.5, '#3b0764', '#581c87', '#1e1b4b');
  body.oval(24, 30, 15.5, 12.2, '#6b21a8', '#a855f7', '#3b0764');
  // Organic dripping ridge lobes
  body.oval(13, 35, 5.2, 5.6, '#581c87', '#9333ea', '#2e1065');
  body.oval(34, 35, 5.4, 5.2, '#581c87', '#7e22ce', '#2e1065');
  body.oval(24, 23, 11.2, 8, '#7e22ce', '#c084fc', '#581c87');

  // Suspended half-dissolved skull inside translucent gel!
  body.oval(28, 30, 3.6, 3.2, '#d8b4fe', '#f3e8ff', '#9333ea');
  body.set(27, 30, '#3b0764');
  body.set(30, 30, '#3b0764');
  body.line(27, 32, 30, 32, '#581c87', 1);

  // Translucent inner bioluminescent acid nucleus
  body.oval(20, 31, 5.5, 4.5, '#a855f7', '#e879f9', '#7e22ce');
  // Glassy wet specular arc on upper-left dome
  body.line(15, 22, 21, 19, '#f5d0fe', 1.6);
  body.set(16, 24, '#ffffff');
  body.set(18, 20, '#ffffff');

  // Fierce predatory acid-slime eyes (facing left)
  body.eye(15, 27, '#fef08a', '#ffffff');
  body.eye(21, 27, '#fef08a', '#ffffff');

  // Emissive acid core & eyes pulse
  glow.oval(20, 31, 3, 2.2, '#f0abfc', '#ffffff', '#c084fc', false);
  glow.set(16, 27, '#fef08a', false);
  glow.set(22, 27, '#fef08a', false);
  glow.set(11, 17, '#fae8ff', false);

  return {
    backLayer: back.compile(),
    backPivot: [24, 24],
    backIdleAnim: 'aura',
    body: body.compile(INK),
    glowLayer: glow.compile(),
    weaponMotion: 'innate',
    spellTip: [9, 26],
    idleStyle: 'slime',
  };
}

// 5. DIRE TIMBER WOLF (Muscular prowling dark-fantasy beast with layered silver-ash mane, fangs & swaying tail)
function buildWolf(): AnimatedSpriteLayers {
  const back = new PixelGrid(48, 48);
  const body = new PixelGrid(48, 48);
  const upper = new PixelGrid(48, 48);
  const glow = new PixelGrid(48, 48);

  // Bushy animated wolf tail (rear right)
  back.poly([[35, 28], [43, 21], [46, 23], [44, 29], [37, 32]], '#475569');
  back.line(37, 28, 44, 22, '#cbd5e1', 1.5);
  back.set(44, 22, '#f8fafc');
  back.set(45, 23, '#e2e8f0');

  // Planted muscular hind legs & forelegs with claws
  body.poly([[30, 31], [36, 31], [38, 42], [33, 42]], '#334155');
  body.poly([[27, 33], [32, 33], [31, 42], [27, 42]], '#1e293b');
  body.poly([[17, 31], [22, 31], [20, 42], [15, 42]], '#475569');
  body.poly([[12, 32], [17, 32], [14, 42], [10, 42]], '#64748b');
  body.line(13, 33, 11, 41, '#94a3b8', 1);
  // Claws
  body.set(9, 42, '#f8fafc');
  body.set(14, 42, '#f8fafc');
  body.set(32, 42, '#cbd5e1');

  // Muscular prowling body, silver-tipped shoulder ruff & scarred wolf head
  upper.oval(26, 29, 11.5, 6.2, '#475569', '#94a3b8', '#1e293b');
  upper.dither(18, 25, 16, 6, '#334155', 0);
  // Thick jagged alpha fur ruff around neck & shoulders
  upper.poly([[14, 21], [23, 18], [28, 23], [24, 33], [15, 31]], '#64748b');
  upper.line(16, 22, 23, 20, '#e2e8f0', 1.4);
  upper.line(18, 26, 25, 25, '#cbd5e1', 1.2);
  upper.line(17, 30, 23, 31, '#94a3b8', 1.2);

  // Fierce angular wolf head, laid-back ears & snarling fanged muzzle
  upper.poly([[16, 18], [19, 11], [21, 17]], '#475569'); // Back ear
  upper.poly([[12, 18], [14, 12], [17, 17]], '#64748b'); // Front ear
  upper.set(14, 14, '#cbd5e1');
  upper.oval(14, 22, 5.8, 4.6, '#64748b', '#cbd5e1', '#334155');
  // Elongated dark snout + open snarling jaw + ivory fangs
  upper.poly([[10, 21], [4, 23], [5, 26], [12, 25]], '#475569');
  upper.line(5, 23, 10, 22, '#94a3b8', 1);
  upper.set(4, 23, '#0f172a'); // Wet black nose
  upper.poly([[6, 25], [12, 25], [11, 28], [6, 27]], '#7f1d1d');
  upper.set(7, 25, '#ffffff');
  upper.set(9, 25, '#ffffff');
  upper.set(8, 27, '#f8fafc');
  // Battle scar across muzzle + piercing amber predator eye
  upper.line(11, 20, 13, 23, '#991b1b', 1);
  upper.eye(11, 20, '#f59e0b', '#fef08a');
  glow.set(12, 20, '#fef08a', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [36, 29],
    backIdleAnim: 'tail',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [24, 32],
    glowLayer: glow.compile(),
    weaponMotion: 'claw',
    idleStyle: 'stalk',
  };
}

// 6. STORM HARPY (Fierce winged huntress with flapping obsidian-bronze raptor wings & golden talons)
function buildHarpy(): AnimatedSpriteLayers {
  const back = new PixelGrid(48, 48);
  const body = new PixelGrid(48, 48);
  const glow = new PixelGrid(48, 48);

  // Sweeping multi-layered feathered raptor wings (flapping back layer!)
  // Rear left wing sweeping up-left
  back.poly([[20, 20], [8, 8], [3, 13], [6, 22], [12, 26], [19, 25]], '#3f2a1d');
  back.line(18, 20, 7, 10, '#b45309', 1.6);
  back.line(15, 22, 5, 15, '#d97706', 1.2);
  back.line(13, 24, 7, 20, '#78350f', 1.2);
  // Broad right wing sweeping up-right
  back.poly([[27, 20], [39, 7], [45, 13], [42, 23], [34, 27], [27, 25]], '#57361d');
  back.line(29, 20, 40, 10, '#d97706', 1.8);
  back.line(31, 22, 43, 16, '#f59e0b', 1.2);
  back.line(32, 24, 40, 22, '#92400e', 1.2);

  // Raptor feather tail fan
  body.poly([[25, 31], [34, 35], [32, 40], [24, 35]], '#3f2a1d');
  body.line(26, 33, 33, 37, '#b45309', 1);

  // Feathered thighs & curved golden raptor talons (poised airborne)
  body.poly([[18, 30], [22, 30], [20, 36], [17, 36]], '#78350f');
  body.poly([[24, 30], [28, 30], [28, 36], [24, 36]], '#92400e');
  body.line(18, 36, 15, 41, '#eab308', 2);
  body.line(15, 41, 12, 42, '#fef08a', 1);
  body.line(15, 41, 17, 43, '#ca8a04', 1);
  body.line(26, 36, 24, 41, '#eab308', 2);
  body.line(24, 41, 21, 42, '#fef08a', 1);
  body.line(24, 41, 26, 43, '#ca8a04', 1);

  // Sculpted armored dark-leather huntress torso & feathered collar
  body.poly([[19, 19], [28, 19], [27, 31], [19, 31]], '#451a03');
  body.poly([[20, 20], [27, 20], [26, 28], [20, 28]], '#7f1d1d');
  body.line(20, 21, 27, 21, '#fbbf24', 1);
  body.line(20, 28, 26, 28, '#d97706', 1);
  // Clawed forward wing-arms
  body.line(19, 21, 12, 27, '#b45309', 2.4);
  body.set(11, 28, '#fef08a');

  // Fierce Harpy head with wind-swept obsidian raven plumage & golden hawk crest
  body.oval(22, 14, 4.4, 4.6, '#e2c2a8', '#f5dcc8', '#b88b6d');
  body.poly([[21, 9], [28, 9], [33, 15], [29, 21], [25, 17], [25, 12]], '#1e1b4b');
  body.line(23, 10, 31, 15, '#4338ca', 1.2);
  body.poly([[18, 11], [23, 8], [26, 10], [21, 11]], '#f59e0b'); // Golden brow diadem
  body.eye(19, 14, '#facc15', '#ffffff');
  body.eye(23, 14, '#facc15', '#ffffff');
  glow.set(20, 14, '#fef08a', false);
  glow.set(24, 14, '#fef08a', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [24, 21],
    backIdleAnim: 'wing',
    body: body.compile(INK),
    glowLayer: glow.compile(),
    weaponMotion: 'claw',
    idleStyle: 'hover',
  };
}

// 7. RUNIC STONE GOLEM (Carved obsidian monolith guardian with orbiting runestones & glowing cyan runes)
function buildGolem(): AnimatedSpriteLayers {
  const back = new PixelGrid(48, 48);
  const body = new PixelGrid(48, 48);
  const upper = new PixelGrid(48, 48);
  const glow = new PixelGrid(48, 48);
  const weapon = new PixelGrid(48, 48);

  // Orbiting floating runestones behind shoulders (halo layer)
  back.poly([[11, 10], [14, 7], [16, 11], [13, 14]], '#475569');
  back.set(13, 10, '#38bdf8');
  back.poly([[35, 9], [39, 7], [40, 12], [36, 14]], '#475569');
  back.set(37, 10, '#38bdf8');

  // Heavy planted basalt pillar legs
  body.shadedRect(15, 31, 7, 12, '#64748b', '#475569', '#1e293b');
  body.shadedRect(27, 31, 7, 12, '#64748b', '#334155', '#0f172a');
  body.line(16, 36, 21, 36, '#0f172a', 1);
  body.line(28, 36, 33, 36, '#0f172a', 1);
  // Moss growth on lower stone knees
  body.rect(16, 33, 4, 2, '#15803d');
  body.rect(29, 38, 4, 2, '#166534');

  // Massive beveled granite-and-obsidian torso & monolith head
  upper.poly([[12, 16], [37, 16], [34, 32], [15, 32]], '#475569');
  upper.poly([[14, 17], [35, 17], [32, 31], [17, 31]], '#64748b');
  upper.dither(16, 18, 17, 12, '#334155', 0);
  // Massive angled boulder pauldrons
  upper.poly([[9, 15], [17, 13], [18, 22], [10, 23]], '#64748b');
  upper.line(10, 15, 17, 14, '#cbd5e1', 1.2);
  upper.poly([[31, 13], [40, 15], [39, 23], [31, 22]], '#475569');
  upper.line(32, 14, 39, 15, '#94a3b8', 1.2);
  // Mossy shoulder patch
  upper.poly([[32, 14], [38, 15], [37, 18], [32, 17]], '#15803d');
  // Carved monolith head sunk into shoulders
  upper.poly([[18, 9], [29, 9], [31, 17], [17, 17]], '#64748b');
  upper.line(19, 10, 28, 10, '#cbd5e1', 1);
  // Glowing cyan arcane eye-visor & carved chest rune sigil
  upper.rect(19, 13, 8, 2, '#0f172a');
  upper.rect(20, 13, 6, 2, '#0284c7');
  upper.rect(21, 13, 4, 1, '#7dd3fc');
  upper.poly([[24, 20], [28, 24], [24, 29], [20, 24]], '#0c4a6e');
  upper.poly([[24, 21], [27, 24], [24, 28], [21, 24]], '#38bdf8');
  upper.rect(23, 23, 2, 2, '#e0f2fe');
  // Right support stone arm
  upper.poly([[34, 21], [41, 22], [42, 34], [35, 34]], '#334155');
  upper.line(35, 22, 40, 22, '#94a3b8', 1);

  // Main Weapon: Colossal Rune-Carved Left Stone Gauntlet (slams/casts forward-left)
  weapon.poly([[8, 20], [16, 20], [15, 34], [6, 33]], '#64748b');
  weapon.line(8, 21, 15, 21, '#cbd5e1', 1.2);
  weapon.rect(6, 29, 9, 5, '#475569');
  weapon.line(8, 24, 11, 29, '#38bdf8', 1.4);
  weapon.set(9, 25, '#e0f2fe');

  // Emissive arcane runes pulse
  glow.rect(21, 13, 4, 1, '#e0f2fe', false);
  glow.rect(23, 23, 2, 2, '#ffffff', false);
  glow.set(13, 10, '#7dd3fc', false);
  glow.set(37, 10, '#7dd3fc', false);
  glow.set(9, 25, '#7dd3fc', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [24, 11],
    backIdleAnim: 'halo',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [24, 31],
    glowLayer: glow.compile(),
    weapon: weapon.compile(INK),
    weaponPivot: [13, 21],
    weaponMotion: 'slash',
    spellTip: [9, 25],
    idleStyle: 'colossal',
  };
}

// 8. SPORE MYCONID (Sinister dark-fantasy fungal sentinel with root-feet, crimson-ochre cap & glowing lime spores)
function buildMushroom(): AnimatedSpriteLayers {
  const back = new PixelGrid(48, 48);
  const body = new PixelGrid(48, 48);
  const upper = new PixelGrid(48, 48);
  const glow = new PixelGrid(48, 48);

  // Floating bioluminescent toxic spore cloud
  back.oval(10, 12, 1.5, 1.5, '#84cc16', '#ecfccb', '#3f6212', false);
  back.oval(38, 14, 1.6, 1.6, '#a3e635', '#ecfccb', '#3f6212', false);
  back.set(15, 7, '#d9f99d', false);
  back.set(33, 8, '#a3e635', false);
  back.set(7, 22, '#84cc16', false);

  // Gnarled fibrous root-feet planted solidly
  body.poly([[16, 34], [22, 34], [19, 43], [13, 43]], '#a8a29e');
  body.poly([[26, 34], [32, 34], [35, 43], [29, 43]], '#78716c');
  body.line(18, 35, 15, 42, '#e7e5e4', 1);
  body.line(29, 35, 32, 42, '#d6d3d1', 1);

  // Twisting ribbed fungal stalk torso + claw-like mycelial arms
  upper.poly([[18, 22], [30, 22], [31, 36], [17, 36]], '#d6d3d1');
  upper.line(21, 24, 20, 35, '#a8a29e', 1.2);
  upper.line(26, 24, 27, 35, '#78716c', 1.2);
  upper.line(23, 24, 23, 35, '#f5f5f4', 1);
  // Bioluminescent green gills under cap rim
  upper.oval(24, 22, 12.5, 3.6, '#3f6212', '#84cc16', '#1a2e05');
  // Fungal arms
  upper.line(18, 26, 11, 31, '#d6d3d1', 3);
  upper.line(30, 26, 36, 31, '#a8a29e', 3);
  upper.set(10, 32, '#84cc16');

  // Wide menacing domed crimson-and-ochre spotted toadstool cap
  upper.oval(24, 16, 15.5, 8.8, '#991b1b', '#dc2626', '#450a0a');
  upper.poly([[10, 19], [24, 7], [38, 19], [32, 22], [16, 22]], '#b91c1c');
  upper.line(15, 13, 24, 8, '#ef4444', 1.4);
  // Organic raised cream/ochre fungal warts
  upper.oval(16, 15, 2.4, 1.8, '#fef3c7', '#ffffff', '#d97706');
  upper.oval(25, 11, 2.8, 1.8, '#fef3c7', '#ffffff', '#d97706');
  upper.oval(32, 16, 2.2, 1.7, '#fde68a', '#fef3c7', '#b45309');
  upper.oval(21, 18, 1.8, 1.3, '#fde68a', '#ffffff', '#d97706');

  // Deep-set glowing toxic-lime eyes peering from beneath the gills
  upper.rect(18, 25, 10, 3, '#1c1917');
  upper.eye(19, 26, '#a3e635', '#ecfccb');
  upper.eye(24, 26, '#a3e635', '#ecfccb');
  glow.set(20, 26, '#ecfccb', false);
  glow.set(25, 26, '#ecfccb', false);
  glow.line(14, 22, 33, 22, '#a3e635', 1, false);

  return {
    backLayer: back.compile(),
    backPivot: [24, 14],
    backIdleAnim: 'aura',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [24, 35],
    glowLayer: glow.compile(),
    weaponMotion: 'innate',
    spellTip: [12, 16],
    idleStyle: 'breathe',
  };
}

// 9. CINDER IMP (Hovering demonic fiend with bat wings, obsidian horns, barbed tail & Hellfire Scepter)
function buildImp(): AnimatedSpriteLayers {
  const back = new PixelGrid(48, 48);
  const body = new PixelGrid(48, 48);
  const glow = new PixelGrid(48, 48);
  const weapon = new PixelGrid(48, 48);

  // Leathery flapping demonic bat wings (back layer)
  back.poly([[22, 22], [11, 11], [6, 18], [11, 25], [17, 23], [21, 26]], '#450a0a');
  back.line(21, 22, 11, 12, '#991b1b', 1.4);
  back.poly([[27, 22], [38, 10], [44, 17], [39, 25], [33, 23], [28, 26]], '#7f1d1d');
  back.line(28, 22, 38, 11, '#dc2626', 1.5);
  // Barbed demon tail curling down-right
  back.line(28, 32, 36, 35, '#991b1b', 1.8);
  back.line(36, 35, 40, 31, '#dc2626', 1.5);
  back.poly([[39, 30], [43, 28], [41, 33]], '#f97316');

  // Wiry obsidian-and-crimson hovering demon body + digitigrade hooves
  body.poly([[20, 21], [28, 21], [27, 32], [21, 32]], '#b91c1c');
  body.line(22, 22, 22, 31, '#ef4444', 1);
  body.line(26, 22, 26, 31, '#7f1d1d', 1);
  body.line(22, 32, 19, 39, '#991b1b', 2.4);
  body.line(26, 32, 29, 39, '#7f1d1d', 2.4);
  body.rect(17, 39, 3, 2, '#1c1917');
  body.rect(28, 39, 3, 2, '#1c1917');
  // Glowing ember chest crack
  body.line(23, 24, 25, 27, '#f97316', 1);

  // Horned demonic head with wicked grin & blazing eyes
  body.oval(23, 16, 4.8, 4.6, '#dc2626', '#f87171', '#7f1d1d');
  // Swept obsidian horns
  body.poly([[20, 12], [15, 6], [18, 13]], '#1e293b');
  body.poly([[26, 12], [31, 6], [28, 13]], '#334155');
  body.line(16, 7, 19, 12, '#64748b', 1);
  body.line(30, 7, 27, 12, '#94a3b8', 1);
  body.eye(19, 16, '#facc15', '#ffffff');
  body.eye(24, 16, '#facc15', '#ffffff');
  body.line(20, 19, 24, 19, '#1c1917', 1);
  body.set(20, 19, '#ffffff');
  body.set(23, 19, '#ffffff');
  // Reaching arm
  body.line(20, 23, 14, 26, '#dc2626', 2.2);

  // Main Weapon: Blazing Hellfire Scepter (staff motion, forward-left)
  weapon.oval(14, 26, 1.8, 1.8, '#dc2626', '#f87171', '#7f1d1d');
  weapon.line(16, 35, 9, 13, '#334155', 2);
  weapon.line(15, 34, 9, 14, '#64748b', 1);
  // Horned iron brazier prongs + living hellfire orb
  weapon.line(9, 14, 6, 10, '#475569', 1.4);
  weapon.line(9, 14, 12, 10, '#475569', 1.4);
  weapon.oval(9, 11, 3.2, 3.2, '#f97316', '#fef08a', '#dc2626');
  weapon.set(9, 10, '#ffffff');

  glow.set(20, 16, '#fef08a', false);
  glow.set(25, 16, '#fef08a', false);
  glow.oval(9, 11, 2, 2, '#fef08a', '#ffffff', '#f97316', false);
  glow.set(24, 25, '#fbbf24', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [24, 22],
    backIdleAnim: 'wing',
    body: body.compile(INK),
    glowLayer: glow.compile(),
    weapon: weapon.compile(INK),
    weaponPivot: [14, 26],
    weaponMotion: 'staff',
    spellTip: [9, 11],
    idleStyle: 'hover',
  };
}

// 10. CURSED MIMIC (Heavy iron-bound oak war chest split open with razor fangs, spilling gold & coiled tongue)
function buildMimic(): AnimatedSpriteLayers {
  const back = new PixelGrid(48, 48);
  const body = new PixelGrid(48, 48);
  const upper = new PixelGrid(48, 48);
  const glow = new PixelGrid(48, 48);
  const weapon = new PixelGrid(48, 48);

  // Eerie cursed violet shadow aura around chest
  back.set(11, 16, '#a855f7', false);
  back.set(37, 18, '#c084fc', false);
  back.set(24, 10, '#9333ea', false);

  // Heavy lower oak chest base + forged iron corner straps + gold hoard
  body.shadedRect(10, 29, 28, 13, '#78350f', '#57361d', '#271206');
  // Plank woodgrain lines
  body.line(11, 33, 37, 33, '#3b2110', 1);
  body.line(11, 37, 37, 37, '#3b2110', 1);
  // Forged riveted iron vertical bands
  body.shadedRect(12, 29, 4, 13, '#94a3b8', '#475569', '#1e293b');
  body.shadedRect(32, 29, 4, 13, '#94a3b8', '#475569', '#1e293b');
  body.rect(10, 40, 28, 2, '#334155');
  // Golden skull lockplate
  body.shadedRect(21, 30, 6, 6, '#fef08a', '#d97706', '#78350f');
  body.rect(23, 32, 2, 3, '#0f172a');
  // Lower jagged ivory fangs
  for (let fx = 12; fx <= 34; fx += 4) {
    body.poly([[fx, 29], [fx + 1.5, 25], [fx + 3, 29]], '#f8fafc');
  }

  // Gaping dark eldritch mouth interior + hinged breathing upper oak lid
  upper.poly([[11, 28], [13, 18], [35, 18], [37, 28]], '#1e0b16');
  // Hinged vaulted oak chest lid angled open
  upper.poly([[11, 20], [16, 11], [35, 11], [38, 20]], '#78350f');
  upper.line(15, 13, 35, 13, '#92400e', 1.4);
  upper.line(13, 16, 36, 16, '#451a03', 1);
  // Iron lid bands
  upper.poly([[14, 12], [18, 12], [16, 20], [12, 20]], '#64748b');
  upper.poly([[31, 12], [35, 12], [36, 20], [32, 20]], '#64748b');
  upper.line(12, 20, 37, 20, '#94a3b8', 1.2);
  // Upper razor fangs dripping down
  for (let fx = 13; fx <= 33; fx += 4) {
    upper.poly([[fx, 20], [fx + 1.5, 25], [fx + 3, 20]], '#ffffff');
  }
  // Multiple eerie eldritch amber eyes peeking inside dark maw
  upper.eye(16, 22, '#f59e0b', '#fef08a');
  upper.eye(23, 21, '#ef4444', '#fef08a');
  upper.eye(30, 22, '#f59e0b', '#fef08a');

  // Whipping coiled crimson fleshy tongue (weapon layer)
  weapon.line(21, 27, 12, 31, '#be123c', 3.4);
  weapon.line(12, 31, 6, 26, '#e11d48', 2.8);
  weapon.line(6, 26, 9, 22, '#fb7185', 2);
  weapon.line(19, 27, 11, 30, '#fda4af', 1);

  glow.set(17, 22, '#fef08a', false);
  glow.set(24, 21, '#ffffff', false);
  glow.set(31, 22, '#fef08a', false);

  return {
    backLayer: back.compile(),
    backPivot: [24, 24],
    backIdleAnim: 'aura',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [35, 28],
    glowLayer: glow.compile(),
    weapon: weapon.compile(INK),
    weaponPivot: [21, 27],
    weaponMotion: 'claw',
    idleStyle: 'breathe',
  };
}

// 11. HOLLOW WRAITH (Levitating hooded reaper in shredded ghost-teal shroud with Soul-Lantern Scythe Staff)
function buildWraith(): AnimatedSpriteLayers {
  const back = new PixelGrid(48, 48);
  const body = new PixelGrid(48, 48);
  const glow = new PixelGrid(48, 48);
  const weapon = new PixelGrid(48, 48);

  // Flowing shredded spectral shroud wisps trailing right
  back.poly([[27, 17], [37, 21], [42, 34], [36, 40], [33, 35], [29, 41], [25, 33]], '#134e4a');
  back.line(31, 21, 39, 34, '#14b8a6', 1.2);
  back.line(29, 26, 34, 38, '#0f172a', 1.4);
  back.set(41, 24, '#2dd4bf', false);
  back.set(38, 15, '#5eead4', false);

  // Floating tattered phantom body fading into wispy tendrils
  body.poly([[17, 18], [30, 18], [33, 36], [28, 42], [24, 36], [20, 42], [15, 36]], '#0f172a');
  body.poly([[19, 19], [28, 19], [30, 35], [24, 39], [18, 35]], '#115e59');
  body.line(20, 21, 18, 35, '#2dd4bf', 1.2);
  body.line(27, 21, 29, 35, '#042f2e', 1.4);
  // Corroded iron reaper pauldrons & bone chain
  body.poly([[15, 17], [32, 17], [30, 22], [17, 22]], '#334155');
  body.line(16, 18, 31, 18, '#94a3b8', 1);
  body.line(19, 23, 28, 23, '#5eead4', 1);

  // Peaked abyssal reaper hood + deep void face + blazing spectral cyan eyes
  body.poly([[16, 17], [20, 7], [27, 7], [31, 12], [29, 18]], '#0f172a');
  body.line(20, 8, 27, 8, '#14b8a6', 1.2);
  body.oval(22, 14, 4.4, 4.4, '#020617');
  body.eye(19, 13, '#2dd4bf', '#ffffff');
  body.eye(24, 13, '#2dd4bf', '#ffffff');
  // Reaching skeletal claw arm
  body.line(18, 21, 13, 25, '#115e59', 2.8);
  body.oval(13, 25, 1.8, 1.8, '#cbd5e1', '#ffffff', '#64748b');

  // Main Weapon: Soul-Reaper Scythe Staff with Hanging Ghost Lantern (forward-left)
  weapon.line(16, 39, 10, 10, '#334155', 2);
  weapon.line(15, 38, 10, 11, '#64748b', 1);
  // Curved spectral scythe blade sweeping left
  weapon.poly([[10, 10], [4, 12], [2, 19], [6, 16], [11, 14]], '#94a3b8');
  weapon.line(10, 10, 2, 19, '#5eead4', 1.2);
  // Hanging soul-fire crystal lantern under scythe crook
  weapon.oval(7, 18, 2.4, 2.8, '#14b8a6', '#ccfbf1', '#0f766e');
  weapon.set(7, 17, '#ffffff');

  glow.set(20, 13, '#ccfbf1', false);
  glow.set(25, 13, '#ccfbf1', false);
  glow.oval(7, 18, 1.8, 2, '#5eead4', '#ffffff', '#14b8a6', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [29, 20],
    backIdleAnim: 'cape',
    body: body.compile(INK),
    glowLayer: glow.compile(),
    weapon: weapon.compile(INK),
    weaponPivot: [13, 25],
    weaponMotion: 'staff',
    spellTip: [7, 16],
    idleStyle: 'hover',
  };
}

// 12. EMBER DRAKE (Volcanic lesser dragon with obsidian-crimson scales, flapping wings & magma throat)
function buildDrake(): AnimatedSpriteLayers {
  const back = new PixelGrid(48, 48);
  const body = new PixelGrid(48, 48);
  const upper = new PixelGrid(48, 48);
  const glow = new PixelGrid(48, 48);

  // Flaring tattered volcanic dragon wings (back layer)
  back.poly([[23, 21], [34, 7], [44, 12], [41, 23], [33, 22], [27, 27]], '#7f1d1d');
  back.line(24, 21, 34, 8, '#334155', 2);
  back.line(34, 8, 43, 12, '#475569', 1.6);
  back.line(28, 22, 41, 16, '#f97316', 1.1);
  back.line(29, 24, 38, 21, '#ea580c', 1);

  // Planted clawed obsidian drake hindlegs & spiked tail
  body.poly([[30, 32], [38, 33], [45, 38], [43, 41], [32, 38]], '#7f1d1d');
  body.line(33, 33, 44, 38, '#f97316', 1); // Tail dorsal ridge
  body.poly([[16, 32], [22, 32], [19, 42], [14, 42]], '#991b1b');
  body.poly([[26, 32], [32, 32], [32, 42], [26, 42]], '#7f1d1d');
  body.set(13, 42, '#fef08a');
  body.set(17, 42, '#fef08a');
  body.set(25, 42, '#cbd5e1');

  // Armored scaled drake torso, golden plated belly & fierce horned head
  upper.oval(24, 29, 9.5, 6.8, '#991b1b', '#dc2626', '#450a0a');
  upper.dither(18, 25, 12, 7, '#7f1d1d', 0);
  // Ribbed golden volcanic belly plates
  upper.poly([[16, 28], [24, 28], [26, 35], [17, 34]], '#d97706');
  upper.line(17, 30, 24, 30, '#92400e', 1);
  upper.line(18, 33, 25, 33, '#92400e', 1);
  // Swept scaly neck + horned draconic skull (facing left)
  upper.poly([[15, 26], [13, 16], [21, 15], [24, 25]], '#b91c1c');
  upper.line(18, 16, 22, 23, '#f97316', 1.2); // Neck spines
  upper.oval(14, 16, 5.4, 4.4, '#b91c1c', '#ef4444', '#7f1d1d');
  // Curved obsidian dragon horns
  upper.poly([[16, 13], [22, 7], [20, 14]], '#1e293b');
  upper.line(17, 12, 21, 8, '#94a3b8', 1);
  // Snout + fanged volcanic maw exhaling embers
  upper.poly([[10, 15], [5, 16], [6, 19], [12, 19]], '#991b1b');
  upper.poly([[7, 18], [13, 18], [12, 21], [7, 20]], '#ea580c');
  upper.set(8, 18, '#ffffff');
  upper.set(10, 18, '#ffffff');
  upper.eye(12, 15, '#facc15', '#ffffff');

  glow.set(13, 15, '#fef08a', false);
  glow.set(8, 19, '#fef08a', false);
  glow.set(5, 18, '#fb923c', false);
  glow.set(20, 31, '#f97316', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [25, 22],
    backIdleAnim: 'wing',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [24, 32],
    glowLayer: glow.compile(),
    weaponMotion: 'innate',
    spellTip: [6, 18],
    idleStyle: 'stalk',
  };
}

// 13. VOID CULTIST (Menacing occult warlock with billowing ritual cloak, Void Staff & levitating Void Orb)
function buildCultist(): AnimatedSpriteLayers {
  const back = new PixelGrid(48, 48);
  const body = new PixelGrid(48, 48);
  const upper = new PixelGrid(48, 48);
  const glow = new PixelGrid(48, 48);
  const weapon = new PixelGrid(48, 48);
  const offhand = new PixelGrid(48, 48);

  // Billowing occult dark-indigo cape behind shoulders
  back.poly([[27, 17], [36, 20], [41, 36], [35, 42], [29, 39], [26, 27]], '#1e1b4b');
  back.line(31, 20, 38, 38, '#4c1d95', 1.4);
  back.line(30, 40, 38, 40, '#d97706', 1);

  // Draped lower midnight-violet robes & boots
  body.poly([[16, 30], [31, 30], [34, 42], [14, 42]], '#2e1065');
  body.poly([[18, 30], [29, 30], [31, 41], [17, 41]], '#4c1d95');
  body.poly([[21, 30], [26, 30], [25, 41], [20, 41]], '#7f1d1d'); // Crimson rune tabard
  body.line(21, 31, 20, 40, '#d97706', 1);
  body.line(26, 31, 25, 40, '#d97706', 1);
  body.rect(16, 42, 5, 2, '#0f172a');
  body.rect(26, 42, 5, 2, '#0f172a');

  // Armored dark-iron ritual mantle, golden collar & shadowed horned cowl
  upper.poly([[17, 19], [30, 19], [31, 31], [16, 31]], '#4c1d95');
  upper.poly([[21, 20], [26, 20], [26, 31], [21, 31]], '#7f1d1d');
  upper.shadedRect(17, 28, 13, 3, '#b45309', '#78350f', '#451a03');
  upper.rect(22, 28, 3, 3, '#fbbf24');
  // Spiked obsidian iron shoulder mantle
  upper.poly([[13, 18], [33, 18], [31, 23], [15, 23]], '#334155');
  upper.line(14, 19, 32, 19, '#d97706', 1.2);
  upper.poly([[13, 18], [10, 14], [15, 16]], '#475569');
  upper.poly([[33, 18], [36, 14], [31, 16]], '#475569');
  // Peaked cultist hood + deep shadow cowl + glowing magenta eyes
  upper.poly([[16, 17], [19, 6], [26, 6], [30, 12], [29, 18]], '#2e1065');
  upper.line(19, 7, 26, 7, '#7e22ce', 1.2);
  upper.line(16, 16, 19, 7, '#d97706', 1);
  upper.oval(22, 13.5, 4.3, 4.3, '#090d16');
  upper.eye(19, 13, '#e879f9', '#ffffff');
  upper.eye(24, 13, '#e879f9', '#ffffff');
  // Sleeved arms
  upper.line(17, 21, 11, 25, '#581c87', 3);
  upper.line(29, 21, 35, 25, '#4c1d95', 3);

  // Main Weapon: Gnarled Amethyst-Crowned Void Staff (forward-left)
  weapon.oval(11, 25, 1.9, 1.9, '#cbd5e1', '#ffffff', '#475569');
  weapon.line(13, 40, 9, 12, '#3b2110', 2);
  weapon.line(12, 39, 9, 13, '#78350f', 1);
  // Golden ritual crescent prongs cradling glowing amethyst crystal
  weapon.line(9, 13, 5, 9, '#d97706', 1.5);
  weapon.line(9, 13, 13, 9, '#d97706', 1.5);
  weapon.poly([[9, 5], [12, 9], [9, 13], [6, 9]], '#a855f7');
  weapon.set(8, 8, '#ffffff');

  // Offhand: Levitating Arcane Void Orb above right hand
  offhand.oval(35, 25, 1.8, 1.8, '#cbd5e1', '#f8fafc', '#475569');
  offhand.oval(36, 19, 3.2, 3.2, '#9333ea', '#f5d0fe', '#4c1d95');
  offhand.set(35, 18, '#ffffff');

  glow.set(20, 13, '#fae8ff', false);
  glow.set(25, 13, '#fae8ff', false);
  glow.set(9, 9, '#f5d0fe', false);
  glow.set(36, 19, '#e879f9', false);

  return {
    backLayer: back.compile(INK),
    backPivot: [28, 19],
    backIdleAnim: 'cape',
    body: body.compile(INK),
    upperBody: upper.compile(INK),
    upperPivot: [24, 30],
    glowLayer: glow.compile(),
    weapon: weapon.compile(INK),
    weaponPivot: [11, 25],
    offhandWeapon: offhand.compile(INK),
    offhandPivot: [35, 25],
    weaponMotion: 'staff',
    spellTip: [9, 9],
    idleStyle: 'breathe',
  };
}

export const COMMON_ENEMY_LAYERS: Record<CommonSpriteKey, AnimatedSpriteLayers> = {
  goblin: buildGoblin(),
  bandit: buildBandit(),
  skeleton: buildSkeleton(),
  slime: buildSlime(),
  wolf: buildWolf(),
  harpy: buildHarpy(),
  golem: buildGolem(),
  mushroom: buildMushroom(),
  imp: buildImp(),
  mimic: buildMimic(),
  wraith: buildWraith(),
  drake: buildDrake(),
  cultist: buildCultist(),
};

export const COMMON_ENEMY_SPRITES: Record<CommonSpriteKey, CompiledRect[]> = {
  goblin: flattenSpriteLayers(COMMON_ENEMY_LAYERS.goblin),
  bandit: flattenSpriteLayers(COMMON_ENEMY_LAYERS.bandit),
  skeleton: flattenSpriteLayers(COMMON_ENEMY_LAYERS.skeleton),
  slime: flattenSpriteLayers(COMMON_ENEMY_LAYERS.slime),
  wolf: flattenSpriteLayers(COMMON_ENEMY_LAYERS.wolf),
  harpy: flattenSpriteLayers(COMMON_ENEMY_LAYERS.harpy),
  golem: flattenSpriteLayers(COMMON_ENEMY_LAYERS.golem),
  mushroom: flattenSpriteLayers(COMMON_ENEMY_LAYERS.mushroom),
  imp: flattenSpriteLayers(COMMON_ENEMY_LAYERS.imp),
  mimic: flattenSpriteLayers(COMMON_ENEMY_LAYERS.mimic),
  wraith: flattenSpriteLayers(COMMON_ENEMY_LAYERS.wraith),
  drake: flattenSpriteLayers(COMMON_ENEMY_LAYERS.drake),
  cultist: flattenSpriteLayers(COMMON_ENEMY_LAYERS.cultist),
};
