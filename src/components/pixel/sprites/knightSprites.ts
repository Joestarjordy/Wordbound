import { CharacterGender } from '../../../types/game';
import { CompiledRect, PixelGrid } from './pixelUtils';

const INK = '#0d0a18';

export interface KnightSpriteLayers {
  cape: CompiledRect[];
  legLeft: CompiledRect[];
  legRight: CompiledRect[];
  torso: CompiledRect[];
  head: CompiledRect[];
  plume: CompiledRect[];
  shield: CompiledRect[];
  sword: CompiledRect[];
  swordUltimate: CompiledRect[];
  bladeGlint: CompiledRect[];
}

function buildMaleKnight(): KnightSpriteLayers {
  const cape = new PixelGrid(48, 48);
  const legLeft = new PixelGrid(48, 48);
  const legRight = new PixelGrid(48, 48);
  const torso = new PixelGrid(48, 48);
  const head = new PixelGrid(48, 48);
  const plume = new PixelGrid(48, 48);
  const shield = new PixelGrid(48, 48);
  const sword = new PixelGrid(48, 48);
  const swordUlt = new PixelGrid(48, 48);
  const glint = new PixelGrid(48, 48);

  // --- 1. Sweeping Royal Crimson-Lined Cobalt War Cloak (back) ---
  cape.poly(
    [
      [18, 17],
      [12, 20],
      [7, 30],
      [5, 40],
      [11, 42],
      [16, 40],
      [20, 34],
      [21, 19],
    ],
    '#1e3a8a'
  );
  // Deep inner crimson lining peek along hem
  cape.poly(
    [
      [7, 36],
      [12, 39],
      [17, 38],
      [19, 34],
      [14, 34],
    ],
    '#991b1b'
  );
  // Draped cloth shadow folds & specular highlights
  cape.line(16, 19, 9, 39, '#172554', 1.6);
  cape.line(13, 21, 7, 37, '#2563eb', 1.2);
  cape.line(18, 22, 13, 38, '#3b82f6', 1.1);
  // Gold hem trim along bottom edge
  cape.line(6, 40, 15, 40, '#d97706', 1);
  cape.set(11, 41, '#fbbf24');

  // --- 2. Rear Armored Leg (Left Leg, braced back) ---
  // Thigh cuisse + knee poleyn + shin greave + sabaton
  legLeft.poly(
    [
      [16, 30],
      [21, 30],
      [20, 37],
      [15, 37],
    ],
    '#334155'
  );
  legLeft.line(17, 31, 16, 36, '#64748b', 1);
  legLeft.oval(17.5, 36, 2.2, 1.8, '#475569', '#94a3b8', '#1e293b');
  legLeft.poly(
    [
      [15, 37],
      [20, 37],
      [19, 42],
      [14, 42],
    ],
    '#334155'
  );
  legLeft.line(16, 38, 15, 41, '#94a3b8', 1);
  // Pointed armored sabaton
  legLeft.poly(
    [
      [13, 41],
      [21, 41],
      [22, 43],
      [13, 43],
    ],
    '#1e293b'
  );
  legLeft.line(15, 41, 20, 41, '#94a3b8', 1);
  legLeft.set(17, 36, '#fbbf24'); // Gold knee rivet

  // --- 3. Front Armored Leg (Right Leg, planted forward) ---
  legRight.poly(
    [
      [22, 30],
      [27, 30],
      [28, 37],
      [23, 37],
    ],
    '#475569'
  );
  legRight.line(25, 31, 26, 36, '#cbd5e1', 1.2);
  legRight.line(22, 31, 23, 36, '#1e293b', 1);
  // Sculpted poleyn knee guard
  legRight.oval(25.5, 36, 2.5, 2, '#64748b', '#e2e8f0', '#1e293b');
  legRight.set(26, 35, '#fbbf24');
  // Greave shin armor
  legRight.poly(
    [
      [23, 37],
      [28, 37],
      [29, 42],
      [23, 42],
    ],
    '#475569'
  );
  legRight.line(26, 38, 27, 41, '#e2e8f0', 1.2);
  legRight.line(24, 38, 24, 41, '#1e293b', 1);
  // Armored sabaton facing right
  legRight.poly(
    [
      [23, 41],
      [30, 41],
      [32, 43],
      [23, 43],
    ],
    '#334155'
  );
  legRight.line(25, 41, 30, 41, '#cbd5e1', 1);
  legRight.set(30, 42, '#94a3b8');

  // --- 4. Heroic Fluted Steel & Cobalt Breastplate + Pauldrons + Tabard ---
  // Armored gorget collar
  torso.shadedRect(19, 16, 7, 3, '#cbd5e1', '#64748b', '#1e293b');
  torso.line(19, 18, 25, 18, '#fbbf24', 1);
  // Main cuirass chestplate (heroic V-taper)
  torso.poly(
    [
      [16, 18],
      [28, 18],
      [27, 29],
      [17, 29],
    ],
    '#475569'
  );
  // Cobalt royal surcoat center panel + gold sun sigil
  torso.poly(
    [
      [20, 19],
      [26, 19],
      [25, 29],
      [20, 29],
    ],
    '#1d4ed8'
  );
  torso.line(23, 20, 23, 27, '#fbbf24', 1);
  torso.line(21, 22, 25, 22, '#fbbf24', 1);
  torso.set(23, 22, '#fef08a');
  // Specular metallic chest bevels
  torso.line(27, 19, 26, 27, '#e2e8f0', 1.2);
  torso.line(17, 19, 18, 27, '#1e293b', 1.2);
  // Layered armored waist belt & gold buckle
  torso.shadedRect(17, 28, 11, 3, '#92400e', '#78350f', '#451a03');
  torso.rect(22, 28, 3, 3, '#fbbf24');
  torso.set(23, 29, '#fef08a');
  // Royal hanging tassets & tabard skirt over thighs
  torso.poly(
    [
      [16, 30],
      [28, 30],
      [29, 34],
      [15, 34],
    ],
    '#334155'
  );
  torso.poly(
    [
      [20, 31],
      [25, 31],
      [25, 36],
      [20, 36],
    ],
    '#1e40af'
  );
  torso.line(20, 35, 25, 35, '#fbbf24', 1);
  // Articulated layered left/back pauldron (prominent armored shoulder)
  torso.oval(16.5, 20.5, 4.4, 3.6, '#64748b', '#f1f5f9', '#1e293b');
  torso.line(13, 22, 20, 22, '#d97706', 1.2);
  torso.line(14, 19, 19, 19, '#e2e8f0', 1);
  torso.set(16, 18, '#fbbf24'); // Clasp stud
  // Front right shoulder pauldron + sword arm vambrace
  torso.oval(27.5, 20.5, 3.4, 3, '#475569', '#cbd5e1', '#1e293b');
  torso.line(25, 22, 30, 22, '#d97706', 1);
  torso.line(28, 22, 31, 26, '#64748b', 3.2);
  torso.line(29, 22, 32, 25, '#cbd5e1', 1);

  // --- 5. Sculpted Gothic Barbute/Sallet Knight Helm ---
  // Helm dome with 4-tone metallic specular curve
  head.oval(22.5, 11, 5.4, 5.8, '#64748b', '#f1f5f9', '#1e293b');
  // Fluted crest ridge along crown
  head.poly(
    [
      [18, 6],
      [25, 5],
      [27, 8],
      [20, 8],
    ],
    '#e2e8f0'
  );
  head.line(19, 6, 25, 6, '#fbbf24', 1);
  // Angled knight visor brow + cheekplates
  head.poly(
    [
      [20, 9],
      [28, 9],
      [28, 16],
      [21, 17],
    ],
    '#475569'
  );
  head.line(21, 9, 28, 9, '#f8fafc', 1);
  head.line(21, 10, 28, 10, '#d97706', 1); // Gold brow filigree
  // Deep dark visor eye-slit + resolute glowing amber/solar eyes
  head.rect(22, 11, 6, 2, '#090d16');
  head.set(24, 11, '#f59e0b');
  head.set(25, 11, '#fef08a');
  head.set(27, 11, '#f59e0b');
  // Chin bevor & vertical breather vents
  head.poly(
    [
      [22, 13],
      [28, 13],
      [27, 17],
      [22, 16],
    ],
    '#94a3b8'
  );
  head.line(25, 13, 25, 16, '#cbd5e1', 1);
  head.set(23, 14, '#1e293b');
  head.set(23, 15, '#1e293b');
  head.set(27, 14, '#1e293b');
  head.line(22, 16, 27, 16, '#d97706', 1);

  // --- 6. Sweeping Crimson-and-Gold Horsehair Plume (independent breeze layer) ---
  plume.poly(
    [
      [20, 6],
      [15, 4],
      [10, 6],
      [6, 11],
      [9, 13],
      [13, 10],
      [17, 10],
    ],
    '#dc2626'
  );
  plume.poly(
    [
      [19, 5],
      [14, 4],
      [10, 7],
      [14, 8],
    ],
    '#f97316'
  );
  plume.line(12, 6, 8, 10, '#fbbf24', 1);
  plume.line(16, 8, 10, 12, '#991b1b', 1.2);
  plume.rect(19, 5, 2, 2, '#fbbf24'); // Plume socket

  // --- 7. Ornate Royal Solar Kite Shield (front-left guard) ---
  shield.poly(
    [
      [14, 21],
      [23, 21],
      [23, 30],
      [18.5, 36],
      [14, 30],
    ],
    '#94a3b8'
  );
  // Cobalt shield field
  shield.poly(
    [
      [15, 22],
      [22, 22],
      [22, 29],
      [18.5, 34],
      [15, 29],
    ],
    '#1e3a8a'
  );
  // Metallic specular edge on left & top rim
  shield.line(14, 21, 23, 21, '#f8fafc', 1);
  shield.line(14, 21, 14, 30, '#e2e8f0', 1);
  shield.line(23, 22, 23, 30, '#334155', 1);
  // Gold corner rivets
  shield.set(15, 22, '#fbbf24');
  shield.set(22, 22, '#fbbf24');
  shield.set(18, 34, '#fbbf24');
  // Sculpted Golden Solar Emblem
  shield.oval(18.5, 27, 2.2, 2.2, '#f59e0b', '#fef08a', '#b45309');
  shield.set(18.5, 24, '#fbbf24');
  shield.set(18.5, 30, '#fbbf24');
  shield.set(16, 27, '#fbbf24');
  shield.set(21, 27, '#fbbf24');

  // --- 8. Solar Pyreblade Longsword (held high-ready, angled up-right) ---
  // Gauntleted hand gripping hilt
  sword.oval(31, 26, 2.1, 2, '#64748b', '#e2e8f0', '#1e293b');
  // Leather hilt + ruby pommel
  sword.line(28, 29, 32, 25, '#78350f', 2);
  sword.oval(27.5, 29.5, 1.5, 1.5, '#d97706', '#fef08a', '#92400e');
  sword.set(27, 29, '#ef4444');
  // Ornate winged golden crossguard
  sword.line(29, 21, 36, 28, '#d97706', 2);
  sword.line(29, 21, 35, 27, '#fef08a', 1);
  sword.set(32, 24, '#f97316'); // Solar gem at crossguard center
  // Double-edged forged steel blade (angled cleanly toward top-right)
  sword.poly(
    [
      [32, 23],
      [43, 7],
      [45, 5],
      [45, 8],
      [35, 25],
    ],
    '#cbd5e1'
  );
  // Bright upper edge + steel shadow lower edge + living ember fuller
  sword.line(32, 23, 45, 5, '#ffffff', 1);
  sword.line(35, 25, 45, 8, '#64748b', 1);
  sword.line(34, 22, 43, 9, '#f97316', 1);

  // --- 9. Ultimate Ignited Solar Pyreblade ---
  swordUlt.oval(31, 26, 2.1, 2, '#64748b', '#fef08a', '#1e293b');
  swordUlt.line(28, 29, 32, 25, '#78350f', 2);
  swordUlt.line(29, 21, 36, 28, '#f59e0b', 2.2);
  // Blazing fire aura around blade
  swordUlt.poly(
    [
      [30, 22],
      [42, 4],
      [47, 2],
      [47, 10],
      [36, 27],
    ],
    '#dc2626'
  );
  swordUlt.poly(
    [
      [32, 22],
      [43, 6],
      [46, 4],
      [45, 9],
      [35, 25],
    ],
    '#f97316'
  );
  swordUlt.line(33, 22, 45, 5, '#fef08a', 1.8);
  swordUlt.line(34, 21, 44, 7, '#ffffff', 1);
  swordUlt.set(38, 6, '#fbbf24', false);
  swordUlt.set(46, 13, '#f97316', false);

  // --- 10. Animated Emissive Glint Layer (pulsing blade ember + shield gem + visor) ---
  glint.set(43, 8, '#fef08a', false);
  glint.set(40, 12, '#fb923c', false);
  glint.set(37, 17, '#fef08a', false);
  glint.set(32, 24, '#fef08a', false);
  glint.set(18.5, 27, '#ffffff', false);
  glint.set(25, 11, '#fef08a', false);

  return {
    cape: cape.compile(INK),
    legLeft: legLeft.compile(INK),
    legRight: legRight.compile(INK),
    torso: torso.compile(INK),
    head: head.compile(INK),
    plume: plume.compile(INK),
    shield: shield.compile(INK),
    sword: sword.compile(INK),
    swordUltimate: swordUlt.compile(INK),
    bladeGlint: glint.compile(),
  };
}

