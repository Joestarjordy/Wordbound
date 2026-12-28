import { CharacterGender, EnemyAnimState } from '../types/game';

export type KnightMagicType = 'fire' | 'frost' | 'lightning' | 'shadow';

export interface KnightSkillInfo {
  gender: CharacterGender;
  title: string;
  archetype: string;
  armorDesc: string;
  skillName: string;
  magicType: KnightMagicType;
  magicLabel: string;
  emoji: string;
  shortDesc: string;
  deathEffectLabel: string;
  victoryVerb: string;
  enemyDeathState: Extract<EnemyAnimState, 'burned' | 'frozen' | 'shocked' | 'shadowed'>;
  cutInSubtitle: string;
  accentColor: string;
  primaryHex: string;
  coreHex: string;
  deepHex: string;
}

export const HERO_ROSTER: readonly CharacterGender[] = [
  'male',
  'female',
  'storm',
  'shadow',
];

export const KNIGHT_SKILLS: Record<CharacterGender, KnightSkillInfo> = {
  male: {
    gender: 'male',
    title: 'SOLAR KNIGHT',
    archetype: 'Pyreblade Vanguard',
    armorDesc: 'Silver Plate & Royal Blue Cape',
    skillName: 'INFERNO EXCALIBUR',
    magicType: 'fire',
    magicLabel: 'Fire Sword Magic',
    emoji: '🔥',
    shortDesc:
      'Crack a word on your 1st try to call a massive roaring fire hurricane that engulfs and burns the enemy.',
    deathEffectLabel: 'BURNED TO ASHES',
    victoryVerb: 'BURNED!',
    enemyDeathState: 'burned',
    cutInSubtitle: 'FIRE HURRICANE — ENGULFED IN A BLAZING TORNADO',
    accentColor: '#fb923c',
    primaryHex: '#f97316',
    coreHex: '#fef08a',
    deepHex: '#dc2626',
  },
  female: {
    gender: 'female',
    title: 'FROST VALKYRIE',
    archetype: 'Frostblade Valkyrie',
    armorDesc: 'Pearl Silver Plate & Azure Cloak',
    skillName: 'GLACIAL EXCALIBUR',
    magicType: 'frost',
    magicLabel: 'Frost Sword Magic',
    emoji: '❄️',
    shortDesc:
      'Crack a word on your 1st try to summon razor-sharp ice spikes erupting from the ground beneath the enemy.',
    deathEffectLabel: 'FROZEN SOLID',
    victoryVerb: 'FROZEN!',
    enemyDeathState: 'frozen',
    cutInSubtitle: 'RISING GLACIER SPIKES — IMPALED & FROZEN SOLID',
    accentColor: '#38bdf8',
    primaryHex: '#38bdf8',
    coreHex: '#e0f2fe',
    deepHex: '#0284c7',
  },
  storm: {
    gender: 'storm',
    title: 'STORM TEMPLAR',
    archetype: 'Thunderblade Paladin',
    armorDesc: 'Gilded Bronze Plate & Ivory Mantle',
    skillName: 'THUNDERBOLT JUDGMENT',
    magicType: 'lightning',
    magicLabel: 'Storm Sword Magic',
    emoji: '⚡',
    shortDesc:
      'Crack a word on your 1st try to raise your blade skyward and call down striking thunderbolts on the enemy.',
    deathEffectLabel: 'ELECTROCUTED',
    victoryVerb: 'SHOCKED!',
    enemyDeathState: 'shocked',
    cutInSubtitle: 'THUNDERBOLT CALL — STRUCK DOWN BY SKY LIGHTNING',
    accentColor: '#facc15',
    primaryHex: '#eab308',
    coreHex: '#fef9c3',
    deepHex: '#4f46e5',
  },
  shadow: {
    gender: 'shadow',
    title: 'SHADOW NIGHTBLADE',
    archetype: 'Umbral Assassin-Knight',
    armorDesc: 'Obsidian Hood & Amethyst Shadowcloak',
    skillName: 'UMBRAL ECLIPSE',
    magicType: 'shadow',
    magicLabel: 'Shadow Void Magic',
    emoji: '🌙',
    shortDesc:
      'Crack a word on your 1st try to summon giant shadow hands from the void to grab and crush the enemy.',
    deathEffectLabel: 'CRUSHED BY SHADOW HANDS',
    victoryVerb: 'BANISHED!',
    enemyDeathState: 'shadowed',
    cutInSubtitle: 'UMBRAL SUMMON — DRAGGED DOWN BY SHADOW HANDS',
    accentColor: '#c084fc',
    primaryHex: '#a855f7',
    coreHex: '#f5d0fe',
    deepHex: '#581c87',
  },
};
