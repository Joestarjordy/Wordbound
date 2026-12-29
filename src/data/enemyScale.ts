import { Enemy } from '../types/game';

/**
 * Base combat display size (in px at 1.0x stage scale) for every enemy and boss,
 * calibrated against the redesigned 48x48 armored Knight (`KNIGHT_BASE_COMBAT_SIZE = 114`,
 * visible standing height ~90px) so compact creatures stay smaller, humanoids stand
 * eye-to-eye with the Knight, heavy monsters & drakes tower realistically like beasts/dragons,
 * and mythic bosses dominate the arena.
 */
export const KNIGHT_BASE_COMBAT_SIZE = 114;
export const KNIGHT_BASE_EXPLORE_SIZE = 136;

export const ENEMY_BASE_COMBAT_SIZE: Record<Enemy['spriteType'], number> = {
  // Compact / squat monsters (shorter than the Knight)
  slime: 86,
  imp: 92,
  goblin: 94,
  mimic: 98,
  mushroom: 98,

  // Large quadruped / chitinous predators (menacing beast bulk)
  spider: 106,
  wolf: 108,
  frost_wolf: 118,
  scorpion: 114,

  // Humanoid / winged / spectral combatants (matching or slightly exceeding Knight stature)
  bandit: 114,
  skeleton: 114,
  cultist: 118,
  vampire: 120,
  elemental: 122,
  cryomancer: 124,
  wraith: 124,
  draugr: 132,
  orc: 132,
  harpy: 138,

  // Towering heavy monsters & dragon-class common foes
  minotaur: 156,
  golem: 158,
  drake: 174,

  // Boss Warlords & Undead Sovereigns (~1.5x - 1.7x Knight height)
  boss_lich: 162,
  boss_deathknight: 168,
  boss_overlord: 176,
  boss_ogre: 178,

  // Colossal Mythic Bosses (~1.75x - 2.0x Knight height)
  boss_phoenix: 188,
  boss_treant: 196,
  boss_yeti: 198,
  boss_titan: 200,
  boss_wyrm: 204,
  boss_dragon: 212,
};

export function getEnemyBaseSize(spriteType: Enemy['spriteType']): number {
  return ENEMY_BASE_COMBAT_SIZE[spriteType];
}

export function getEnemyDisplaySize(
  spriteType: Enemy['spriteType'],
  inCombat: boolean,
  sceneScale: number
): number {
  const base = ENEMY_BASE_COMBAT_SIZE[spriteType];
  const exploreBoost = inCombat ? 1 : 1.08;
  return Math.round(base * exploreBoost * sceneScale);
}
