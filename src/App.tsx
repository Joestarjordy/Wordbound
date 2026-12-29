import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  CharacterGender,
  CombatState,
  DifficultyLevel,
  Enemy,
  EnemyAnimState,
  GameMode,
  KnightAnimState,
  PlayerProfile,
  Stage,
  WordEntry,
} from './types/game';
import { KNIGHT_SKILLS } from './data/knightSkills';
import { getEnemySpell } from './data/enemySpells';
import {
  CAMPAIGN_REGEN_LIMITS,
  KNIGHT_MAX_HP,
  addWordToCodex,
  checkAndUnlockDifficulties,
  getHighestUnlockedCampaignStage,
  isCampaignStageUnlocked,
  loadProfile,
  saveProfile,
} from './utils/storage';
import {
  generateLetterPool,
  evaluateGuess,
  getCampaignWord,
  getRandomWord,
  isValidGuess,
  isValidVocabularyWord,
} from './data/words';
import { CAMPAIGN_TOTAL_STAGES, STAGES_BY_DIFFICULTY } from './data/stages';
import {
  StoryChapter,
  getCampaignStoryChapter,
  getLatestStoryChapterForStage,
} from './data/campaignStory';
import {
  generateEndlessEnemy,
  getEndlessBackdropStage,
  pickRandomEndlessDifficulty,
  pickRandomEndlessThemeIndex,
} from './data/endless';
import { soundEngine } from './utils/sound';
import { Navbar } from './components/layout/Navbar';
import { PixelScene } from './components/pixel/PixelScene';
import { CombatOverlay } from './components/combat/CombatOverlay';
import { ExplorationConsole } from './components/layout/ExplorationConsole';
import { VictoryBanner } from './components/combat/VictoryBanner';
import { DefeatModal } from './components/combat/DefeatModal';
import { CodexModal } from './components/modals/CodexModal';
import { StageSelectModal } from './components/modals/StageSelectModal';
import { ProfileModal } from './components/modals/ProfileModal';
import { LeaderboardModal } from './components/modals/LeaderboardModal';
import { TutorialModal } from './components/modals/TutorialModal';
import { StoryCutsceneModal } from './components/modals/StoryCutsceneModal';
import { IntroScreen } from './components/layout/IntroScreen';
import { MainMenu } from './components/layout/MainMenu';
import { CharacterSelectScreen } from './components/layout/CharacterSelectScreen';
import { Maximize, RotateCw } from 'lucide-react';

const SAFE_HINT_LIMIT = 2;
const REGEN_COST = 1000;

function buildRowWithHints(
  length: number,
  revealedHints: Record<number, string>
): string {
  return Array.from({ length }, (_, idx) => revealedHints[idx] || ' ').join('');
}

