import React from 'react';
import {
  BookOpen,
  ChevronRight,
  Crown,
  Flame,
  HelpCircle,
  Infinity as InfinityIcon,
  Map,
  Maximize,
  Minimize,
  Moon,
  Snowflake,
  Sparkles,
  Swords,
  Trophy,
  User,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { GameMode, PlayerProfile } from '../../types/game';
import { KNIGHT_SKILLS } from '../../data/knightSkills';
import { CAMPAIGN_TOTAL_STAGES } from '../../data/stages';
import { PixelKnight } from '../pixel/PixelKnight';
import { soundEngine } from '../../utils/sound';

interface MainMenuProps {
  profile: PlayerProfile;
  onSelectMode: (mode: GameMode) => void;
  onOpenCodex: () => void;
  onOpenStageSelect: () => void;
  onOpenLeaderboard: () => void;
  onOpenTutorial: () => void;
  onOpenProfile: () => void;
  bgmMuted: boolean;
  sfxMuted: boolean;
  onToggleBgm: () => void;
  onToggleSfx: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

const MENU_STARS = [
  { left: '8%', top: '12%', size: 2, delay: '0s' },
  { left: '19%', top: '24%', size: 3, delay: '0.6s' },
  { left: '34%', top: '9%', size: 2, delay: '1.1s' },
  { left: '52%', top: '16%', size: 2, delay: '0.3s' },
  { left: '68%', top: '10%', size: 3, delay: '1.4s' },
  { left: '83%', top: '20%', size: 2, delay: '0.8s' },
  { left: '92%', top: '12%', size: 2, delay: '1.7s' },
] as const;

const HERO_MOTES = [
  { left: '18%', bottom: '20%', delay: '0s' },
  { left: '76%', bottom: '28%', delay: '0.7s' },
  { left: '30%', bottom: '46%', delay: '1.3s' },
  { left: '68%', bottom: '52%', delay: '1.9s' },
] as const;

export const MainMenu: React.FC<MainMenuProps> = ({
  profile,
  onSelectMode,
  onOpenCodex,
  onOpenStageSelect,
  onOpenLeaderboard,
  onOpenTutorial,
  onOpenProfile,
  bgmMuted,
  sfxMuted,
  onToggleBgm,
  onToggleSfx,
  isFullscreen,
  onToggleFullscreen,
}) => {
  const knightSkill = KNIGHT_SKILLS[profile.gender] || KNIGHT_SKILLS.male;
  const magicType = knightSkill.magicType;

  const currentDiff = profile.currentDifficulty;
  const currentStageId = profile.stageProgress[currentDiff]?.currentStage || 1;
  const campaignClearedCount = profile.campaignCompletedStages[currentDiff]?.length || 0;
  const totalBossesCleared =
    (profile.campaignCompletedStages.easy?.length || 0) +
    (profile.campaignCompletedStages.medium?.length || 0) +
    (profile.campaignCompletedStages.hard?.length || 0);
  const highestEndlessWave = Math.max(
    profile.endlessBestWave.easy || 0,
    profile.endlessBestWave.medium || 0,
    profile.endlessBestWave.hard || 0
  );
  const codexCount = Object.keys(profile.codex).length;

  return (
    <main className="relative min-h-screen min-h-[100dvh] overflow-x-hidden overflow-y-auto bg-[#0b0a14] text-gray-100 flex flex-col px-3 sm:px-6 py-4 sm:py-6">
      {/* Layered Atmospheric RPG Sky & Citadel Silhouette */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(245,158,11,0.12),transparent_42%),radial-gradient(circle_at_78%_18%,rgba(56,189,248,0.16),transparent_44%),linear-gradient(180deg,#15122b_0%,#0c0a18_68%,#080710_100%)] pointer-events-none" />

      {/* Twinkling Pixel Stars */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {MENU_STARS.map((star, idx) => (
          <div
            key={idx}
            className="absolute bg-amber-100/80 animate-[starTwinkle_3.2s_ease-in-out_infinite]"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      {/* Distant Pixel Fortress Skyline */}
      <svg
        viewBox="0 0 320 64"
        preserveAspectRatio="none"
        className="fixed inset-x-0 bottom-0 w-full h-24 sm:h-32 opacity-45 pointer-events-none"
        style={{ shapeRendering: 'crispEdges' }}
        aria-hidden="true"
      >
        <path
          d="M0,64 L0,46 L18,46 L18,34 L24,34 L24,26 L30,26 L30,34 L36,34 L36,44 L64,44 L76,30 L92,42 L116,42 L116,28 L122,28 L122,18 L128,12 L134,18 L134,28 L140,28 L140,42 L176,42 L192,26 L208,38 L236,38 L236,22 L242,22 L242,14 L248,14 L248,22 L254,22 L254,38 L286,38 L302,28 L320,40 L320,64 Z"
          fill="#1b1736"
        />
        <rect x="126" y="24" width="4" height="5" fill="#fbbf24" opacity="0.65" />
        <rect x="244" y="26" width="3" height="4" fill="#38bdf8" opacity="0.65" />
        <rect x="26" y="38" width="2" height="3" fill="#fbbf24" opacity="0.5" />
      </svg>

      <div className="fixed inset-0 scanlines opacity-30 pointer-events-none" />

      {/* Main Centered RPG Menu Container */}
      <div className="relative z-10 w-full max-w-4xl mx-auto my-auto flex flex-col gap-3 sm:gap-4 animate-[popIn_0.4s_ease-out]">
        {/* Top Bar: Game Title + Quick Audio & Display Settings */}
        <header className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-[#141224]/95 border-2 border-[#3b385e] rounded-lg shadow-pixel">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center text-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.35)] shrink-0">
              <Swords className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-pixel text-sm sm:text-base text-amber-300 tracking-wider">
                  WORDBOUND
                </h1>
                <span className="hidden sm:inline-block font-pixel text-[8px] px-1.5 py-0.5 rounded bg-sky-950/90 text-sky-300 border border-sky-500/50">
                  MAIN MENU
                </span>
              </div>
              <p className="font-silkscreen text-[10px] text-gray-400 truncate">
                Pixel Wordle RPG · Every word is a weapon
              </p>
            </div>
          </div>

          {/* Audio & Fullscreen Settings Bar */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onToggleBgm}
              aria-label={bgmMuted ? 'Unmute background music' : 'Mute background music'}
              title={bgmMuted ? 'Unmute BGM' : 'Mute BGM'}
              className={`pixel-btn px-2 py-1.5 rounded border font-pixel text-[8px] sm:text-[9px] flex items-center gap-1 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                bgmMuted
                  ? 'bg-slate-900 border-slate-700 text-gray-500'
                  : 'bg-slate-800 hover:bg-slate-700 border-amber-400/60 text-amber-300'
              }`}
            >
              {bgmMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>BGM</span>
            </button>

            <button
              type="button"
              onClick={onToggleSfx}
              aria-label={sfxMuted ? 'Unmute sound effects' : 'Mute sound effects'}
              title={sfxMuted ? 'Unmute SFX' : 'Mute SFX'}
              className={`pixel-btn px-2 py-1.5 rounded border font-pixel text-[8px] sm:text-[9px] flex items-center gap-1 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                sfxMuted
                  ? 'bg-slate-900 border-slate-700 text-gray-500 line-through'
                  : 'bg-slate-800 hover:bg-slate-700 border-emerald-400/60 text-emerald-300'
              }`}
            >
              <span>SFX</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playKeyClick();
                onToggleFullscreen();
              }}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
              className="pixel-btn bg-slate-800 hover:bg-slate-700 text-gray-200 border border-slate-600 p-1.5 rounded cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              {isFullscreen ? <Minimize className="w-3.5 h-3.5" /> : <Maximize className="w-3.5 h-3.5" />}
            </button>
          </div>
        </header>

        {/* Main 2-Column RPG Hub */}
        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-3 sm:gap-4">
          {/* LEFT COLUMN: Animated Knight Showcase Pedestal */}
          <section
            aria-label="Active Knight Showcase"
            className={`pixel-border rounded-lg p-4 flex flex-col items-center justify-between text-center relative overflow-hidden ${
              magicType === 'fire'
                ? 'bg-gradient-to-b from-[#231426]/95 via-[#161228]/95 to-[#120e1f]/95 border-amber-400/70'
                : magicType === 'frost'
                ? 'bg-gradient-to-b from-[#122036]/95 via-[#13142b]/95 to-[#0f1021]/95 border-sky-400/70'
                : magicType === 'lightning'
                ? 'bg-gradient-to-b from-[#221e10]/95 via-[#17142e]/95 to-[#0f0e21]/95 border-yellow-400/70'
                : 'bg-gradient-to-b from-[#201033]/95 via-[#15112a]/95 to-[#0d0a1b]/95 border-purple-400/70'
            }`}
          >
            {/* Knight Identity Header */}
            <div className="w-full flex items-center justify-between text-[8px] font-pixel mb-1">
              <span
                className={`px-1.5 py-0.5 rounded border inline-flex items-center gap-1 ${
                  magicType === 'fire'
                    ? 'bg-orange-950/80 text-orange-300 border-orange-500/60'
                    : magicType === 'frost'
                    ? 'bg-sky-950/80 text-sky-300 border-sky-400/60'
                    : magicType === 'lightning'
                    ? 'bg-indigo-950/80 text-yellow-300 border-yellow-400/60'
                    : 'bg-purple-950/80 text-purple-300 border-purple-400/60'
                }`}
              >
                {magicType === 'fire' ? (
                  <Flame className="w-2.5 h-2.5 text-orange-400" />
                ) : magicType === 'frost' ? (
                  <Snowflake className="w-2.5 h-2.5 text-cyan-300" />
                ) : magicType === 'lightning' ? (
                  <Zap className="w-2.5 h-2.5 text-yellow-300" />
                ) : (
                  <Moon className="w-2.5 h-2.5 text-purple-300" />
                )}
                {knightSkill.magicLabel.toUpperCase()}
              </span>
              <span className="text-amber-300 bg-black/50 px-1.5 py-0.5 rounded border border-amber-400/40">
                {currentDiff.toUpperCase()}
              </span>
            </div>

            {/* Live Animated Pixel Knight on Rune Pedestal */}
            <div className="relative w-full py-4 flex flex-col items-center justify-center">
              <div
                className="absolute w-32 h-32 rounded-full opacity-25 pointer-events-none"
                style={{
                  background: `radial-gradient(circle, ${knightSkill.primaryHex} 0%, transparent 70%)`,
                }}
                aria-hidden="true"
              />
              {HERO_MOTES.map((mote, i) => (
                <div
                  key={i}
                  className="absolute w-1.5 h-1.5 pointer-events-none animate-[fireflyDrift_2.8s_ease-in-out_infinite]"
                  style={{
                    left: mote.left,
                    bottom: mote.bottom,
                    animationDelay: mote.delay,
                    backgroundColor: knightSkill.accentColor,
                  }}
                  aria-hidden="true"
                />
              ))}

              <PixelKnight gender={profile.gender} state="idle" size={124} />

              {/* Stone Pedestal Base */}
              <div className="w-36 h-3 -mt-2 rounded-xs bg-gradient-to-b from-slate-600 to-slate-800 border-2 border-[#0d0a18] shadow-[0_6px_14px_rgba(0,0,0,0.8)]" />
              <div className="w-40 h-1.5 bg-slate-900 border-x-2 border-b-2 border-[#0d0a18]" />
            </div>

            <div className="mb-3">
              <h2 className="font-pixel text-xs sm:text-sm text-white tracking-wide">
                {knightSkill.title.toUpperCase()}
              </h2>
              <p
                className="font-silkscreen text-[10px] mt-0.5"
                style={{ color: knightSkill.accentColor }}
              >
                {knightSkill.skillName}
              </p>
            </div>

            {/* Compact Hero Stats Grid */}
            <div className="w-full grid grid-cols-2 gap-1.5 mb-3 text-left">
              <div className="bg-black/45 border border-amber-500/35 rounded px-2 py-1.5">
                <div className="font-pixel text-[7px] text-gray-400">POINTS</div>
                <div className="font-pixel text-[10px] text-amber-300 flex items-center gap-1 mt-0.5">
                  <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
                  <span className="truncate">{profile.totalPoints.toLocaleString()}</span>
                </div>
              </div>
              <div className="bg-black/45 border border-emerald-500/35 rounded px-2 py-1.5">
                <div className="font-pixel text-[7px] text-gray-400">BOSSES</div>
                <div className="font-pixel text-[10px] text-emerald-300 mt-0.5">
                  {totalBossesCleared}/60
                </div>
              </div>
              <div className="bg-black/45 border border-sky-500/35 rounded px-2 py-1.5">
                <div className="font-pixel text-[7px] text-gray-400">CODEX</div>
                <div className="font-pixel text-[10px] text-sky-300 mt-0.5">
                  {codexCount} WORDS
                </div>
              </div>
              <div className="bg-black/45 border border-purple-500/35 rounded px-2 py-1.5">
                <div className="font-pixel text-[7px] text-gray-400">ENDLESS</div>
                <div className="font-pixel text-[10px] text-cyan-300 mt-0.5">
                  BEST W{highestEndlessWave}
                </div>
              </div>
            </div>

            {/* Hero Profile / Customize Button */}
            <button
              type="button"
              onClick={() => {
                soundEngine.playKeyClick();
                onOpenProfile();
              }}
              className="pixel-btn w-full bg-slate-800 hover:bg-slate-700 text-gray-100 border border-slate-500 py-2 px-3 rounded font-pixel text-[9px] flex items-center justify-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <User className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>HERO PROFILE</span>
            </button>
          </section>

          {/* RIGHT COLUMN: RPG Command Menu (Play Modes + Sanctuary Tools) */}
          <section
            aria-label="Game Modes and Menu Options"
            className="pixel-border bg-[#141224]/95 rounded-lg p-4 sm:p-5 flex flex-col justify-between gap-3.5"
          >
            {/* Primary Play Modes */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="font-pixel text-[9px] sm:text-[10px] text-amber-300 tracking-widest">
                  SELECT ADVENTURE
                </span>
                <span className="font-silkscreen text-[10px] text-gray-400">
                  {profile.stats.battlesWon} Battles Won
                </span>
              </div>

              <div className="space-y-2.5">
                {/* Campaign Mode Primary Card */}
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playKeyClick();
                    onSelectMode('campaign');
                  }}
                  className="group pixel-btn w-full bg-gradient-to-r from-amber-950/95 via-orange-900/80 to-rose-950/90 hover:from-amber-900 hover:via-orange-800 hover:to-rose-900 text-white border-2 border-amber-400/85 p-3.5 rounded-lg shadow-pixel-gold cursor-pointer flex flex-col items-stretch text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-pixel text-xs sm:text-sm text-amber-300 flex items-center gap-1.5">
                      <Crown className="w-4 h-4 text-amber-400 shrink-0" />
                      PLAY CAMPAIGN
                    </span>
                    <span className="font-pixel text-[8px] px-2 py-0.5 rounded bg-black/55 border border-amber-400/50 text-amber-200 shrink-0">
                      STAGE {currentStageId}/{CAMPAIGN_TOTAL_STAGES} · {currentDiff.toUpperCase()}
                    </span>
                  </div>
                  <p className="font-silkscreen text-[10px] sm:text-[11px] text-amber-100/90 leading-snug">
                    Heroic Story Mode: Defeat all 20 bosses across Easy, Medium &amp; Hard with persistent HP and limited Regen.
                  </p>
                  <div className="mt-2 pt-1.5 border-t border-amber-400/20 text-[9px] font-pixel text-orange-300 flex items-center justify-between">
                    <span>CLEARED: {campaignClearedCount}/{CAMPAIGN_TOTAL_STAGES}</span>
                    <span className="text-amber-200 inline-flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                      CHOOSE KNIGHT <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>

                {/* Endless Mode Primary Card */}
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playKeyClick();
                    onSelectMode('endless');
                  }}
                  className="group pixel-btn w-full bg-gradient-to-r from-sky-950/95 via-indigo-950/85 to-purple-950/90 hover:from-sky-900 hover:via-indigo-900 hover:to-purple-900 text-white border-2 border-sky-400/85 p-3.5 rounded-lg shadow-pixel cursor-pointer flex flex-col items-stretch text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-pixel text-xs sm:text-sm text-sky-300 flex items-center gap-1.5">
                      <InfinityIcon className="w-4 h-4 text-cyan-300 shrink-0" />
                      ENDLESS SURVIVAL
                    </span>
                    <span className="font-pixel text-[8px] px-2 py-0.5 rounded bg-black/55 border border-sky-400/50 text-cyan-200 shrink-0">
                      BEST WAVE {highestEndlessWave}
                    </span>
                  </div>
                  <p className="font-silkscreen text-[10px] sm:text-[11px] text-sky-100/90 leading-snug">
                    Infinite Vocabulary Gauntlet: Every wave randomizes difficulty and heals on clear—survive as long as you can!
                  </p>
                  <div className="mt-2 pt-1.5 border-t border-sky-400/20 text-[9px] font-pixel text-cyan-300 flex items-center justify-between">
                    <span>RANDOMIZED EASY / MED / HARD</span>
                    <span className="text-sky-200 inline-flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                      ENTER GAUNTLET <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Sanctuary Navigation Grid: Leaderboard, Codex, Realms, Tutorial */}
            <div>
              <div className="font-pixel text-[9px] text-gray-400 tracking-widest mb-2">
                SANCTUARY &amp; ARCHIVES
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playKeyClick();
                    onOpenLeaderboard();
                  }}
                  className="pixel-btn bg-amber-950/65 hover:bg-amber-900/75 text-amber-200 border border-amber-500/60 p-2.5 rounded-lg text-left cursor-pointer flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <div className="w-8 h-8 rounded bg-amber-500/15 border border-amber-400/60 flex items-center justify-center shrink-0">
                    <Trophy className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-pixel text-[9px] sm:text-[10px] text-amber-300 truncate">
                      LEADERBOARD
                    </div>
                    <div className="font-silkscreen text-[9px] text-amber-100/75 truncate">
                      Easy · Med · Hard Top 10
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playKeyClick();
                    onOpenCodex();
                  }}
                  className="pixel-btn bg-slate-800/90 hover:bg-slate-700 text-gray-100 border border-slate-600 p-2.5 rounded-lg text-left cursor-pointer flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <div className="w-8 h-8 rounded bg-amber-500/10 border border-amber-400/50 flex items-center justify-center shrink-0">
                    <BookOpen className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-pixel text-[9px] sm:text-[10px] text-gray-100 truncate">
                      CODEX
                    </div>
                    <div className="font-silkscreen text-[9px] text-gray-400 truncate">
                      {codexCount} Words Saved
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playKeyClick();
                    onOpenStageSelect();
                  }}
                  className="pixel-btn bg-slate-800/90 hover:bg-slate-700 text-gray-100 border border-slate-600 p-2.5 rounded-lg text-left cursor-pointer flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <div className="w-8 h-8 rounded bg-emerald-500/10 border border-emerald-400/50 flex items-center justify-center shrink-0">
                    <Map className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-pixel text-[9px] sm:text-[10px] text-gray-100 truncate">
                      REALMS
                    </div>
                    <div className="font-silkscreen text-[9px] text-gray-400 truncate">
                      Stages &amp; Tiers
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playKeyClick();
                    onOpenTutorial();
                  }}
                  className="pixel-btn bg-sky-950/60 hover:bg-sky-900/70 text-sky-200 border border-sky-500/60 p-2.5 rounded-lg text-left cursor-pointer flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <div className="w-8 h-8 rounded bg-sky-500/15 border border-sky-400/60 flex items-center justify-center shrink-0">
                    <HelpCircle className="w-4 h-4 text-sky-300" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-pixel text-[9px] sm:text-[10px] text-sky-200 truncate">
                      TUTORIAL
                    </div>
                    <div className="font-silkscreen text-[9px] text-sky-100/75 truncate">
                      How to Play
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};
