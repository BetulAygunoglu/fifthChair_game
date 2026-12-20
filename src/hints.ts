import type { CharId } from "./App";

// How many times per game the player may ask the observer for a hint.
export const MAX_HINTS = 2;

/**
 * Chooses who the observer rules out as human.
 *
 * - Never the machine, so a hint can never mislead.
 * - Never someone already ruled out by an earlier hint.
 * - Prefers someone the player has not already marked "clear", so a hint is
 *   not wasted on a conclusion they had already reached. If every remaining
 *   human is already marked clear, it still confirms one of them.
 *
 * Returns null when there is nobody left to rule out.
 */
export function pickHintTarget(
  ids: readonly CharId[],
  aiId: CharId,
  marks: Partial<Record<CharId, string | null>>,
  hinted: readonly CharId[],
  random: () => number = Math.random,
): CharId | null {
  const humans = ids.filter((id) => id !== aiId && !hinted.includes(id));
  const fresh = humans.filter((id) => marks[id] !== "clear");
  const pool = fresh.length > 0 ? fresh : humans;
  if (pool.length === 0) return null;
  return pool[Math.floor(random() * pool.length)];
}