export const App: React.FC = () => {
  const [screen, setScreen] = useState<'intro' | 'menu' | 'character-select' | 'game'>('intro');
  const [gameMode, setGameMode] = useState<GameMode>('campaign');

  // --- Player Profile State ---
  const [profile, setProfile] = useState<PlayerProfile>(() => loadProfile());

  // --- Exploration, Campaign Stage & Endless Wave State ---
  const currentDiff = profile.currentDifficulty;
  const stagesForDiff = STAGES_BY_DIFFICULTY[currentDiff] || STAGES_BY_DIFFICULTY.easy;
  const currentStageId = profile.stageProgress[currentDiff]?.currentStage || 1;
  const currentCampaignStage: Stage =
    stagesForDiff.find((s) => s.id === currentStageId) || stagesForDiff[0];
  const currentCampaignKnightHp = profile.campaignKnightHp[currentDiff] ?? KNIGHT_MAX_HP;
  const currentCampaignRegensLeft =
    profile.campaignRegensLeft[currentDiff] ?? CAMPAIGN_REGEN_LIMITS[currentDiff];
  const currentCampaignMaxRegens = CAMPAIGN_REGEN_LIMITS[currentDiff];

  const [currentEncounterIndex, setCurrentEncounterIndex] = useState(0);
  const [endlessWave, setEndlessWave] = useState(1);
  const [endlessWaveDifficulty, setEndlessWaveDifficulty] = useState<DifficultyLevel>(() =>
    pickRandomEndlessDifficulty()
  );
  const [endlessThemeIndex, setEndlessThemeIndex] = useState<number>(() =>
    pickRandomEndlessThemeIndex()
  );
  const [endlessKnightHp, setEndlessKnightHp] = useState(200);
  const [endlessEnemy, setEndlessEnemy] = useState<Enemy>(() =>
    generateEndlessEnemy(1, endlessWaveDifficulty)
  );
  const [lastEndlessHeal, setLastEndlessHeal] = useState(0);
  const [justCompletedCampaignTier, setJustCompletedCampaignTier] = useState(false);

  const highestEndlessWave = Math.max(
    profile.endlessBestWave.easy || 0,
    profile.endlessBestWave.medium || 0,
    profile.endlessBestWave.hard || 0
  );

  const upcomingEnemy: Enemy =
    gameMode === 'endless'
      ? endlessEnemy
      : currentCampaignStage.encounters[currentEncounterIndex] || currentCampaignStage.encounters[0];

  const [explorationProgress, setExplorationProgress] = useState(0);
  const [inCombat, setInCombat] = useState(false);

  // --- Fullscreen & Mobile Landscape Orientation State ---
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMobilePortrait, setIsMobilePortrait] = useState(false);
  const [dismissedPortraitPrompt, setDismissedPortraitPrompt] = useState(false);

  // --- Enhanced Animation States ---
  const [knightState, setKnightState] = useState<KnightAnimState>('walk');
  const [enemyState, setEnemyState] = useState<EnemyAnimState>('idle');
  const [cutInState, setCutInState] = useState<'knight' | 'enemy' | null>(null);
  const [isHintRetaliating, setIsHintRetaliating] = useState(false);
  const [floatingText, setFloatingText] = useState<
    { id: number; text: string; color: string; isCrit?: boolean }[]
  >([]);
  const combatTimersRef = useRef<number[]>([]);
  const encounteredWordsRef = useRef<Set<string>>(new Set());

  // --- Combat Engine State ---
  const [combatState, setCombatState] = useState<CombatState | null>(null);
  const combatStateRef = useRef<CombatState | null>(null);
  combatStateRef.current = combatState;

  const activeGameplayDifficulty: DifficultyLevel =
    inCombat && combatState
      ? combatState.targetEntry.difficulty
      : gameMode === 'endless'
      ? endlessWaveDifficulty
      : currentDiff;

  const activeStage: Stage =
    gameMode === 'endless'
      ? getEndlessBackdropStage(
          endlessWave,
          activeGameplayDifficulty,
          endlessEnemy,
          endlessThemeIndex
        )
      : currentCampaignStage;

  // --- Modals State ---
  const [isVictoryOpen, setIsVictoryOpen] = useState(false);
  const [isDefeatOpen, setIsDefeatOpen] = useState(false);
  const [lastDefeatScore, setLastDefeatScore] = useState<number | null>(null);
  const [lastCampaignRegenGained, setLastCampaignRegenGained] = useState(0);
  const [isCodexOpen, setIsCodexOpen] = useState(false);
  const [isStageSelectOpen, setIsStageSelectOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
  const [isTutorialOpen, setIsTutorialOpen] = useState(false);
  const [isFirstTimeTutorial, setIsFirstTimeTutorial] = useState(false);
  const [activeStoryChapter, setActiveStoryChapter] = useState<StoryChapter | null>(null);

  const highestStagesByDifficulty: Record<DifficultyLevel, number> = {
    easy: Math.max(1, profile.stageProgress.easy?.maxStageReached || 1),
    medium: Math.max(1, profile.stageProgress.medium?.maxStageReached || 1),
    hard: Math.max(1, profile.stageProgress.hard?.maxStageReached || 1),
  };

  // --- Audio State ---
  const [bgmMuted, setBgmMuted] = useState(profile.soundSettings.bgmMuted);
  const [sfxMuted, setSfxMuted] = useState(profile.soundSettings.sfxMuted);

  // Sync audio with soundEngine
  useEffect(() => {
    soundEngine.bgmMuted = bgmMuted;
    soundEngine.sfxMuted = sfxMuted;
  }, [bgmMuted, sfxMuted]);

  const lockLandscapeOrientation = useCallback(() => {
    const orient = window.screen?.orientation as
      | (ScreenOrientation & { lock?: (orientation: string) => Promise<void> })
      | undefined;
    if (orient?.lock) {
      orient.lock('landscape').catch(() => {});
    }
  }, []);

  // Track mobile portrait orientation so phones automatically get landscape prompt & lock
  useEffect(() => {
    const checkMobilePortrait = () => {
      const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
      const portrait = window.innerHeight > window.innerWidth && window.innerWidth < 768;
      setIsMobilePortrait(isCoarsePointer && portrait);
    };

    checkMobilePortrait();
    window.addEventListener('resize', checkMobilePortrait);
    window.addEventListener('orientationchange', checkMobilePortrait);

    return () => {
      window.removeEventListener('resize', checkMobilePortrait);
      window.removeEventListener('orientationchange', checkMobilePortrait);
    };
  }, []);

  // Request fullscreen + lock landscape orientation (must be triggered from user gesture when possible)
  const enterFullscreen = useCallback(() => {
    const doc = document as Document & { webkitFullscreenElement?: Element | null };
    if (!doc.fullscreenElement && !doc.webkitFullscreenElement) {
      const docEl = document.documentElement as HTMLElement & {
        webkitRequestFullscreen?: () => Promise<void>;
        msRequestFullscreen?: () => Promise<void>;
      };
      if (docEl.requestFullscreen) {
        docEl
          .requestFullscreen()
          .then(() => {
            lockLandscapeOrientation();
          })
          .catch(() => {});
      } else if (docEl.webkitRequestFullscreen) {
        docEl.webkitRequestFullscreen();
        lockLandscapeOrientation();
      }
    } else {
      lockLandscapeOrientation();
    }
  }, [lockLandscapeOrientation]);

  // Track fullscreen state across all screens
  useEffect(() => {
    const onFsChange = () => {
      const doc = document as Document & { webkitFullscreenElement?: Element | null };
      const fsActive = Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);
      setIsFullscreen(fsActive);
      if (fsActive) {
        lockLandscapeOrientation();
      }
    };

    onFsChange();
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);

    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, [lockLandscapeOrientation]);

  // Attempt fullscreen + landscape lock on first mobile touch even on menus
  useEffect(() => {
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (!isCoarsePointer) return;

    lockLandscapeOrientation();

    const handleFirstMobileTap = () => {
      enterFullscreen();
    };

    window.addEventListener('touchstart', handleFirstMobileTap, { once: true });
    return () => {
      window.removeEventListener('touchstart', handleFirstMobileTap);
    };
  }, [enterFullscreen, lockLandscapeOrientation]);

  // Fallback fullscreen attempt when entering the game screen if not already fullscreen
  useEffect(() => {
    if (screen !== 'game') return;

    enterFullscreen();

    const handleFirstUserInteraction = () => {
      enterFullscreen();
    };

    window.addEventListener('click', handleFirstUserInteraction, { once: true });
    window.addEventListener('touchstart', handleFirstUserInteraction, { once: true });
    window.addEventListener('keydown', handleFirstUserInteraction, { once: true });

    return () => {
      window.removeEventListener('click', handleFirstUserInteraction);
      window.removeEventListener('touchstart', handleFirstUserInteraction);
      window.removeEventListener('keydown', handleFirstUserInteraction);
    };
  }, [enterFullscreen, screen]);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      enterFullscreen();
      setIsFullscreen(true);
    } else {
      const orient = window.screen?.orientation as
        | (ScreenOrientation & { unlock?: () => void })
        | undefined;
      orient?.unlock?.();
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  }, [enterFullscreen]);

  const clearCombatTimers = useCallback(() => {
    combatTimersRef.current.forEach((t) => window.clearTimeout(t));
    combatTimersRef.current = [];
    setIsHintRetaliating(false);
  }, []);

  const scheduleCombatTimer = useCallback((fn: () => void, delayMs: number) => {
    const id = window.setTimeout(fn, delayMs);
    combatTimersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    return () => {
      combatTimersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  // Floating text helper with automatic cleanup
  const spawnFloatingText = useCallback(
    (text: string, color: string, isCrit = false) => {
      const id = Date.now() + Math.random();
      setFloatingText((prev) => [...prev, { id, text, color, isCrit }]);
      scheduleCombatTimer(() => {
        setFloatingText((prev) => prev.filter((item) => item.id !== id));
      }, 900);
    },
    [scheduleCombatTimer]
  );

  // --- Start Combat with Encounter Enemy ---
  const startCombat = useCallback(
    (
      enemy: Enemy,
      forcedWord?: WordEntry,
      startingKnightHp?: number,
      campaignEncounterIdxOverride?: number
    ) => {
      clearCombatTimers();
      setIsHintRetaliating(false);
      const solvedWords = new Set([
        ...Object.keys(profile.codex),
        ...encounteredWordsRef.current,
      ]);
      const activeDifficulty =
        gameMode === 'endless' ? endlessWaveDifficulty : profile.currentDifficulty;
      const encounterIdx =
        typeof campaignEncounterIdxOverride === 'number'
          ? campaignEncounterIdxOverride
          : currentEncounterIndex;
      const targetWord =
        forcedWord ||
        (gameMode === 'campaign'
          ? getCampaignWord(
              activeDifficulty,
              currentStageId,
              encounterIdx,
              currentCampaignStage.encounters.length
            )
          : getRandomWord(activeDifficulty, undefined, solvedWords));
      encounteredWordsRef.current.add(targetWord.word);

      const poolSeedKey =
        gameMode === 'campaign'
          ? `${activeDifficulty}-s${currentStageId}-e${encounterIdx}`
          : undefined;
      const letterPool = generateLetterPool(
        targetWord.word,
        Math.max(10, targetWord.word.length + 5),
        poolSeedKey
      );

      setInCombat(true);
      setCutInState(null);
      setKnightState('idle');
      setEnemyState('idle');

      const initialKnightHp =
        typeof startingKnightHp === 'number'
          ? startingKnightHp
          : gameMode === 'endless'
          ? endlessKnightHp
          : (profile.campaignKnightHp[profile.currentDifficulty] ?? KNIGHT_MAX_HP);

      setCombatState({
        targetWord: targetWord.word,
        targetEntry: targetWord,
        letterPool,
        guesses: [],
        currentGuess: buildRowWithHints(targetWord.word.length, {}),
        evaluations: [],
        keyboardStatus: {},
        status: 'guessing',
        enemy,
        enemyHp: enemy.maxHp,
        enemyMaxHp: enemy.maxHp,
        knightHp: initialKnightHp,
        knightMaxHp: KNIGHT_MAX_HP,
        shakeRowIndex: null,
        invalidMessage: null,
        lastDamage: null,
        earnedPoints: 0,
        maxChances: 4, // strictly 4 chances
        revealedHints: {},
      });

      soundEngine.startBgm(enemy.type === 'boss' ? 'boss' : 'combat', initialKnightHp <= 50);
      spawnFloatingText(
        gameMode === 'endless'
          ? `WAVE ${endlessWave}: ${enemy.name.toUpperCase()}!`
          : `ENCOUNTER: ${enemy.name.toUpperCase()}!`,
        enemy.colorTheme,
        true
      );
    },
    [
      clearCombatTimers,
      currentCampaignStage.encounters.length,
      currentEncounterIndex,
      currentStageId,
      endlessKnightHp,
      endlessWave,
      endlessWaveDifficulty,
      gameMode,
      profile.campaignKnightHp,
      profile.codex,
      profile.currentDifficulty,
      spawnFloatingText,
    ]
  );

  // --- Campaign Story Cutscene Trigger & Completion ---
  useEffect(() => {
    if (
      screen !== 'game' ||
      gameMode !== 'campaign' ||
      inCombat ||
      isVictoryOpen ||
      isDefeatOpen ||
      isStageSelectOpen ||
      isCodexOpen ||
      isProfileOpen ||
      isTutorialOpen ||
      activeStoryChapter !== null ||
      currentEncounterIndex !== 0
    ) {
      return;
    }

    const chapter = getLatestStoryChapterForStage(currentDiff, currentStageId, profile.gender);
    if (chapter && !profile.seenStoryIds.includes(chapter.id)) {
      setActiveStoryChapter(chapter);
    }
  }, [
    activeStoryChapter,
    currentDiff,
    currentEncounterIndex,
    currentStageId,
    gameMode,
    inCombat,
    isCodexOpen,
    isDefeatOpen,
    isProfileOpen,
    isStageSelectOpen,
    isTutorialOpen,
    isVictoryOpen,
    profile.gender,
    profile.seenStoryIds,
    screen,
  ]);

  const handleCompleteTutorial = useCallback(() => {
    setIsTutorialOpen(false);
    setIsFirstTimeTutorial(false);
    setProfile((currProf) => {
      if (currProf.hasSeenTutorial) return currProf;
      const updated: PlayerProfile = {
        ...currProf,
        hasSeenTutorial: true,
      };
      saveProfile(updated);
      return updated;
    });
  }, []);

  const handleCompleteStoryChapter = useCallback(() => {
    const completedId = activeStoryChapter?.id;
    setActiveStoryChapter(null);
    if (completedId) {
      setProfile((currProf) => {
        if (currProf.seenStoryIds.includes(completedId)) return currProf;
        const updated: PlayerProfile = {
          ...currProf,
          seenStoryIds: [...currProf.seenStoryIds, completedId],
        };
        saveProfile(updated);
        return updated;
      });
    }
  }, [activeStoryChapter]);

  const handleOpenCurrentStory = useCallback(() => {
    const chapter = getLatestStoryChapterForStage(currentDiff, currentStageId, profile.gender);
    if (chapter) {
      setActiveStoryChapter(chapter);
    }
  }, [currentDiff, currentStageId, profile.gender]);

  // --- Auto-Walking AFK Loop ---
  useEffect(() => {
    if (
      screen !== 'game' ||
      inCombat ||
      isVictoryOpen ||
      isDefeatOpen ||
      isLeaderboardOpen ||
      isTutorialOpen ||
      activeStoryChapter !== null
    ) {
      return;
    }

    setKnightState('walk');
    soundEngine.startBgm('explore');

    const stepInterval = window.setInterval(() => {
      setExplorationProgress((prev) => {
        if (prev >= 100) {
          clearInterval(stepInterval);
          startCombat(upcomingEnemy);
          return 100;
        }
        if (Math.floor(prev) % 25 === 0) {
          soundEngine.playFootstep();
        }
        return prev + 4;
      });
    }, 100);

    return () => {
      clearInterval(stepInterval);
    };
  }, [
    activeStoryChapter,
    inCombat,
    isLeaderboardOpen,
    isTutorialOpen,
    isVictoryOpen,
    isDefeatOpen,
    screen,
    upcomingEnemy,
    startCombat,
  ]);

  // --- Wordle Input Handling ---
  const handleChar = useCallback((char: string) => {
    setCombatState((prev) => {
      if (!prev || prev.status !== 'guessing') return prev;
      const len = prev.targetWord.length;
      const chars = Array.from({ length: len }, (_, idx) => {
        const ch = prev.currentGuess[idx];
        return ch && ch !== ' ' ? ch : prev.revealedHints[idx] || ' ';
      });
      const emptyIdx = chars.findIndex((c, idx) => c === ' ' && !(idx in prev.revealedHints));
      if (emptyIdx === -1) return prev;
      chars[emptyIdx] = char.toUpperCase();

      return {
        ...prev,
        currentGuess: chars.join(''),
        invalidMessage: null,
      };
    });
  }, []);

  const handleBackspace = useCallback(() => {
    setCombatState((prev) => {
      if (!prev || prev.status !== 'guessing') return prev;
      const len = prev.targetWord.length;
      const chars = Array.from({ length: len }, (_, idx) => {
        const ch = prev.currentGuess[idx];
        return ch && ch !== ' ' ? ch : prev.revealedHints[idx] || ' ';
      });
      for (let idx = len - 1; idx >= 0; idx -= 1) {
        if (chars[idx] !== ' ' && !(idx in prev.revealedHints)) {
          chars[idx] = ' ';
          return {
            ...prev,
            currentGuess: chars.join(''),
            invalidMessage: null,
          };
        }
      }
      return prev;
    });
  }, []);

  const handleClear = useCallback(() => {
    setCombatState((prev) => {
      if (!prev || prev.status !== 'guessing') return prev;
      return {
        ...prev,
        currentGuess: buildRowWithHints(prev.targetWord.length, prev.revealedHints),
        invalidMessage: null,
      };
    });
  }, []);

  const handleRemoveLetterAt = useCallback((index: number) => {
    setCombatState((prev) => {
      if (!prev || prev.status !== 'guessing') return prev;
      if (index in prev.revealedHints) return prev;
      const len = prev.targetWord.length;
      if (index < 0 || index >= len) return prev;
      const chars = Array.from({ length: len }, (_, idx) => {
        const ch = prev.currentGuess[idx];
        return ch && ch !== ' ' ? ch : prev.revealedHints[idx] || ' ';
      });
      chars[index] = ' ';
      return {
        ...prev,
        currentGuess: chars.join(''),
        invalidMessage: null,
      };
    });
  }, []);

  const handleUseHint = useCallback(() => {
    const prev = combatStateRef.current;
    if (!prev || prev.status !== 'guessing' || isHintRetaliating) return;

    const len = prev.targetWord.length;
    const unhintedIndices: number[] = [];
    for (let i = 0; i < len; i += 1) {
      if (!(i in prev.revealedHints)) {
        unhintedIndices.push(i);
      }
    }
    if (unhintedIndices.length === 0) return;

    // Prefer unlocking a slot that hasn't already been solved green in a previous attempt
    const greenSolvedIndices = new Set<number>();
    prev.evaluations.forEach((row) => {
      row.forEach((cell, idx) => {
        if (cell.state === 'correct') {
          greenSolvedIndices.add(idx);
        }
      });
    });

    const preferred = unhintedIndices.filter((idx) => !greenSolvedIndices.has(idx));
    const pool = preferred.length > 0 ? preferred : unhintedIndices;
    const chosenIndex = pool[Math.floor(Math.random() * pool.length)];
    const chosenLetter = prev.targetWord[chosenIndex].toUpperCase();

    const nextHintCount = Object.keys(prev.revealedHints).length + 1;
    const triggersEnemyAttack = nextHintCount > SAFE_HINT_LIMIT;
    const isBoss = prev.enemy.type === 'boss';
    const knightDamage = prev.enemy.attack ?? 50;
    const hpAfterRetaliation = Math.max(0, prev.knightHp - knightDamage);
    const isFatalHintAttack = triggersEnemyAttack && hpAfterRetaliation <= 0;

    setCombatState((curr) => {
      if (!curr || curr.status !== 'guessing') return curr;
      const nextHints = {
        ...curr.revealedHints,
        [chosenIndex]: chosenLetter,
      };
      const chars = Array.from({ length: curr.targetWord.length }, (_, idx) => {
        if (idx in nextHints) return nextHints[idx];
        const ch = curr.currentGuess[idx];
        return ch && ch !== ' ' ? ch : ' ';
      });
      return {
        ...curr,
        revealedHints: nextHints,
        currentGuess: isFatalHintAttack ? '' : chars.join(''),
        status: isFatalHintAttack ? 'defeat' : curr.status,
        invalidMessage: null,
      };
    });

    soundEngine.playUnlockSound();

    if (!triggersEnemyAttack) {
      if (nextHintCount === SAFE_HINT_LIMIT) {
        spawnFloatingText(
          `💡 HINT "${chosenLetter}" (${SAFE_HINT_LIMIT}/${SAFE_HINT_LIMIT} SAFE — NEXT PROVOKES ATTACK!)`,
          '#fbbf24',
          true
        );
      } else {
        spawnFloatingText(
          `💡 HINT UNLOCKED: "${chosenLetter}" (${nextHintCount}/${SAFE_HINT_LIMIT} SAFE)`,
          '#38bdf8',
          true
        );
      }
      return;
    }

    // Using more than 2 hints provokes an immediate enemy ambush / counterattack!
    setIsHintRetaliating(true);
    spawnFloatingText(
      `💡 HINT "${chosenLetter}" — ⚠️ ENEMY COUNTERATTACKS!`,
      '#f97316',
      true
    );

    const counterSpell = getEnemySpell(prev.enemy.spriteType);

    scheduleCombatTimer(() => {
      setEnemyState(isFatalHintAttack ? 'ultimate' : 'attack');
      if (isFatalHintAttack) {
        soundEngine.playUltimateImpact('enemy');
      } else if (counterSpell) {
        soundEngine.playEnemySpell(counterSpell.school);
      } else {
        soundEngine.playSlash();
      }
    }, 180);

    scheduleCombatTimer(() => {
      setKnightState('hurt');
      soundEngine.playHit();
      spawnFloatingText(
        isFatalHintAttack
          ? `💀 HINT AMBUSH! -${knightDamage} HP 💀`
          : counterSpell
          ? `⚠️ AMBUSH! ${counterSpell.label.toUpperCase()} -${knightDamage} HP`
          : `⚠️ HINT AMBUSH! -${knightDamage} HP`,
        isFatalHintAttack
          ? '#f43f5e'
          : counterSpell
          ? counterSpell.secondary
          : '#f43f5e',
        true
      );
      setCombatState((curr) => {
        if (!curr) return null;
        const newHp = Math.max(0, curr.knightHp - knightDamage);
        if (newHp <= 50 && newHp > 0) {
          soundEngine.startBgm(isBoss ? 'boss' : 'combat', true);
        }
        return { ...curr, knightHp: newHp };
      });
      if (gameMode === 'campaign' && !isFatalHintAttack) {
        setProfile((currentProf) => {
          const updated: PlayerProfile = {
            ...currentProf,
            campaignKnightHp: {
              ...currentProf.campaignKnightHp,
              [currentDiff]: Math.max(1, hpAfterRetaliation),
            },
          };
          saveProfile(updated);
          return updated;
        });
      }
    }, 420);

    if (isFatalHintAttack) {
      scheduleCombatTimer(() => {
        setIsHintRetaliating(false);
        setEnemyState('idle');
        setKnightState('defeat');
        soundEngine.playDefeatSound();

        setLastDefeatScore(profile.totalPoints);
        setProfile((currentProf) => {
          const updated: PlayerProfile = {
            ...currentProf,
            totalPoints: 0,
            stats: {
              ...currentProf.stats,
              battlesLost: currentProf.stats.battlesLost + 1,
              currentStreak: 0,
            },
          };
          saveProfile(updated);
          return updated;
        });

        setIsDefeatOpen(true);
      }, 1050);
    } else {
      scheduleCombatTimer(() => {
        setIsHintRetaliating(false);
        setEnemyState('idle');
        setKnightState('idle');
      }, 820);
    }
  }, [
    currentDiff,
    gameMode,
    isHintRetaliating,
    profile.totalPoints,
    scheduleCombatTimer,
    spawnFloatingText,
  ]);

  const handleUseRegen = useCallback(() => {
    const prev = combatStateRef.current;
    if (!prev || prev.status !== 'guessing' || isHintRetaliating || gameMode !== 'campaign') {
      return;
    }

    const regensLeft =
      profile.campaignRegensLeft[currentDiff] ?? CAMPAIGN_REGEN_LIMITS[currentDiff];
    const maxRegens = CAMPAIGN_REGEN_LIMITS[currentDiff];

    if (regensLeft <= 0) {
      soundEngine.playTileResult('absent');
      spawnFloatingText(`NO REGEN USES LEFT (${regensLeft}/${maxRegens})!`, '#f43f5e', true);
      return;
    }

    if (prev.knightHp >= prev.knightMaxHp) {
      soundEngine.playTileResult('absent');
      spawnFloatingText('HP IS ALREADY AT 100%!', '#34d399', true);
      return;
    }

    if (profile.totalPoints < REGEN_COST) {
      soundEngine.playTileResult('absent');
      spawnFloatingText(`NEED ${REGEN_COST.toLocaleString()} PTS FOR REGEN!`, '#f43f5e', true);
      return;
    }

    const nextRegensLeft = Math.max(0, regensLeft - 1);

    setProfile((curr) => {
      const currRegens =
        curr.campaignRegensLeft[currentDiff] ?? CAMPAIGN_REGEN_LIMITS[currentDiff];
      if (curr.totalPoints < REGEN_COST || currRegens <= 0) return curr;
      const updated: PlayerProfile = {
        ...curr,
        totalPoints: Math.max(0, curr.totalPoints - REGEN_COST),
        campaignKnightHp: {
          ...curr.campaignKnightHp,
          [currentDiff]: KNIGHT_MAX_HP,
        },
        campaignRegensLeft: {
          ...curr.campaignRegensLeft,
          [currentDiff]: Math.max(0, currRegens - 1),
        },
      };
      saveProfile(updated);
      return updated;
    });

    setCombatState((curr) =>
      curr ? { ...curr, knightHp: curr.knightMaxHp, invalidMessage: null } : curr
    );

    soundEngine.playHeal();
    soundEngine.startBgm(prev.enemy.type === 'boss' ? 'boss' : 'combat', false);
    spawnFloatingText(
      `💚 FULL REGEN! 100% HP (${nextRegensLeft}/${maxRegens} LEFT · -${REGEN_COST.toLocaleString()} PTS)`,
      '#34d399',
      true
    );
  }, [
    currentDiff,
    gameMode,
    isHintRetaliating,
    profile.campaignRegensLeft,
    profile.totalPoints,
    spawnFloatingText,
  ]);

  // --- Submit Wordle Guess & Turn-Based Combat Logic ---
  const handleEnter = useCallback(() => {
    const prev = combatStateRef.current;
    if (!prev || prev.status !== 'guessing') return;

    const guess = prev.currentGuess.toUpperCase();
    const targetLen = prev.targetWord.length;

    // Validate length & ensure every blank is filled
    if (guess.length !== targetLen || guess.includes(' ')) {
      soundEngine.playTileResult('absent');
      setCombatState((curr) =>
        curr
          ? {
              ...curr,
              shakeRowIndex: curr.guesses.length,
              invalidMessage: `Fill all ${targetLen} placeholders!`,
            }
          : curr
      );
      return;
    }

    // Validate characters
    if (!isValidGuess(guess, targetLen)) {
      soundEngine.playTileResult('absent');
      setCombatState((curr) =>
        curr
          ? {
              ...curr,
              shakeRowIndex: curr.guesses.length,
              invalidMessage: 'Not a valid alphabet word!',
            }
          : curr
      );
      return;
    }

    // Evaluate guess with Wordle rules
    const evalResult = evaluateGuess(guess, prev.targetWord);
    const isCorrect = guess === prev.targetWord;

    // Update keyboard letter evaluation hierarchy (correct > present > absent)
    const nextKeyboard = { ...prev.keyboardStatus };
    evalResult.forEach(({ letter, state }) => {
      const current = nextKeyboard[letter];
      if (state === 'correct') {
        nextKeyboard[letter] = 'correct';
      } else if (state === 'present' && current !== 'correct') {
        nextKeyboard[letter] = 'present';
      } else if (!current) {
        nextKeyboard[letter] = 'absent';
      }
    });

    // Sound feedback for guess result
    evalResult.forEach((_, i) => {
      scheduleCombatTimer(() => {
        soundEngine.playTileFlip(i);
      }, i * 70);
    });

    scheduleCombatTimer(() => {
      soundEngine.playTileResult(isCorrect ? 'correct' : 'present');
    }, 350);

    // --- Combat Action Calculation ---
    const newGuesses = [...prev.guesses, guess];
    const newEvaluations = [...prev.evaluations, evalResult];
    const attemptsUsed = newGuesses.length;

    const greenCount = evalResult.filter((e) => e.state === 'correct').length;
    const yellowCount = evalResult.filter((e) => e.state === 'present').length;

    const isBoss = prev.enemy.type === 'boss';

    // If the player misses the full word:
    // - 0 or 1 GREEN ('correct') tile -> Enemy/Boss BLOCKS & counters the Knight's attack (0 DMG)
    // - 2+ GREEN ('correct') tiles -> Knight's attack works and damages the enemy
    const isEnemyBlocked = !isCorrect && greenCount < 2;

    let damageDealt = 0;
    if (isCorrect) {
      damageDealt = prev.enemyHp;
    } else if (isEnemyBlocked) {
      damageDealt = 0;
    } else {
      damageDealt = Math.min(
        Math.max(0, prev.enemyHp - 1),
        greenCount * 30 + yellowCount * 15
      );
    }

    const nextEnemyHp = isCorrect ? 0 : Math.max(1, prev.enemyHp - damageDealt);
    const isFirstTryUltimate = isCorrect && attemptsUsed === 1;

    // Valid English vocabulary word (not the target word) lets the Knight COUNTER / PARRY for 0 DMG!
    const isValidVocabCounter = !isCorrect && isValidVocabularyWord(guess);
    const enemyAttackDamage = prev.enemy.attack ?? 50;
    const knightDamage = isValidVocabCounter ? 0 : enemyAttackDamage;
    const hpAfterMiss = Math.max(0, prev.knightHp - knightDamage);
    const isFatalMiss = !isCorrect && (hpAfterMiss <= 0 || attemptsUsed >= prev.maxChances);

    // Immediately commit the guess submission and enemy HP deduction to combat state
    setCombatState((curr) => {
      if (!curr) return null;
      return {
        ...curr,
        guesses: newGuesses,
        evaluations: newEvaluations,
        keyboardStatus: nextKeyboard,
        currentGuess:
          isCorrect || isFatalMiss
            ? ''
            : buildRowWithHints(targetLen, curr.revealedHints),
        enemyHp: isCorrect && !isFirstTryUltimate ? 0 : nextEnemyHp,
        status: isCorrect ? 'victory' : isFatalMiss ? 'defeat' : 'guessing',
        earnedPoints: isCorrect ? 50 : 0,
        shakeRowIndex: null,
        invalidMessage: null,
      };
    });

    // --- CASE 1: VICTORY ---
    if (isCorrect) {
      const earned = 50; // Strictly 50 PTS reward for winning each battle

      const finalizeVictory = () => {
        soundEngine.playVictoryFanfare();
        setKnightState('victory');

        if (gameMode === 'endless') {
          const healAmount = attemptsUsed === 1 ? 60 : 30;
          const remainingHp = combatStateRef.current?.knightHp ?? endlessKnightHp;
          const restoredHp = Math.min(200, remainingHp + healAmount);
          const actualHeal = Math.max(0, restoredHp - remainingHp);
          setEndlessKnightHp(restoredHp);
          setLastEndlessHeal(actualHeal);
          setLastCampaignRegenGained(0);
          setJustCompletedCampaignTier(false);
        } else {
          const isFinalStageBoss =
            prev.enemy.type === 'boss' && currentStageId === CAMPAIGN_TOTAL_STAGES;
          const maxRegens = CAMPAIGN_REGEN_LIMITS[currentDiff];
          const gainedRegen =
            attemptsUsed === 1 && currentCampaignRegensLeft < maxRegens ? 1 : 0;
          setJustCompletedCampaignTier(isFinalStageBoss);
          setLastEndlessHeal(0);
          setLastCampaignRegenGained(gainedRegen);
          if (gainedRegen > 0) {
            spawnFloatingText(
              `💚 1ST-TRY BONUS! +1 REGEN (${currentCampaignRegensLeft + 1}/${maxRegens})`,
              '#34d399',
              true
            );
          }
        }

        setProfile((currentProf) => {
          const withCodex = addWordToCodex(currentProf, prev.targetEntry, attemptsUsed);
          const totalPoints = withCodex.totalPoints + earned;

          const updatedStats = {
            ...withCodex.stats,
            battlesWon: withCodex.stats.battlesWon + 1,
            totalGuesses: withCodex.stats.totalGuesses + attemptsUsed,
            bossDefeats:
              prev.enemy.type === 'boss'
                ? withCodex.stats.bossDefeats + 1
                : withCodex.stats.bossDefeats,
            currentStreak: withCodex.stats.currentStreak + 1,
            highestStreak: Math.max(
              withCodex.stats.highestStreak,
              withCodex.stats.currentStreak + 1
            ),
          };

          const prevCompleted = withCodex.campaignCompletedStages[currentDiff] || [];
          const nextCompletedForDiff =
            gameMode === 'campaign' &&
            prev.enemy.type === 'boss' &&
            !prevCompleted.includes(currentStageId)
              ? [...prevCompleted, currentStageId].sort((a, b) => a - b)
              : prevCompleted;

          const nextEndlessBest =
            gameMode === 'endless'
              ? Math.max(withCodex.endlessBestWave[currentDiff] || 0, endlessWave)
              : withCodex.endlessBestWave[currentDiff] || 0;

          const remainingCampaignHp = Math.max(
            1,
            combatStateRef.current?.knightHp ??
              withCodex.campaignKnightHp[currentDiff] ??
              KNIGHT_MAX_HP
          );

          const currentRegens =
            withCodex.campaignRegensLeft[currentDiff] ?? CAMPAIGN_REGEN_LIMITS[currentDiff];
          const nextRegensForDiff =
            gameMode === 'campaign' && attemptsUsed === 1
              ? Math.min(CAMPAIGN_REGEN_LIMITS[currentDiff], currentRegens + 1)
              : currentRegens;

          const profWithPoints: PlayerProfile = {
            ...withCodex,
            totalPoints,
            stats: updatedStats,
            stageProgress: {
              ...withCodex.stageProgress,
              [currentDiff]: {
                ...withCodex.stageProgress[currentDiff],
                maxStageReached: Math.max(
                  withCodex.stageProgress[currentDiff]?.maxStageReached || 1,
                  getHighestUnlockedCampaignStage(nextCompletedForDiff)
                ),
              },
            },
            campaignCompletedStages: {
              ...withCodex.campaignCompletedStages,
              [currentDiff]: nextCompletedForDiff,
            },
            campaignKnightHp:
              gameMode === 'campaign'
                ? {
                    ...withCodex.campaignKnightHp,
                    [currentDiff]: remainingCampaignHp,
                  }
                : withCodex.campaignKnightHp,
            campaignRegensLeft:
              gameMode === 'campaign'
                ? {
                    ...withCodex.campaignRegensLeft,
                    [currentDiff]: nextRegensForDiff,
                  }
                : withCodex.campaignRegensLeft,
            endlessBestWave: {
              ...withCodex.endlessBestWave,
              [currentDiff]: nextEndlessBest,
            },
          };

          const { profile: checkedProf, newlyUnlocked } =
            checkAndUnlockDifficulties(profWithPoints);

          if (newlyUnlocked.length > 0) {
            soundEngine.playUnlockSound();
            spawnFloatingText(
              `NEW REALM UNLOCKED: ${newlyUnlocked.join(', ').toUpperCase()}!`,
              '#38bdf8',
              true
            );
          }

          saveProfile(checkedProf);
          return checkedProf;
        });

        setIsVictoryOpen(true);
      };

      if (isFirstTryUltimate) {
        // 1st-Try Perfect Crack: Trigger Elemental Hero Skill Cut-in -> Fire / Frost / Lightning / Shadow Finisher
        const activeSkill = KNIGHT_SKILLS[profile.gender] || KNIGHT_SKILLS.male;

        setCutInState('knight');
        soundEngine.playUltimateCutIn('knight');

        scheduleCombatTimer(() => {
          setCutInState(null);
          setKnightState('ultimate');
          soundEngine.playUltimateImpact('knight');
        }, 800);

        scheduleCombatTimer(() => {
          setEnemyState(activeSkill.enemyDeathState);
          if (activeSkill.magicType === 'fire') {
            soundEngine.playBurn();
          } else if (activeSkill.magicType === 'frost') {
            soundEngine.playFreeze();
          } else if (activeSkill.magicType === 'lightning') {
            soundEngine.playThunder();
          } else {
            soundEngine.playShadow();
          }
          soundEngine.playHit();
          spawnFloatingText(
            `${activeSkill.emoji} ${activeSkill.skillName}! ${activeSkill.victoryVerb} -${damageDealt} HP ${activeSkill.emoji}`,
            activeSkill.accentColor,
            true
          );
          setCombatState((curr) => (curr ? { ...curr, enemyHp: 0 } : curr));
        }, 1150);

        scheduleCombatTimer(finalizeVictory, 2100);
      } else {
        // Normal Crack (Attempts 2–4): Standard slash attack -> Victory
        setKnightState('attack');
        soundEngine.playSlash();

        scheduleCombatTimer(() => {
          setEnemyState('defeated');
          soundEngine.playHit();
          spawnFloatingText(`CRITICAL HIT! -${damageDealt} HP`, '#facc15', true);
          setCombatState((curr) => (curr ? { ...curr, enemyHp: 0 } : curr));
        }, 280);

        scheduleCombatTimer(finalizeVictory, 750);
      }
      return;
    }

    // --- CASE 2: MISS (Knight attacks first: Enemy BLOCKS if <=1 letter cracked, or takes damage if 2-3+ cracked) ---
    setKnightState('attack');
    soundEngine.playSlash();

    scheduleCombatTimer(() => {
      if (isEnemyBlocked) {
        setEnemyState('block');
        soundEngine.playBlock();
        spawnFloatingText('🛡️ BLOCKED! 0 DMG', '#38bdf8', true);
      } else {
        setEnemyState('hurt');
        soundEngine.playHit();
        spawnFloatingText(`-${damageDealt} HP`, '#ef4444', false);
      }
    }, 260);

    scheduleCombatTimer(() => {
      setEnemyState('idle');
      setKnightState('idle');
    }, 640);

    if (isFatalMiss) {
      // Player missed until 4th try or HP reached 0 -> Enemy triggers Skill Cut-in & Ultimate Finisher!
      scheduleCombatTimer(() => {
        setCutInState('enemy');
        soundEngine.playUltimateCutIn('enemy');
      }, 660);

      scheduleCombatTimer(() => {
        setCutInState(null);
        setEnemyState('ultimate');
        soundEngine.playUltimateImpact('enemy');
      }, 1480);

      const fatalDamage = Math.max(enemyAttackDamage, prev.knightHp);

      scheduleCombatTimer(() => {
        setKnightState('hurt');
        soundEngine.playHit();
        spawnFloatingText(
          isBoss
            ? `💀 CRITICAL BOSS STRIKE! -${fatalDamage} HP 💀`
            : `💀 FATAL STRIKE! -${fatalDamage} HP 💀`,
          '#f43f5e',
          true
        );
        setCombatState((curr) => (curr ? { ...curr, knightHp: 0 } : curr));
      }, 1820);

      scheduleCombatTimer(() => {
        setEnemyState('idle');
        setKnightState('defeat');
        soundEngine.playDefeatSound();

        setLastDefeatScore(profile.totalPoints);
        setProfile((currentProf) => {
          const updated: PlayerProfile = {
            ...currentProf,
            totalPoints: 0,
            stats: {
              ...currentProf.stats,
              battlesLost: currentProf.stats.battlesLost + 1,
              totalGuesses: currentProf.stats.totalGuesses + attemptsUsed,
              currentStreak: 0,
            },
          };
          saveProfile(updated);
          return updated;
        });

        setIsDefeatOpen(true);
      }, 2450);
      return;
    }

    // Non-fatal miss: Standard enemy counterattack (magic spell for casters, physical lunge for melee)
    const counterSpell = getEnemySpell(prev.enemy.spriteType);
    scheduleCombatTimer(() => {
      setEnemyState('attack');
      if (counterSpell) {
        soundEngine.playEnemySpell(counterSpell.school);
      }
    }, 700);
    scheduleCombatTimer(() => {
      if (isValidVocabCounter) {
        setKnightState('counter');
        soundEngine.playBlock();
        spawnFloatingText(
          `🛡️ COUNTER! "${guess}" · 0 DMG`,
          '#38bdf8',
          true
        );
        return;
      }

      setKnightState('hurt');
      soundEngine.playHit();
      spawnFloatingText(
        counterSpell
          ? `✦ ${counterSpell.label.toUpperCase()}! -${knightDamage} HP`
          : isBoss
          ? `CRITICAL! -${knightDamage} HP`
          : `-${knightDamage} HP`,
        counterSpell ? counterSpell.secondary : isBoss ? '#ef4444' : '#38bdf8',
        isBoss || Boolean(counterSpell)
      );
      setCombatState((curr) => {
        if (!curr) return null;
        const newHp = Math.max(0, curr.knightHp - knightDamage);
        if (newHp <= 50 && newHp > 0) {
          soundEngine.startBgm(isBoss ? 'boss' : 'combat', true);
        }
        return { ...curr, knightHp: newHp };
      });
      if (gameMode === 'campaign') {
        setProfile((currentProf) => {
          const updated: PlayerProfile = {
            ...currentProf,
            campaignKnightHp: {
              ...currentProf.campaignKnightHp,
              [currentDiff]: Math.max(1, hpAfterMiss),
            },
          };
          saveProfile(updated);
          return updated;
        });
      }
    }, 880);
    scheduleCombatTimer(() => {
      setEnemyState('idle');
      setKnightState('idle');
    }, 1300);
  }, [
    currentCampaignRegensLeft,
    currentDiff,
    currentStageId,
    endlessKnightHp,
    endlessWave,
    gameMode,
    profile.gender,
    profile.totalPoints,
    scheduleCombatTimer,
    spawnFloatingText,
  ]);

  // --- Resume Journey after Victory ---
  const handleVictoryContinue = useCallback(() => {
    const wasCampaignFinale = justCompletedCampaignTier;
    clearCombatTimers();
    setCutInState(null);
    setIsVictoryOpen(false);
    setInCombat(false);
    setCombatState(null);
    setKnightState('walk');
    setEnemyState('idle');
    setExplorationProgress(0);
    setJustCompletedCampaignTier(false);
    setLastCampaignRegenGained(0);

    if (gameMode === 'endless') {
      const nextWave = endlessWave + 1;
      const nextDiff = pickRandomEndlessDifficulty();
      const nextThemeIdx = pickRandomEndlessThemeIndex(endlessThemeIndex);
      setEndlessWave(nextWave);
      setEndlessWaveDifficulty(nextDiff);
      setEndlessThemeIndex(nextThemeIdx);
      setEndlessEnemy(generateEndlessEnemy(nextWave, nextDiff, endlessEnemy.spriteType));
      const diffColor =
        nextDiff === 'hard' ? '#fb7185' : nextDiff === 'medium' ? '#38bdf8' : '#34d399';
      spawnFloatingText(
        `WAVE ${nextWave} · RANDOM LEVEL: ${nextDiff.toUpperCase()}!`,
        diffColor,
        true
      );
      return;
    }

    const isLastEncounterOfStage =
      currentEncounterIndex >= currentCampaignStage.encounters.length - 1;

    if (isLastEncounterOfStage) {
      const nextStageId = currentStageId + 1;
      const hasNextStage = stagesForDiff.some((s) => s.id === nextStageId);
      const targetStageId = hasNextStage ? nextStageId : 1;

      setProfile((curr) => {
        const updatedProgress = {
          ...curr.stageProgress,
          [currentDiff]: {
            currentStage: targetStageId,
            maxStageReached: Math.max(
              curr.stageProgress[currentDiff]?.maxStageReached || 1,
              targetStageId
            ),
          },
        };
        // HP and Regen uses persist across stages; only reset when starting a fresh cycle after clearing Stage 20
        const updated: PlayerProfile = {
          ...curr,
          stageProgress: updatedProgress,
          campaignKnightHp: hasNextStage
            ? curr.campaignKnightHp
            : { ...curr.campaignKnightHp, [currentDiff]: KNIGHT_MAX_HP },
          campaignRegensLeft: hasNextStage
            ? curr.campaignRegensLeft
            : {
                ...curr.campaignRegensLeft,
                [currentDiff]: CAMPAIGN_REGEN_LIMITS[currentDiff],
              },
        };
        saveProfile(updated);
        return updated;
      });

      setCurrentEncounterIndex(0);

      if (wasCampaignFinale || !hasNextStage) {
        const epilogue = getCampaignStoryChapter(currentDiff, 'epilogue', profile.gender);
        if (epilogue) {
          setActiveStoryChapter(epilogue);
        }
      }

      spawnFloatingText(
        hasNextStage
          ? `STAGE ${currentStageId} SAVED! ENTERING STAGE ${targetStageId}!`
          : `ALL ${CAMPAIGN_TOTAL_STAGES} GUARDIANS FREED! REALM SAVED!`,
        '#10b981',
        true
      );
    } else {
      setCurrentEncounterIndex((prev) => prev + 1);
    }
  }, [
    clearCombatTimers,
    currentCampaignStage,
    currentDiff,
    currentEncounterIndex,
    currentStageId,
    endlessEnemy.spriteType,
    endlessThemeIndex,
    endlessWave,
    endlessWaveDifficulty,
    gameMode,
    justCompletedCampaignTier,
    profile.gender,
    spawnFloatingText,
    stagesForDiff,
  ]);

  // --- Retry Stage (Campaign) or Restart Run (Endless) after Defeat ---
  const handleDefeatRetry = useCallback(() => {
    clearCombatTimers();
    setCutInState(null);
    setIsDefeatOpen(false);
    setLastDefeatScore(null);
    setExplorationProgress(0);

    const usedWords = new Set([
      ...Object.keys(profile.codex),
      ...encounteredWordsRef.current,
    ]);

    if (gameMode === 'endless') {
      const freshDiff = pickRandomEndlessDifficulty();
      const freshThemeIdx = pickRandomEndlessThemeIndex(endlessThemeIndex);
      const freshWord = getRandomWord(freshDiff, combatState?.targetWord, usedWords);
      const freshEnemy = generateEndlessEnemy(1, freshDiff);
      setEndlessWave(1);
      setEndlessWaveDifficulty(freshDiff);
      setEndlessThemeIndex(freshThemeIdx);
      setEndlessKnightHp(200);
      setEndlessEnemy(freshEnemy);
      setLastEndlessHeal(0);
      startCombat(freshEnemy, freshWord, 200);
      return;
    }

    // Campaign retry: restart this stage from Encounter 1 using the exact same fixed ordered words (never random)
    const firstStageWord = getCampaignWord(
      profile.currentDifficulty,
      currentStageId,
      0,
      currentCampaignStage.encounters.length
    );
    setProfile((curr) => {
      const tier = curr.currentDifficulty;
      const updated: PlayerProfile = {
        ...curr,
        campaignKnightHp: {
          ...curr.campaignKnightHp,
          [tier]: KNIGHT_MAX_HP,
        },
        campaignRegensLeft: {
          ...curr.campaignRegensLeft,
          [tier]: CAMPAIGN_REGEN_LIMITS[tier],
        },
      };
      saveProfile(updated);
      return updated;
    });
    setCurrentEncounterIndex(0);
    const firstEnemy = currentCampaignStage.encounters[0];
    startCombat(firstEnemy, firstStageWord, KNIGHT_MAX_HP, 0);
  }, [
    clearCombatTimers,
    combatState?.targetWord,
    currentCampaignStage,
    currentStageId,
    endlessThemeIndex,
    endlessWaveDifficulty,
    gameMode,
    profile.codex,
    profile.currentDifficulty,
    startCombat,
  ]);

  // --- Campaign Difficulty & Stage Selection ---
  const handleSelectDifficultyAndStage = useCallback(
    (diff: DifficultyLevel, stageId: number) => {
      if (!isCampaignStageUnlocked(profile, diff, stageId)) {
        spawnFloatingText(`CLEAR STAGE ${stageId - 1} FIRST TO UNLOCK!`, '#f43f5e', true);
        return;
      }

      clearCombatTimers();
      setCutInState(null);
      setGameMode('campaign');
      setInCombat(false);
      setCombatState(null);
      setIsVictoryOpen(false);
      setIsDefeatOpen(false);
      setCurrentEncounterIndex(0);
      setExplorationProgress(0);
      setKnightState('walk');
      setEnemyState('idle');

      setProfile((curr) => {
        if (!isCampaignStageUnlocked(curr, diff, stageId)) return curr;
        const updated = {
          ...curr,
          currentDifficulty: diff,
          stageProgress: {
            ...curr.stageProgress,
            [diff]: {
              ...curr.stageProgress[diff],
              currentStage: stageId,
            },
          },
        };
        saveProfile(updated);
        return updated;
      });

      spawnFloatingText(`CAMPAIGN: ${diff.toUpperCase()} STAGE ${stageId}!`, '#f59e0b', true);
    },
    [clearCombatTimers, profile, spawnFloatingText]
  );

  // --- Endless Mode Selection (Randomized Wave 1 & Every Wave After) ---
  const handleSelectEndlessDifficulty = useCallback(
    (diff: DifficultyLevel) => {
      clearCombatTimers();
      setCutInState(null);
      setGameMode('endless');
      setInCombat(false);
      setCombatState(null);
      setIsVictoryOpen(false);
      setIsDefeatOpen(false);
      const startDiff = pickRandomEndlessDifficulty();
      const startThemeIdx = pickRandomEndlessThemeIndex();
      setEndlessWave(1);
      setEndlessWaveDifficulty(startDiff);
      setEndlessThemeIndex(startThemeIdx);
      setEndlessKnightHp(200);
      setEndlessEnemy(generateEndlessEnemy(1, startDiff));
      setLastEndlessHeal(0);
      setExplorationProgress(0);
      setKnightState('walk');
      setEnemyState('idle');

      setProfile((curr) => {
        const updated = { ...curr, currentDifficulty: diff };
        saveProfile(updated);
        return updated;
      });

      spawnFloatingText(
        `ENDLESS SURVIVAL: WAVE 1 · ${startDiff.toUpperCase()}!`,
        '#38bdf8',
        true
      );
    },
    [clearCombatTimers, spawnFloatingText]
  );

  // --- Select Difficulty on Character Select Screen ---
  const handleSelectDifficultyOnly = useCallback((diff: DifficultyLevel) => {
    setProfile((curr) => {
      const updated = { ...curr, currentDifficulty: diff };
      saveProfile(updated);
      return updated;
    });
  }, []);

  // --- Confirm Hero & Launch Selected Mode ---
  const handleConfirmCharacterSelect = useCallback(() => {
    clearCombatTimers();
    setCutInState(null);
    setInCombat(false);
    setCombatState(null);
    setIsVictoryOpen(false);
    setIsDefeatOpen(false);
    setExplorationProgress(0);
    setKnightState('walk');
    setEnemyState('idle');

    if (gameMode === 'endless') {
      const startDiff = pickRandomEndlessDifficulty();
      const startThemeIdx = pickRandomEndlessThemeIndex();
      setActiveStoryChapter(null);
      setEndlessWave(1);
      setEndlessWaveDifficulty(startDiff);
      setEndlessThemeIndex(startThemeIdx);
      setEndlessKnightHp(200);
      setEndlessEnemy(generateEndlessEnemy(1, startDiff));
      setLastEndlessHeal(0);
    } else {
      // Ensure Campaign stays on an unlocked difficulty
      const safeDiff = profile.unlockedDifficulties.includes(profile.currentDifficulty)
        ? profile.currentDifficulty
        : 'easy';
      if (safeDiff !== profile.currentDifficulty) {
        setProfile((curr) => {
          const updated = { ...curr, currentDifficulty: safeDiff };
          saveProfile(updated);
          return updated;
        });
      }
      setCurrentEncounterIndex(0);

      const targetStageId = profile.stageProgress[safeDiff]?.currentStage || 1;
      const chapter = getLatestStoryChapterForStage(safeDiff, targetStageId, profile.gender);
      if (profile.hasSeenTutorial && chapter && !profile.seenStoryIds.includes(chapter.id)) {
        setActiveStoryChapter(chapter);
        setKnightState('idle');
      } else {
        setActiveStoryChapter(null);
      }
    }

    if (!profile.hasSeenTutorial) {
      setIsFirstTimeTutorial(true);
      setIsTutorialOpen(true);
      setKnightState('idle');
    }

    setScreen('game');
  }, [
    clearCombatTimers,
    gameMode,
    profile.currentDifficulty,
    profile.gender,
    profile.hasSeenTutorial,
    profile.seenStoryIds,
    profile.stageProgress,
    profile.unlockedDifficulties,
  ]);

  // --- Return to Main Menu from Gameplay ---
  const handleReturnToMenu = useCallback(() => {
    clearCombatTimers();
    soundEngine.stopBgm();
    setCutInState(null);
    setInCombat(false);
    setCombatState(null);
    setIsVictoryOpen(false);
    setIsDefeatOpen(false);
    setLastDefeatScore(null);
    setActiveStoryChapter(null);
    setScreen('menu');
  }, [clearCombatTimers]);

  // --- Gender Customization ---
  const handleChangeGender = useCallback((gender: CharacterGender) => {
    setProfile((curr) => {
      const updated = { ...curr, gender };
      saveProfile(updated);
      return updated;
    });
  }, []);

  // --- Reset Save ---
  const handleResetSave = useCallback(() => {
    clearCombatTimers();
    setCutInState(null);
    localStorage.clear();
    encounteredWordsRef.current.clear();
    const fresh = loadProfile();
    const freshDiff = pickRandomEndlessDifficulty();
    const freshThemeIdx = pickRandomEndlessThemeIndex();
    setProfile(fresh);
    setCurrentEncounterIndex(0);
    setEndlessWave(1);
    setEndlessWaveDifficulty(freshDiff);
    setEndlessThemeIndex(freshThemeIdx);
    setEndlessKnightHp(200);
    setEndlessEnemy(generateEndlessEnemy(1, freshDiff));
    setLastEndlessHeal(0);
    setJustCompletedCampaignTier(false);
    setActiveStoryChapter(null);
    setExplorationProgress(0);
    setInCombat(false);
    setCombatState(null);
  }, [clearCombatTimers]);

  // --- Audio Toggles ---
  const handleToggleBgm = useCallback(() => {
    const isMuted = soundEngine.toggleBgm();
    setBgmMuted(isMuted);
    setProfile((curr) => {
      const updated = {
        ...curr,
        soundSettings: { ...curr.soundSettings, bgmMuted: isMuted },
      };
      saveProfile(updated);
      return updated;
    });
  }, []);

  const handleToggleSfx = useCallback(() => {
    const isMuted = soundEngine.toggleSfx();
    setSfxMuted(isMuted);
    setProfile((curr) => {
      const updated = {
        ...curr,
        soundSettings: { ...curr.soundSettings, sfxMuted: isMuted },
      };
      saveProfile(updated);
      return updated;
    });
  }, []);

  return (
    <>
      {screen === 'intro' && (
        <IntroScreen
          onContinue={() => {
            enterFullscreen();
            setScreen('menu');
          }}
        />
      )}

      {screen === 'menu' && (
        <MainMenu
          profile={profile}
          onSelectMode={(mode) => {
            setGameMode(mode);
            if (
              mode === 'campaign' &&
              !profile.unlockedDifficulties.includes(profile.currentDifficulty)
            ) {
              handleSelectDifficultyOnly('easy');
            }
            setIsCodexOpen(false);
            setIsStageSelectOpen(false);
            setIsLeaderboardOpen(false);
            setIsProfileOpen(false);
            setScreen('character-select');
          }}
          onOpenCodex={() => setIsCodexOpen(true)}
          onOpenStageSelect={() => setIsStageSelectOpen(true)}
          onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
          onOpenTutorial={() => {
            setIsFirstTimeTutorial(false);
            setIsTutorialOpen(true);
          }}
          onOpenProfile={() => setIsProfileOpen(true)}
          bgmMuted={bgmMuted}
          sfxMuted={sfxMuted}
          onToggleBgm={handleToggleBgm}
          onToggleSfx={handleToggleSfx}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
        />
      )}

      {screen === 'character-select' && (
        <CharacterSelectScreen
          gameMode={gameMode}
          selectedGender={profile.gender}
          selectedDifficulty={profile.currentDifficulty}
          unlockedDifficulties={profile.unlockedDifficulties}
          campaignProgressLabel={`STAGE ${currentStageId}/${CAMPAIGN_TOTAL_STAGES} · ${(profile.campaignCompletedStages[currentDiff] || []).length}/${CAMPAIGN_TOTAL_STAGES} BOSSES`}
          endlessBestWave={highestEndlessWave}
          onSelectGender={handleChangeGender}
          onSelectDifficulty={handleSelectDifficultyOnly}
          onConfirm={handleConfirmCharacterSelect}
          onBack={() => setScreen('menu')}
        />
      )}

      {screen !== 'game' && (
        <>
          <CodexModal
            isOpen={isCodexOpen}
            onClose={() => setIsCodexOpen(false)}
            profile={profile}
          />
          <StageSelectModal
            isOpen={isStageSelectOpen}
            onClose={() => setIsStageSelectOpen(false)}
            profile={profile}
            gameMode={gameMode}
            onSelectDifficultyAndStage={(diff, stageId) => {
              handleSelectDifficultyAndStage(diff, stageId);
              setScreen('character-select');
            }}
            onSelectEndlessDifficulty={(diff) => {
              handleSelectEndlessDifficulty(diff);
              setScreen('character-select');
            }}
          />
          <ProfileModal
            isOpen={isProfileOpen}
            onClose={() => setIsProfileOpen(false)}
            profile={profile}
            onChangeGender={handleChangeGender}
            onResetSave={handleResetSave}
          />
        </>
      )}

      {screen === 'game' && (
    <div className="h-screen h-[100dvh] max-h-screen w-full bg-[#0b0a14] text-slate-100 flex flex-col justify-between overflow-hidden select-none relative">
      {/* 1. Sleek Top Navigation HUD Bar */}
      <Navbar
        profile={profile}
        gameMode={gameMode}
        activeDifficulty={activeGameplayDifficulty}
        onReturnToMenu={handleReturnToMenu}
        onOpenCodex={() => setIsCodexOpen(true)}
        onOpenStageSelect={() => setIsStageSelectOpen(true)}
        onOpenLeaderboard={gameMode === 'campaign' ? () => setIsLeaderboardOpen(true) : undefined}
        onOpenTutorial={() => {
          setIsFirstTimeTutorial(false);
          setIsTutorialOpen(true);
        }}
        onOpenProfile={() => setIsProfileOpen(true)}
        bgmMuted={bgmMuted}
        sfxMuted={sfxMuted}
        onToggleBgm={handleToggleBgm}
        onToggleSfx={handleToggleSfx}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
      />

      {/* Subtle Auto-Fullscreen Prompt Banner (disappears once in fullscreen or tapped) */}
      {!isFullscreen && (
        <div
          onClick={handleToggleFullscreen}
          className="absolute top-13 left-1/2 -translate-x-1/2 z-30 bg-amber-500/90 hover:bg-amber-400 text-black px-3 py-1 rounded font-pixel text-[9px] sm:text-[10px] shadow-pixel border border-white flex items-center gap-1.5 cursor-pointer animate-pulse"
        >
          <Maximize className="w-3.5 h-3.5" />
          <span>TAP ANYWHERE TO PLAY FULLSCREEN</span>
        </div>
      )}

      {/* 2. Main Full-Screen Layout: Top Game World + Bottom Battle Deck (Side-by-Side on Phone Landscape) */}
      <main className="game-landscape-main flex-1 w-full flex flex-col justify-between overflow-hidden min-h-0">
        {/* TOP / LEFT PART: Expansive Pixel World */}
        <div className="w-full flex-1 min-h-0 min-w-0 relative overflow-hidden bg-black flex flex-col">
          <PixelScene
            gameMode={gameMode}
            stage={activeStage}
            currentEncounterIndex={currentEncounterIndex}
            totalEncounters={activeStage.encounters.length}
            endlessWave={endlessWave}
            endlessBestWave={highestEndlessWave}
            inCombat={inCombat}
            knightGender={profile.gender}
            knightState={knightState}
            currentEnemy={combatState?.enemy || upcomingEnemy}
            enemyState={enemyState}
            cutInState={cutInState}
            floatingText={floatingText}
            explorationProgress={explorationProgress}
            knightHp={
              combatState?.knightHp ??
              (gameMode === 'endless' ? endlessKnightHp : currentCampaignKnightHp)
            }
            knightMaxHp={combatState?.knightMaxHp ?? KNIGHT_MAX_HP}
            enemyHp={combatState?.enemyHp}
            enemyMaxHp={combatState?.enemyMaxHp}
          />
        </div>

        {/* BOTTOM / RIGHT PART: Dedicated space for the Wordle boxes content & controls */}
        <section className="game-landscape-deck w-full shrink-0 border-t-4 border-[#3b385e] bg-[#121020] shadow-[0_-10px_25px_rgba(0,0,0,0.85)] z-20 flex flex-col justify-between overflow-x-hidden overflow-y-auto p-2 sm:p-2.5 h-[58dvh] sm:h-[50dvh] md:h-[46dvh] max-h-[490px]">
          {inCombat && combatState ? (
            <CombatOverlay
              combatState={combatState}
              playerPoints={profile.totalPoints}
              safeHintLimit={SAFE_HINT_LIMIT}
              showRegen={gameMode === 'campaign'}
              regenCost={REGEN_COST}
              regensLeft={currentCampaignRegensLeft}
              maxRegens={currentCampaignMaxRegens}
              onChar={handleChar}
              onEnter={handleEnter}
              onBackspace={handleBackspace}
              onClear={handleClear}
              onUseHint={handleUseHint}
              onUseRegen={handleUseRegen}
              onRemoveLetterAt={handleRemoveLetterAt}
              disabled={
                combatState.status !== 'guessing' ||
                isHintRetaliating ||
                isLeaderboardOpen ||
                isTutorialOpen
              }
            />
          ) : (
            <ExplorationConsole
              profile={profile}
              gameMode={gameMode}
              stage={activeStage}
              upcomingEnemy={upcomingEnemy}
              currentEncounterIndex={currentEncounterIndex}
              totalEncounters={activeStage.encounters.length}
              endlessWave={endlessWave}
              endlessBestWave={highestEndlessWave}
              knightHp={gameMode === 'endless' ? endlessKnightHp : currentCampaignKnightHp}
              explorationProgress={explorationProgress}
              onOpenCodex={() => setIsCodexOpen(true)}
              onOpenStageSelect={() => setIsStageSelectOpen(true)}
              onOpenProfile={() => setIsProfileOpen(true)}
              onOpenStory={gameMode === 'campaign' ? handleOpenCurrentStory : undefined}
            />
          )}
        </section>
      </main>

      {/* Modals & Dialogs */}
      <StoryCutsceneModal
        chapter={activeStoryChapter}
        knightGender={profile.gender}
        onComplete={handleCompleteStoryChapter}
      />

      {isVictoryOpen && combatState && (
        <VictoryBanner
          isOpen={isVictoryOpen}
          gameMode={gameMode}
          difficulty={currentDiff}
          targetWord={combatState.targetEntry}
          enemy={combatState.enemy}
          knightGender={profile.gender}
          attemptsUsed={combatState.guesses.length}
          pointsEarned={combatState.earnedPoints}
          isBoss={combatState.enemy.type === 'boss'}
          endlessWave={endlessWave}
          endlessHeal={lastEndlessHeal}
          campaignRegenGained={lastCampaignRegenGained}
          isCampaignFinale={justCompletedCampaignTier}
          keyboardDisabled={
            isLeaderboardOpen ||
            isCodexOpen ||
            isStageSelectOpen ||
            isProfileOpen ||
            isTutorialOpen ||
            Boolean(activeStoryChapter)
          }
          onOpenLeaderboard={gameMode === 'campaign' ? () => setIsLeaderboardOpen(true) : undefined}
          onContinue={handleVictoryContinue}
        />
      )}

      {isDefeatOpen && combatState && (
        <DefeatModal
          isOpen={isDefeatOpen}
          gameMode={gameMode}
          endlessWave={endlessWave}
          endlessBestWave={highestEndlessWave}
          finalRunScore={lastDefeatScore ?? 0}
          targetWord={combatState.targetEntry}
          onRetry={handleDefeatRetry}
          onOpenCodex={() => setIsCodexOpen(true)}
          onOpenLeaderboard={gameMode === 'campaign' ? () => setIsLeaderboardOpen(true) : undefined}
        />
      )}

      <CodexModal
        isOpen={isCodexOpen}
        onClose={() => setIsCodexOpen(false)}
        profile={profile}
      />

      <StageSelectModal
        isOpen={isStageSelectOpen}
        onClose={() => setIsStageSelectOpen(false)}
        profile={profile}
        gameMode={gameMode}
        onSelectDifficultyAndStage={handleSelectDifficultyAndStage}
        onSelectEndlessDifficulty={handleSelectEndlessDifficulty}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        profile={profile}
        onChangeGender={handleChangeGender}
        onResetSave={handleResetSave}
      />
    </div>
      )}

      {/* Campaign Cloud Leaderboard Modal (Easy, Medium & Hard Boards — locked to active level in gameplay) */}
      <LeaderboardModal
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
        activeDifficulty={currentDiff}
        lockToActiveDifficulty={screen === 'game'}
        unlockedDifficulties={profile.unlockedDifficulties}
        currentScore={
          isDefeatOpen && lastDefeatScore !== null ? lastDefeatScore : profile.totalPoints
        }
        highestStagesByDifficulty={highestStagesByDifficulty}
        highlightSubmitPrompt={gameMode === 'campaign' && (isVictoryOpen || isDefeatOpen)}
      />

      {/* Starter Tutorial / How-to-Play Guide Modal (auto-opens once before first battle, replayable anytime) */}
      <TutorialModal
        isOpen={isTutorialOpen}
        isFirstTime={isFirstTimeTutorial}
        onComplete={handleCompleteTutorial}
      />

      {/* Mobile Portrait Guidance Prompt (automatically triggers landscape lock when tapped on supported phones) */}
      {isMobilePortrait && !dismissedPortraitPrompt && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#0b0a14]/95 backdrop-blur-md animate-[fadeIn_0.2s_ease-out]"
          role="dialog"
          aria-modal="true"
          aria-label="Rotate device to landscape"
        >
          <div className="w-full max-w-sm bg-[#141224] border-4 border-amber-400/80 rounded-lg p-5 text-center pixel-border-gold shadow-[0_0_30px_rgba(251,191,36,0.3)]">
            <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-amber-500/15 border-2 border-amber-400 flex items-center justify-center text-amber-300">
              <RotateCw className="w-7 h-7 animate-spin" style={{ animationDuration: '4s' }} />
            </div>
            <h2 className="font-pixel text-xs sm:text-sm text-amber-300 mb-2">
              LANDSCAPE MODE
            </h2>
            <p className="font-silkscreen text-xs text-gray-200 leading-relaxed mb-4">
              Rotate your phone horizontally (or tap below) to play Wordbound in full PC-style landscape layout!
            </p>
            <button
              type="button"
              onClick={() => {
                soundEngine.playKeyClick();
                enterFullscreen();
              }}
              className="w-full pixel-btn bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-black border-2 border-amber-200 py-2.5 px-4 rounded font-pixel text-[10px] shadow-pixel-gold cursor-pointer mb-2.5"
            >
              ENTER LANDSCAPE FULLSCREEN
            </button>
            <button
              type="button"
              onClick={() => setDismissedPortraitPrompt(true)}
              className="text-[10px] font-silkscreen text-gray-400 hover:text-gray-200 underline cursor-pointer"
            >
              Continue in portrait anyway
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
