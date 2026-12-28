import { isSupabaseConfigured, supabase, SUPABASE_URL } from '../lib/supabase';
import { DifficultyLevel } from '../types/game';

export interface LeaderboardEntry {
  id: string;
  player_name: string;
  difficulty: DifficultyLevel;
  score: number;
  highest_stage: number;
  created_at: string;
}

export interface SubmitScoreInput {
  playerName: string;
  difficulty: DifficultyLevel;
  score: number;
  highestStage: number;
}

const NICKNAME_STORAGE_KEY = 'wordbound_pixel_rpg_nickname_v1';
const LEADERBOARD_ENDPOINT = `${SUPABASE_URL || 'supabase'}/rest/v1/leaderboard`;
const VALID_DIFFICULTIES: readonly DifficultyLevel[] = ['easy', 'medium', 'hard'];

function normalizeDifficulty(value: unknown): DifficultyLevel {
  return VALID_DIFFICULTIES.includes(value as DifficultyLevel)
    ? (value as DifficultyLevel)
    : 'easy';
}

export function loadSavedNickname(): string {
  try {
    return localStorage.getItem(NICKNAME_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

export function saveNickname(name: string): void {
  try {
    localStorage.setItem(NICKNAME_STORAGE_KEY, name.trim().slice(0, 20));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export async function fetchTopLeaderboard(
  difficulty: DifficultyLevel,
  limit = 10
): Promise<LeaderboardEntry[]> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Cloud leaderboard is not configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
  }

  const safeDiff = normalizeDifficulty(difficulty);
  const safeLimit = Math.max(1, Math.min(50, Math.floor(limit)));
  const params = {
    select: 'id,player_name,difficulty,score,highest_stage,created_at',
    difficulty: safeDiff,
    limit: safeLimit,
  };
  console.info('[API REQ]', 'GET', LEADERBOARD_ENDPOINT, params);

  try {
    const { data, error, status } = await supabase
      .from('leaderboard')
      .select('id, player_name, difficulty, score, highest_stage, created_at')
      .eq('difficulty', safeDiff)
      .order('score', { ascending: false })
      .order('highest_stage', { ascending: false })
      .order('created_at', { ascending: true })
      .limit(safeLimit);

    if (error) {
      throw new Error(error.message || 'Failed to fetch leaderboard rankings.');
    }

    const entries: LeaderboardEntry[] = (data ?? []).map((row) => ({
      id: String(row.id),
      player_name: String(row.player_name),
      difficulty: normalizeDifficulty(row.difficulty),
      score: Number(row.score),
      highest_stage: Number(row.highest_stage),
      created_at: String(row.created_at),
    }));

    console.info('[API RES]', LEADERBOARD_ENDPOINT, status, {
      difficulty: safeDiff,
      count: entries.length,
    });
    return entries;
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to reach cloud leaderboard.';
    const stack = err instanceof Error ? err.stack : undefined;
    console.error('[API ERR]', LEADERBOARD_ENDPOINT, message, stack);
    throw new Error(message);
  }
}

export async function submitLeaderboardScore(input: SubmitScoreInput): Promise<LeaderboardEntry> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Cloud leaderboard is not configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
  }

  const trimmedName = input.playerName.trim();
  if (trimmedName.length < 1 || trimmedName.length > 20) {
    throw new Error('Nickname must be between 1 and 20 characters.');
  }

  const safeDiff = normalizeDifficulty(input.difficulty);
  const payload = {
    player_name: trimmedName,
    difficulty: safeDiff,
    score: Math.max(0, Math.floor(input.score)),
    highest_stage: Math.max(1, Math.floor(input.highestStage)),
  };

  console.info('[API REQ]', 'POST', LEADERBOARD_ENDPOINT, payload);

  try {
    const { data, error, status } = await supabase
      .from('leaderboard')
      .insert(payload)
      .select('id, player_name, difficulty, score, highest_stage, created_at')
      .single();

    if (error || !data) {
      throw new Error(error?.message || 'Failed to submit score to the cloud leaderboard.');
    }

    const entry: LeaderboardEntry = {
      id: String(data.id),
      player_name: String(data.player_name),
      difficulty: normalizeDifficulty(data.difficulty),
      score: Number(data.score),
      highest_stage: Number(data.highest_stage),
      created_at: String(data.created_at),
    };

    saveNickname(trimmedName);
    console.info('[API RES]', LEADERBOARD_ENDPOINT, status, entry);
    return entry;
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to submit score.';
    const stack = err instanceof Error ? err.stack : undefined;
    console.error('[API ERR]', LEADERBOARD_ENDPOINT, message, stack);
    throw new Error(message);
  }
}
