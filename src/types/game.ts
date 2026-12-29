export type CharacterGender = 'male' | 'female' | 'storm' | 'shadow';
export type CharacterClass = 'knight';
export type DifficultyLevel = 'easy' | 'medium' | 'hard';
export type GameMode = 'campaign' | 'endless';
export type KnightAnimState =
  | 'walk'
  | 'idle'
  | 'attack'
  | 'ultimate'
  | 'counter'
  | 'hurt'
  | 'victory'
  | 'defeat';
export type EnemyAnimState =
  | 'idle'
  | 'attack'
  | 'block'
  | 'ultimate'
  | 'hurt'
  | 'defeated'
  | 'burned'
  | 'frozen'
  | 'shocked'
  | 'shadowed';

export interface WordEntry {
  word: string; // 4 to 8 uppercase letters
  definition: string;
  partOfSpeech: string;
  example: string;
  difficulty: DifficultyLevel;
}

export interface CodexEntry extends WordEntry {
  unlockedAt: number;
  timesEncountered: number;
  timesSolved: number;
  fewestGuesses: number;
}

export interface PlayerStats {
  battlesWon: number;
  battlesLost: number;
  totalGuesses: number;
  bossDefeats: number;
  currentStreak: number;
  highestStreak: number;
}

export interface PlayerProfile {
  characterClass: CharacterClass;
  gender: CharacterGender;
  totalPoints: number;
  unlockedDifficulties: DifficultyLevel[];
  currentDifficulty: DifficultyLevel;
  stageProgress: Record<DifficultyLevel, { currentStage: number; maxStageReached: number }>;
  campaignCompletedStages: Record<DifficultyLevel, number[]>;
  campaignKnightHp: Record<DifficultyLevel, number>;
  campaignRegensLeft: Record<DifficultyLevel, number>;
  endlessBestWave: Record<DifficultyLevel, number>;
  seenStoryIds: string[];
  hasSeenTutorial: boolean;
  codex: Record<string, CodexEntry>;
  stats: PlayerStats;
  soundSettings: {
    bgmMuted: boolean;
    sfxMuted: boolean;
    volume: number;
  };
}

export type EnemyType = 'minion' | 'bandit' | 'boss';

export interface Enemy {
  id: string;
  name: string;
  title: string;
  type: EnemyType;
  maxHp: number;
  attack: number; // 50 damage base for all enemies and bosses
  spriteType: 
    | 'goblin' 
    | 'bandit' 
    | 'skeleton' 
    | 'slime' 
    | 'golem' 
    | 'wolf'
    | 'harpy'
    | 'mushroom'
    | 'imp'
    | 'mimic'
    | 'wraith'
    | 'drake'
    | 'cultist'
    | 'spider'
    | 'orc'
    | 'vampire'
    | 'minotaur'
    | 'elemental'
    | 'scorpion'
    | 'frost_wolf'
    | 'draugr'
    | 'cryomancer'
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
  colorTheme: string;
  dialogue: string;
  pointMultiplier: number;
}

export interface Stage {
  id: number;
  name: string;
  chapter?: string;
  biome: 'forest' | 'ruins' | 'volcano' | 'crypt' | 'citadel' | 'snow';
  description: string;
  storyBeat?: string;
  encounters: Enemy[];
  bgColors: {
    skyTop: string;
    skyBottom: string;
    farMountain: string;
    midLandscape: string;
    ground: string;
    path: string;
  };
}

export type LetterState = 'correct' | 'present' | 'absent' | 'empty';

export interface GuessEvaluation {
  letter: string;
  state: LetterState;
}

export interface LetterTile {
  id: string;
  letter: string;
  isUsed: boolean;
  state?: LetterState;
}

export type CombatStatus = 'idle' | 'guessing' | 'evaluating' | 'victory' | 'defeat';

export interface CombatState {
  targetWord: string;
  targetEntry: WordEntry;
  letterPool: LetterTile[];
  guesses: string[];
  currentGuess: string;
  evaluations: GuessEvaluation[][];
  keyboardStatus: Record<string, LetterState>;
  status: CombatStatus;
  enemy: Enemy;
  enemyHp: number;
  enemyMaxHp: number;
  knightHp: number;
  knightMaxHp: number;
  shakeRowIndex: number | null;
  invalidMessage: string | null;
  lastDamage: {
    target: 'enemy' | 'knight';
    amount: number;
    text: string;
    isCrit?: boolean;
  } | null;
  earnedPoints: number;
  maxChances: number; // 4 rows
  revealedHints: Record<number, string>;
}
