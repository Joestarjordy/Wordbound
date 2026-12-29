export interface TutorialTileDemo {
  letter: string;
  state: 'correct' | 'present' | 'absent';
  caption: string;
}

export interface TutorialStepData {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  bullets: string[];
  tip: string;
  accent: 'amber' | 'sky' | 'emerald' | 'purple';
  tiles?: TutorialTileDemo[];
}

export const TUTORIAL_STEPS: TutorialStepData[] = [
  {
    id: 'combat',
    badge: 'STEP 1 · WORD COMBAT',
    title: 'CRACK WORDS TO STRIKE',
    subtitle: 'Tap the Rune Tiles to fill the blanks, then hit ATTACK. You have 4 chances per enemy.',
    tiles: [
      { letter: 'S', state: 'correct', caption: 'Right spot (2+ breaks guard)' },
      { letter: 'W', state: 'present', caption: 'In word, wrong spot' },
      { letter: 'X', state: 'absent', caption: 'Not in target word' },
    ],
    bullets: [
      'You only have 4 chances to crack the word — if you fill all 4 rows and still miss the target word, the enemy lands a FATAL STRIKE (0 HP → Game Over & points reset to 0)!',
      '0–1 Green letters: the enemy BLOCKS your slash; 2+ Green letters breaks through for damage.',
      'Valid English word (wrong target): your Knight COUNTERS the enemy’s strike for 0 DMG on tries 1–3!',
      'Crack the word on Try #1 to unleash your Knight’s Elemental Ultimate!',
    ],
    tip: 'Tap any placed letter in the active row (or press BACK / CLEAR) to fix mistakes before attacking.',
    accent: 'amber',
  },
  {
    id: 'hints',
    badge: 'STEP 2 · TACTICAL HINTS',
    title: 'USE HINT WISELY',
    subtitle: 'Stuck on a word? Tap HINT (free — no points cost!) to lock in 1 random green letter.',
    bullets: [
      'Hints 1 & 2 in each battle are SAFE (2/2) — no penalty from the enemy.',
      'Using MORE than 2 hints in a single fight provokes an immediate ENEMY COUNTERATTACK!',
      'The HINT button turns crimson/amber with an ATK! warning when your next hint triggers an ambush.',
    ],
    tip: 'Try guessing once or twice first so you save your 2 safe hints for the trickiest letters.',
    accent: 'sky',
  },
  {
    id: 'survival',
    badge: 'STEP 3 · HP & REGEN',
    title: 'SURVIVE & MANAGE REGEN',
    subtitle: 'You begin your journey with 1,000 starter PTS and 200 HP.',
    bullets: [
      'Campaign Mode: Your HP does NOT refill after clearing a stage — damage carries forward!',
      'Tap REGEN (free — no points cost!) in Campaign to restore 100% HP. Uses are limited: Easy (3×), Medium (2×), Hard (1×).',
      'Nail a word on your 1st try in Campaign to recharge +1 REGEN use (up to your level’s max)!',
      'Endless Mode: Every wave randomizes difficulty and heals on wave clear (Regen button is disabled).',
    ],
    tip: 'Save your Campaign Regen uses for tough boss fights — and aim for 1st-try wins to recharge +1 use!',
    accent: 'emerald',
  },
  {
    id: 'progress',
    badge: 'STEP 4 · CODEX & RANKS',
    title: 'BUILD YOUR LEGACY',
    subtitle: 'No login required — your save stays local while your high scores shine worldwide.',
    bullets: [
      'Every word you crack is archived with definitions & examples in your Vocabulary CODEX.',
      'Open RANKS (Hall of Heroes) in Campaign Mode to view and post scores on the Easy, Medium & Hard Top 10 leaderboards.',
      'Challenge Easy, Medium, or Hard Campaign realms right away, or push your record in Endless Survival!',
    ],
    tip: 'You can reopen this starter guide anytime from the Main Menu or top bar.',
    accent: 'purple',
  },
];