function buildFemaleKnight(): KnightSpriteLayers {
  const cape = new PixelGrid(48, 48);
  const legLeft = new PixelGrid(48, 48);
  const legRight = new PixelGrid(48, 48);
  const torso = new PixelGrid(48, 48);
  const head = new PixelGrid(48, 48);
  const plume = new PixelGrid(48, 48);
  const shield = new PixelGrid(48, 48);
  const sword = new PixelGrid(48, 48);
  const swordUlt = new PixelGrid(48, 48);
  const glint = new PixelGrid(48, 48);

  // --- 1. Sweeping Midnight-Sapphire & Crimson-Lined Valkyrie Cloak ---
  cape.poly(
    [
      [18, 17],
      [12, 20],
      [6, 31],
      [5, 41],
      [11, 42],
      [16, 40],
      [20, 34],
      [21, 19],
    ],
    '#0f172a'
  );
  cape.poly(
    [
      [17, 18],
      [12, 21],
      [7, 32],
      [8, 40],
      [15, 39],
      [19, 32],
    ],
    '#1e3a8a'
  );
  // Frost-azure silk lining & specular folds
  cape.poly(
    [
      [8, 36],
      [13, 39],
      [17, 37],
      [18, 33],
    ],
    '#0284c7'
  );
  cape.line(15, 20, 9, 39, '#38bdf8', 1.1);
  cape.line(17, 21, 12, 38, '#172554', 1.4);
  cape.line(6, 40, 15, 40, '#e2e8f0', 1); // Silver hem embroidery

  // --- 2. Rear Armored Leg (Slender silver-pearl greave & heeled steel sabaton) ---
  legLeft.poly(
    [
      [17, 30],
      [21, 30],
      [20, 37],
      [16, 37],
    ],
    '#1e293b'
  );
  legLeft.oval(18, 35.5, 2, 1.7, '#94a3b8', '#f8fafc', '#334155');
  legLeft.poly(
    [
      [16, 37],
      [20, 37],
      [19, 42],
      [15, 42],
    ],
    '#64748b'
  );
  legLeft.line(17, 38, 16, 41, '#e2e8f0', 1);
  legLeft.poly(
    [
      [14, 41],
      [21, 41],
      [22, 43],
      [14, 43],
    ],
    '#334155'
  );
  legLeft.line(16, 41, 20, 41, '#e2e8f0', 1);

  // --- 3. Front Armored Leg (Planted forward Valkyrie greave) ---
  legRight.poly(
    [
      [22, 30],
      [26, 30],
      [27, 37],
      [23, 37],
    ],
    '#334155'
  );
  legRight.line(25, 31, 26, 36, '#94a3b8', 1);
  legRight.oval(25, 35.5, 2.2, 1.8, '#cbd5e1', '#ffffff', '#475569');
  legRight.set(25, 35, '#38bdf8'); // Frost sapphire knee jewel
  legRight.poly(
    [
      [23, 37],
      [27, 37],
      [28, 42],
      [23, 42],
    ],
    '#94a3b8'
  );
  legRight.line(25, 38, 26, 41, '#ffffff', 1.2);
  legRight.line(23, 38, 23, 41, '#334155', 1);
  legRight.poly(
    [
      [23, 41],
      [29, 41],
      [31, 43],
      [23, 43],
    ],
    '#475569'
  );
  legRight.line(24, 41, 29, 41, '#f8fafc', 1);

  // --- 4. Sleek Silver-Pearl & Frost-Sapphire Valkyrie Cuirass + Faulds ---
  torso.shadedRect(19, 16, 6, 3, '#f8fafc', '#cbd5e1', '#475569');
  torso.set(22, 17, '#38bdf8');
  // Tapered athletic Valkyrie breastplate
  torso.poly(
    [
      [17, 18],
      [27, 18],
      [26, 28],
      [18, 28],
    ],
    '#cbd5e1'
  );
  torso.line(25, 19, 24, 27, '#ffffff', 1.2);
  torso.line(18, 19, 19, 27, '#475569', 1.2);
  // Royal frost-sapphire chest filigree & diamond crest
  torso.poly(
    [
      [20, 20],
      [25, 20],
      [24, 27],
      [21, 27],
    ],
    '#1d4ed8'
  );
  torso.poly(
    [
      [22.5, 21],
      [24, 23],
      [22.5, 25],
      [21, 23],
    ],
    '#7dd3fc'
  );
  torso.set(22.5, 23, '#ffffff');
  // Sculpted silver waist sash & sapphire clasp
  torso.shadedRect(18, 27, 9, 3, '#38bdf8', '#0369a1', '#0c4a6e');
  torso.rect(22, 27, 2, 3, '#fbbf24');
  // Flowing split armored battle-skirt / faulds
  torso.poly(
    [
      [16, 29],
      [28, 29],
      [29, 35],
      [15, 35],
    ],
    '#1e3a8a'
  );
  torso.poly(
    [
      [17, 30],
      [21, 30],
      [20, 34],
      [16, 34],
    ],
    '#cbd5e1'
  );
  torso.poly(
    [
      [24, 30],
      [27, 30],
      [28, 34],
      [25, 34],
    ],
    '#e2e8f0'
  );
  torso.line(16, 35, 28, 35, '#7dd3fc', 1);
  // Winged silver Valkyrie pauldrons
  torso.oval(17, 20, 4, 3.2, '#cbd5e1', '#ffffff', '#475569');
  torso.line(14, 21, 20, 21, '#38bdf8', 1);
  torso.oval(27, 20, 3.2, 2.6, '#94a3b8', '#f8fafc', '#334155');
  torso.line(27, 22, 31, 26, '#cbd5e1', 2.8);
  torso.line(28, 22, 31, 25, '#ffffff', 1);

  // --- 5. Open-Faced Valkyrie Circlet Helm + Heroic Shaded Face ---
  // Sculpted head & warm skin shading
  head.oval(23, 12, 4.4, 4.8, '#f6c7a8', '#fde4cf', '#d49471');
  // Sharp resolute sapphire-ice eyes & expressive brow
  head.line(23, 10, 26, 10, '#78350f', 1);
  head.set(24, 11, '#0284c7');
  head.set(25, 11, '#e0f2fe');
  head.set(27, 11, '#0284c7');
  head.set(23, 11, '#1e293b'); // Eyelash depth
  head.set(26, 14, '#c0785a'); // Subtle determined lip
  // Sculpted golden hair crown & side bangs framing face
  head.poly(
    [
      [18, 8],
      [25, 6],
      [28, 9],
      [26, 10],
      [21, 10],
      [19, 14],
      [17, 12],
    ],
    '#f59e0b'
  );
  head.line(19, 8, 25, 7, '#fef08a', 1.2);
  head.line(20, 10, 19, 14, '#d97706', 1);
  // Silver-Pearl Valkyrie Winged Tiara / Circlet Helm
  head.poly(
    [
      [18, 7],
      [26, 6],
      [28, 9],
      [24, 9],
      [19, 9],
    ],
    '#e2e8f0'
  );
  head.line(19, 7, 26, 7, '#ffffff', 1);
  head.set(25, 8, '#38bdf8'); // Central glacier sapphire gem
  // Swept silver Valkyrie ear-wing on temple
  head.poly(
    [
      [19, 10],
      [15, 6],
      [14, 9],
      [18, 12],
    ],
    '#f1f5f9'
  );
  head.line(15, 7, 18, 10, '#7dd3fc', 1);

  // --- 6. Flowing Golden Valkyrie Hair & Frost-Blue Ribbon (independent breeze layer) ---
  plume.poly(
    [
      [19, 8],
      [13, 9],
      [8, 15],
      [7, 23],
      [11, 25],
      [14, 21],
      [17, 17],
      [19, 12],
    ],
    '#eab308'
  );
  plume.line(17, 9, 10, 18, '#fef08a', 1.4);
  plume.line(15, 11, 9, 22, '#ca8a04', 1.3);
  plume.line(18, 13, 12, 23, '#facc15', 1.1);
  // Fluttering frost-azure ribbon tail
  plume.line(16, 7, 9, 5, '#38bdf8', 1.4);
  plume.line(9, 5, 5, 8, '#7dd3fc', 1.1);

  // --- 7. Slender Valkyrie Teardrop Frost Shield ---
  shield.poly(
    [
      [14, 21],
      [22, 21],
      [22, 29],
      [18, 36],
      [14, 29],
    ],
    '#e2e8f0'
  );
  shield.poly(
    [
      [15, 22],
      [21, 22],
      [21, 28],
      [18, 34],
      [15, 28],
    ],
    '#0369a1'
  );
  shield.line(14, 21, 22, 21, '#ffffff', 1);
  shield.line(14, 21, 14, 29, '#f8fafc', 1);
  shield.line(22, 22, 22, 29, '#475569', 1);
  // Glowing Frost-Star Emblem
  shield.poly(
    [
      [18, 23],
      [20, 27],
      [18, 31],
      [16, 27],
    ],
    '#7dd3fc'
  );
  shield.rect(17.5, 26.5, 1.5, 1.5, '#ffffff');
  shield.set(18, 23, '#e0f2fe');
  shield.set(18, 31, '#e0f2fe');

  // --- 8. Glacial Frostblade Knightly Broadsword/Rapier ---
  sword.oval(31, 26, 1.9, 1.9, '#cbd5e1', '#ffffff', '#475569');
  sword.line(28, 29, 32, 25, '#1e3a8a', 1.8);
  sword.oval(27.5, 29.5, 1.4, 1.4, '#38bdf8', '#e0f2fe', '#0369a1');
  // Swept silver-and-sapphire Valkyrie crossguard
  sword.line(29, 21, 36, 28, '#cbd5e1', 1.9);
  sword.line(29, 21, 35, 27, '#ffffff', 1);
  sword.set(32, 24, '#38bdf8');
  // Slender crystalline-edged frost-steel blade
  sword.poly(
    [
      [32, 23],
      [43, 6],
      [46, 4],
      [45, 7],
      [34, 25],
    ],
    '#bae6fd'
  );
  sword.line(32, 23, 46, 4, '#ffffff', 1);
  sword.line(34, 25, 45, 7, '#0284c7', 1);
  sword.line(34, 22, 43, 8, '#38bdf8', 1);

  // --- 9. Ultimate Radiant Glacial Frostblade ---
  swordUlt.oval(31, 26, 2, 2, '#e0f2fe', '#ffffff', '#0369a1');
  swordUlt.line(28, 29, 32, 25, '#1e3a8a', 1.8);
  swordUlt.line(29, 21, 36, 28, '#7dd3fc', 2.2);
  swordUlt.poly(
    [
      [30, 22],
      [42, 3],
      [47, 1],
      [46, 9],
      [35, 26],
    ],
    '#0284c7'
  );
  swordUlt.poly(
    [
      [32, 22],
      [43, 5],
      [46, 3],
      [45, 8],
      [35, 25],
    ],
    '#7dd3fc'
  );
  swordUlt.line(33, 22, 46, 3, '#ffffff', 1.5);
  swordUlt.set(39, 5, '#e0f2fe', false);
  swordUlt.set(46, 12, '#38bdf8', false);

  // --- 10. Animated Emissive Glint Layer ---
  glint.set(44, 6, '#ffffff', false);
  glint.set(40, 12, '#7dd3fc', false);
  glint.set(36, 18, '#e0f2fe', false);
  glint.set(32, 24, '#e0f2fe', false);
  glint.set(18, 27, '#ffffff', false);
  glint.set(25, 8, '#7dd3fc', false);

  return {
    cape: cape.compile(INK),
    legLeft: legLeft.compile(INK),
    legRight: legRight.compile(INK),
    torso: torso.compile(INK),
    head: head.compile(INK),
    plume: plume.compile(INK),
    shield: shield.compile(INK),
    sword: sword.compile(INK),
    swordUltimate: swordUlt.compile(INK),
    bladeGlint: glint.compile(),
  };
}

