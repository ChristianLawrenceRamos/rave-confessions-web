// Poop streak management

const STORAGE_KEY_POOP = 'confess_poop_streak';
const STORAGE_KEY_LAST_POOP = 'confess_last_poop_date';

/**
 * Get current poop streak
 */
export function getPoopStreak(): number {
  try {
    return parseInt(localStorage.getItem(STORAGE_KEY_POOP) || '0', 10);
  } catch {
    return 0;
  }
}

/**
 * Increment poop streak
 */
export function incrementPoopStreak(): number {
  const current = getPoopStreak();
  const newStreak = current + 1;
  const today = new Date().toDateString();
  
  localStorage.setItem(STORAGE_KEY_POOP, newStreak.toString());
  localStorage.setItem(STORAGE_KEY_LAST_POOP, today);
  
  return newStreak;
}

/**
 * Reset poop streak
 */
export function resetPoopStreak(): void {
  localStorage.setItem(STORAGE_KEY_POOP, '0');
  localStorage.removeItem(STORAGE_KEY_LAST_POOP);
}

/**
 * Check if poop streak should be incremented today
 */
export function shouldIncrementPoopStreak(): boolean {
  const today = new Date().toDateString();
  const lastPoopDate = localStorage.getItem(STORAGE_KEY_LAST_POOP);
  
  return lastPoopDate !== today;
}

/**
 * Get poop streak message
 */
export function getPoopStreakMessage(streak: number): string {
  if (streak === 0) {
    return 'No poop streak yet 💩';
  }
  
  if (streak === 1) {
    return 'Poop streak: 1 💩';
  }
  
  return `Poop streak: ${streak} 💩`;
}

/**
 * Get poop badge display
 */
export function getPoopBadge(streak: number): string {
  if (streak === 0) return '';
  return `💩 ${streak}`;
}
