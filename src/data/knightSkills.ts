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
      'Crack a word on your 1st try to ignite your blade in solar fire and burn enemies to ashes.',
    deathEffectLabel: 'BURNED TO ASHES',
    victoryVerb: 'BURNED!',
    enemyDeathState: 'burned',
    cutInSubtitle: 'FIRE SWORD MAGIC — INCINERATED TO ASHES',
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
      'Crack a word on your 1st try to imbue your blade with arcane frost and freeze enemies solid.',
    deathEffectLabel: 'FROZEN SOLID',
    victoryVerb: 'FROZEN!',
    enemyDeathState: 'frozen',
    cutInSubtitle: 'FROST SWORD MAGIC — SHATTERED IN ICE',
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
      'Crack a word on your 1st try to call down sky-splitting thunder and electrocute enemies instantly.',
    deathEffectLabel: 'ELECTROCUTED',
    victoryVerb: 'SHOCKED!',
    enemyDeathState: 'shocked',
    cutInSubtitle: 'STORM SWORD MAGIC — STRUCK BY LIGHTNING',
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
      'Crack a word on your 1st try to cleave through the void and banish enemies into shadow.',
    deathEffectLabel: 'CONSUMED BY SHADOW',
    victoryVerb: 'BANISHED!',
    enemyDeathState: 'shadowed',
    cutInSubtitle: 'SHADOW VOID MAGIC — ERASED IN ECLIPSE',
    accentColor: '#c084fc',
    primaryHex: '#a855f7',
    coreHex: '#f5d0fe',
    deepHex: '#581c87',
  },
};