function buildStormTemplar(): KnightSpriteLayers {
  const cape = new PixelGrid(48, 48);
  const legLeft = new PixelGrid(48, 48);
  const legRight = new PixelGrid(48, 48);
  const torso = new PixelGrid(48, 48);
  const head = new PixelGrid(48, 48);
  const plume = new PixelGrid(48, 48);
  const shield = new PixelGrid(48, 48);
  const sword = new PixelGrid(48, 48);
  const swordUlt = new PixelGrid(48, 48);
  const glint = new PixelGrid(48, 48);

  // --- 1. Sweeping Ivory-Gold & Storm-Indigo Paladin Mantle ---
  cape.poly(
    [
      [18, 17],
      [11, 20],
      [6, 31],
      [4, 40],
      [11, 42],
      [16, 40],
      [20, 34],
      [21, 19],
    ],
    '#e2e8f0'
  );
  // Deep indigo storm lining along lower fold
  cape.poly(
    [
      [7, 36],
      [12, 40],
      [17, 38],
      [19, 34],
      [14, 34],
    ],
    '#312e81'
  );
  cape.line(16, 19, 9, 39, '#94a3b8', 1.4);
  cape.line(13, 21, 7, 37, '#ffffff', 1.2);
  cape.line(18, 22, 13, 38, '#cbd5e1', 1.1);
  // Electric gold trim along hem
  cape.line(5, 40, 15, 40, '#eab308', 1.2);
  cape.set(10, 41, '#fef08a');

  // --- 2. Rear Armored Leg (Gilded Bronze & Indigo Greave) ---
  legLeft.poly(
    [
      [16, 30],
      [21, 30],
      [20, 37],
      [15, 37],
    ],
    '#312e81'
  );
  legLeft.oval(17.5, 36, 2.3, 1.9, '#b45309', '#fde047', '#78350f');
  legLeft.poly(
    [
      [15, 37],
      [20, 37],
      [19, 42],
      [14, 42],
    ],
    '#92400e'
  );
  legLeft.line(16, 38, 15, 41, '#fbbf24', 1);
  legLeft.poly(
    [
      [13, 41],
      [21, 41],
      [22, 43],
      [13, 43],
    ],
    '#451a03'
  );
  legLeft.line(15, 41, 20, 41, '#facc15', 1);

  // --- 3. Front Armored Leg (Planted Paladin Sabaton) ---
  legRight.poly(
    [
      [22, 30],
      [27, 30],
      [28, 37],
      [23, 37],
    ],
    '#3730a3'
  );
  legRight.line(25, 31, 26, 36, '#818cf8', 1.2);
  legRight.oval(25.5, 36, 2.5, 2, '#d97706', '#fef08a', '#78350f');
  legRight.set(26, 35, '#ffffff');
  legRight.poly(
    [
      [23, 37],
      [28, 37],
      [29, 42],
      [23, 42],
    ],
    '#b45309'
  );
  legRight.line(26, 38, 27, 41, '#fde047', 1.3);
  legRight.poly(
    [
      [23, 41],
      [30, 41],
      [32, 43],
      [23, 43],
    ],
    '#78350f'
  );
  legRight.line(25, 41, 30, 41, '#fde047', 1);

  // --- 4. Gilded Storm Templar Cuirass & Winged Pauldrons ---
  torso.shadedRect(19, 16, 7, 3, '#fde047', '#d97706', '#78350f');
  torso.poly(
    [
      [16, 18],
      [28, 18],
      [27, 29],
      [17, 29],
    ],
    '#d97706'
  );
  // Deep indigo Templar surcoat with glowing gold lightning bolt sigil
  torso.poly(
    [
      [20, 19],
      [26, 19],
      [25, 29],
      [20, 29],
    ],
    '#312e81'
  );
  torso.line(24, 20, 21, 23, '#facc15', 1.2);
  torso.line(21, 23, 24, 24, '#fef08a', 1.2);
  torso.line(24, 24, 22, 27, '#facc15', 1.2);
  torso.line(27, 19, 26, 27, '#fef08a', 1.2);
  torso.line(17, 19, 18, 27, '#78350f', 1.2);
  // Golden waist belt & storm sapphire clasp
  torso.shadedRect(17, 28, 11, 3, '#facc15', '#b45309', '#451a03');
  torso.rect(22, 28, 3, 3, '#38bdf8');
  torso.set(23, 29, '#ffffff');
  // Layered gold-trimmed Templar tabard
  torso.poly(
    [
      [16, 30],
      [28, 30],
      [29, 34],
      [15, 34],
    ],
    '#b45309'
  );
  torso.poly(
    [
      [20, 31],
      [25, 31],
      [25, 36],
      [20, 36],
    ],
    '#f8fafc'
  );
  torso.line(20, 35, 25, 35, '#eab308', 1);
  // Broad gilded Templar pauldrons
  torso.oval(16.5, 20.5, 4.5, 3.6, '#d97706', '#fef08a', '#78350f');
  torso.line(13, 22, 20, 22, '#312e81', 1.2);
  torso.oval(27.5, 20.5, 3.5, 3, '#b45309', '#fde047', '#78350f');
  torso.line(28, 22, 31, 26, '#d97706', 3.2);
  torso.line(29, 22, 32, 25, '#fef08a', 1);

  // --- 5. Winged Golden Greathelm with Glowing Electric Eyes ---
  head.oval(22.5, 11, 5.4, 5.8, '#d97706', '#fef08a', '#78350f');
  head.poly(
    [
      [20, 9],
      [28, 9],
      [28, 16],
      [21, 17],
    ],
    '#b45309'
  );
  head.line(21, 9, 28, 9, '#fef9c3', 1);
  // T-visor slit with crackling electric cyan-gold eyes
  head.rect(22, 11, 6, 2, '#0f172a');
  head.rect(24, 12, 2, 4, '#0f172a');
  head.set(23, 11, '#38bdf8');
  head.set(24, 11, '#ffffff');
  head.set(26, 11, '#facc15');
  head.set(27, 11, '#ffffff');
  head.line(22, 16, 27, 16, '#fde047', 1);
  // Swept Valkyrie-Paladin golden side wing on helm
  head.poly(
    [
      [20, 10],
      [15, 4],
      [13, 7],
      [17, 12],
    ],
    '#fef08a'
  );
  head.line(15, 5, 19, 10, '#f59e0b', 1);

  // --- 6. Crackling Electric Gold & Indigo Helm Crest Plume ---
  plume.poly(
    [
      [20, 5],
      [15, 2],
      [9, 5],
      [6, 10],
      [10, 12],
      [14, 9],
      [18, 9],
    ],
    '#4f46e5'
  );
  plume.line(19, 4, 11, 6, '#facc15', 1.5);
  plume.line(13, 6, 8, 10, '#fef08a', 1.1);
  plume.rect(19, 5, 2, 2, '#fde047');

  // --- 7. Gilded Storm Tower Kite Shield ---
  shield.poly(
    [
      [14, 21],
      [23, 21],
      [23, 30],
      [18.5, 36],
      [14, 30],
    ],
    '#facc15'
  );
  shield.poly(
    [
      [15, 22],
      [22, 22],
      [22, 29],
      [18.5, 34],
      [15, 29],
    ],
    '#312e81'
  );
  shield.line(14, 21, 23, 21, '#fef9c3', 1);
  shield.line(14, 21, 14, 30, '#fde047', 1);
  // Lightning bolt emblem across shield face
  shield.line(19.5, 23, 16.5, 27, '#fef08a', 1.4);
  shield.line(16.5, 27, 20, 27.5, '#facc15', 1.3);
  shield.line(20, 27.5, 17.5, 32, '#fef08a', 1.4);

  // --- 8. Stormcaller Jagged Thunderblade ---
  sword.oval(31, 26, 2.1, 2, '#d97706', '#fef08a', '#78350f');
  sword.line(28, 29, 32, 25, '#312e81', 2);
  sword.oval(27.5, 29.5, 1.5, 1.5, '#facc15', '#ffffff', '#b45309');
  sword.line(29, 21, 36, 28, '#eab308', 2.1);
  sword.line(29, 21, 35, 27, '#fef9c3', 1);
  sword.set(32, 24, '#38bdf8');
  // Broad storm-forged blade with jagged lightning fuller
  sword.poly(
    [
      [32, 23],
      [42, 7],
      [46, 4],
      [45, 9],
      [35, 25],
    ],
    '#e2e8f0'
  );
  sword.line(32, 23, 46, 4, '#ffffff', 1);
  sword.line(35, 25, 45, 9, '#4f46e5', 1);
  sword.line(34, 22, 38, 16, '#facc15', 1.2);
  sword.line(38, 16, 40, 15, '#fef08a', 1);
  sword.line(40, 15, 44, 7, '#facc15', 1.2);

  // --- 9. Ultimate Overcharged Thunderbolt Blade ---
  swordUlt.oval(31, 26, 2.1, 2, '#facc15', '#ffffff', '#78350f');
  swordUlt.line(28, 29, 32, 25, '#312e81', 2);
  swordUlt.line(29, 21, 36, 28, '#fef08a', 2.4);
  swordUlt.poly(
    [
      [30, 22],
      [41, 3],
      [47, 1],
      [47, 10],
      [36, 27],
    ],
    '#4f46e5'
  );
  swordUlt.poly(
    [
      [32, 22],
      [43, 5],
      [46, 3],
      [45, 9],
      [35, 25],
    ],
    '#facc15'
  );
  swordUlt.line(33, 22, 46, 3, '#ffffff', 1.6);
  swordUlt.line(35, 11, 39, 7, '#fef08a', 1);
  swordUlt.line(43, 14, 47, 11, '#38bdf8', 1);

  // --- 10. Animated Emissive Electric Glints ---
  glint.set(44, 6, '#ffffff', false);
  glint.set(40, 12, '#fef08a', false);
  glint.set(36, 17, '#38bdf8', false);
  glint.set(18, 27, '#ffffff', false);
  glint.set(24, 11, '#fef08a', false);
  glint.set(27, 11, '#38bdf8', false);

  return {
    cape: cape.compile(INK),
    legLeft: legLeft.compile(INK),
    legRight: legRight.compile(INK),
    torso: torso.compile(INK),
    head: head.compile(INK),
    plume: plume.compile(INK),
    shield: shield.compile(INK),
    sword: sword.compile(INK),
    swordUltimate: swordUlt.compile(INK),
    bladeGlint: glint.compile(),
  };
}

function buildShadowNightblade(): KnightSpriteLayers {
  const cape = new PixelGrid(48, 48);
  const legLeft = new PixelGrid(48, 48);
  const legRight = new PixelGrid(48, 48);
  const torso = new PixelGrid(48, 48);
  const head = new PixelGrid(48, 48);
  const plume = new PixelGrid(48, 48);
  const shield = new PixelGrid(48, 48);
  const sword = new PixelGrid(48, 48);
  const swordUlt = new PixelGrid(48, 48);
  const glint = new PixelGrid(48, 48);

  // --- 1. Tattered Obsidian & Amethyst Shadowcloak ---
  cape.poly(
    [
      [18, 17],
      [11, 20],
      [5, 31],
      [4, 41],
      [9, 39],
      [12, 42],
      [16, 39],
      [20, 34],
      [21, 19],
    ],
    '#1e1b4b'
  );
  cape.poly(
    [
      [7, 35],
      [12, 40],
      [16, 37],
      [18, 33],
    ],
    '#581c87'
  );
  cape.line(15, 20, 8, 38, '#7e22ce', 1.2);
  cape.line(17, 21, 12, 39, '#0f0a1e', 1.5);
  cape.line(6, 39, 15, 39, '#c084fc', 1);

  // --- 2. Rear Agile Leg (Darksteel Shin Guard & Assassin Boot) ---
  legLeft.poly(
    [
      [16, 30],
      [21, 30],
      [20, 37],
      [15, 37],
    ],
    '#1e1b4b'
  );
  legLeft.oval(17.5, 36, 2, 1.7, '#312e81', '#a855f7', '#0f0a1e');
  legLeft.poly(
    [
      [15, 37],
      [20, 37],
      [19, 42],
      [14, 42],
    ],
    '#1f2937'
  );
  legLeft.line(16, 38, 15, 41, '#6b7280', 1);
  legLeft.poly(
    [
      [13, 41],
      [21, 41],
      [22, 43],
      [13, 43],
    ],
    '#0f172a'
  );
  legLeft.line(15, 41, 20, 41, '#a855f7', 1);

  // --- 3. Front Agile Leg ---
  legRight.poly(
    [
      [22, 30],
      [26, 30],
      [27, 37],
      [23, 37],
    ],
    '#1f2937'
  );
  legRight.oval(25, 36, 2.2, 1.8, '#4c1d95', '#e879f9', '#1e1b4b');
  legRight.poly(
    [
      [23, 37],
      [27, 37],
      [28, 42],
      [23, 42],
    ],
    '#334155'
  );
  legRight.line(25, 38, 26, 41, '#c084fc', 1.1);
  legRight.poly(
    [
      [23, 41],
      [30, 41],
      [32, 43],
      [23, 43],
    ],
    '#111827'
  );
  legRight.line(25, 41, 30, 41, '#a855f7', 1);

  // --- 4. Sleek Obsidian Brigandine & Violet Runic Sash ---
  torso.shadedRect(19, 16, 7, 3, '#7e22ce', '#581c87', '#1e1b4b');
  torso.poly(
    [
      [17, 18],
      [27, 18],
      [26, 29],
      [18, 29],
    ],
    '#1f2937'
  );
  // Diagonal darksteel straps & glowing violet crescent sigil
  torso.line(18, 19, 26, 27, '#4c1d95', 1.6);
  torso.line(19, 19, 25, 25, '#a855f7', 1);
  torso.set(22, 22, '#f5d0fe');
  torso.line(26, 19, 25, 27, '#64748b', 1);
  // Shadow sash & silver skull-clasp
  torso.shadedRect(17, 28, 10, 3, '#9333ea', '#581c87', '#1e1b4b');
  torso.rect(22, 28, 2, 3, '#e2e8f0');
  // Split shadow coat-tails
  torso.poly(
    [
      [16, 30],
      [28, 30],
      [29, 35],
      [24, 34],
      [22, 36],
      [19, 34],
      [15, 35],
    ],
    '#1e1b4b'
  );
  torso.line(16, 34, 28, 34, '#a855f7', 1);
  // Spiked darksteel pauldrons
  torso.oval(17, 20, 4.1, 3.2, '#334155', '#94a3b8', '#0f172a');
  torso.line(14, 21, 20, 21, '#c084fc', 1);
  torso.oval(27, 20, 3.2, 2.7, '#1f2937', '#64748b', '#0f172a');
  torso.line(27, 22, 31, 26, '#334155', 2.9);
  torso.line(28, 22, 31, 25, '#c084fc', 1);

  // --- 5. Hooded Shadow Cowl & Glowing Amethyst Eyes ---
  head.poly(
    [
      [17, 15],
      [17, 9],
      [22, 5],
      [28, 7],
      [29, 13],
      [27, 17],
      [19, 17],
    ],
    '#1e1b4b'
  );
  head.line(18, 8, 27, 7, '#7e22ce', 1.2);
  head.line(21, 6, 28, 8, '#c084fc', 1);
  // Deep shadow inside hood + fierce glowing magenta-violet eyes
  head.poly(
    [
      [21, 9],
      [28, 9],
      [28, 16],
      [21, 16],
    ],
    '#090714'
  );
  head.set(23, 11, '#c084fc');
  head.set(24, 11, '#ffffff');
  head.set(26, 11, '#e879f9');
  head.set(27, 11, '#ffffff');
  // Lower darksteel face mask
  head.poly(
    [
      [22, 13],
      [28, 13],
      [27, 16],
      [22, 16],
    ],
    '#334155'
  );
  head.line(22, 14, 27, 14, '#a855f7', 1);

  // --- 6. Flowing Violet-Crimson Shadow Scarf Tails (breeze layer) ---
  plume.poly(
    [
      [19, 14],
      [13, 13],
      [7, 16],
      [5, 20],
      [9, 21],
      [14, 18],
      [18, 17],
    ],
    '#7e22ce'
  );
  plume.line(17, 14, 8, 17, '#e879f9', 1.3);
  plume.line(16, 16, 7, 20, '#581c87', 1.2);

  // --- 7. Runic Crescent Shadow Buckler ---
  shield.oval(18.5, 27.5, 4.5, 5.5, '#1e1b4b', '#7e22ce', '#090714');
  shield.oval(18.5, 27.5, 3.3, 4.3, '#312e81', '#a855f7', '#1e1b4b');
  // Glowing crescent moon sigil
  shield.line(18, 24, 16.5, 27.5, '#f5d0fe', 1.3);
  shield.line(16.5, 27.5, 18, 31, '#f5d0fe', 1.3);
  shield.set(20, 27.5, '#e879f9');

  // --- 8. Curved Eclipse Voidblade Katana ---
  sword.oval(31, 26, 1.9, 1.9, '#334155', '#c084fc', '#0f172a');
  sword.line(28, 29, 32, 25, '#581c87', 1.8);
  sword.oval(27.5, 29.5, 1.3, 1.3, '#a855f7', '#f5d0fe', '#3b0764');
  // Sleek darksteel tsuba guard
  sword.line(30, 22, 35, 27, '#4c1d95', 1.9);
  sword.set(32.5, 24.5, '#e879f9');
  // Wicked curved obsidian-and-amethyst runeblade
  sword.poly(
    [
      [32, 23],
      [39, 13],
      [45, 4],
      [46, 6],
      [41, 15],
      [34, 25],
    ],
    '#312e81'
  );
  sword.line(32, 23, 45, 4, '#f5d0fe', 1.1);
  sword.line(34, 24, 46, 6, '#a855f7', 1);

  // --- 9. Ultimate Eclipse Voidblade ---
  swordUlt.oval(31, 26, 2, 2, '#7e22ce', '#f5d0fe', '#1e1b4b');
  swordUlt.line(28, 29, 32, 25, '#581c87', 1.8);
  swordUlt.line(30, 22, 35, 27, '#e879f9', 2.2);
  swordUlt.poly(
    [
      [30, 22],
      [39, 9],
      [47, 1],
      [47, 9],
      [36, 26],
    ],
    '#581c87'
  );
  swordUlt.poly(
    [
      [32, 22],
      [41, 9],
      [46, 3],
      [45, 8],
      [35, 25],
    ],
    '#c084fc'
  );
  swordUlt.line(33, 22, 46, 3, '#ffffff', 1.4);
  swordUlt.set(38, 6, '#e879f9', false);
  swordUlt.set(45, 13, '#a855f7', false);

  // --- 10. Animated Emissive Void Glints ---
  glint.set(44, 6, '#ffffff', false);
  glint.set(40, 12, '#e879f9', false);
  glint.set(36, 18, '#c084fc', false);
  glint.set(17, 27, '#f5d0fe', false);
  glint.set(24, 11, '#f5d0fe', false);
  glint.set(27, 11, '#e879f9', false);

  return {
    cape: cape.compile(INK),
    legLeft: legLeft.compile(INK),
    legRight: legRight.compile(INK),
    torso: torso.compile(INK),
    head: head.compile(INK),
    plume: plume.compile(INK),
    shield: shield.compile(INK),
    sword: sword.compile(INK),
    swordUltimate: swordUlt.compile(INK),
    bladeGlint: glint.compile(),
  };
}

export const KNIGHT_SPRITES: Record<CharacterGender, KnightSpriteLayers> = {
  male: buildMaleKnight(),
  female: buildFemaleKnight(),
  storm: buildStormTemplar(),
  shadow: buildShadowNightblade(),
};
