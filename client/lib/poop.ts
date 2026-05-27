// Poop streak tracking system

export interface User {
  poopStreak?: number;
  lastPoopAt?: string;
  showPoopBadge?: boolean;
}

/**
 * Update user's poop streak when they keep an auto-confession
 */
export function updatePoopStreakOnKeep(user: User, now: Date, timezone: string): { user: User } {
  const updatedUser = { ...user };
  const todayISO = formatLocalDate(now, timezone);
  
  // Check if this is consecutive day
  const lastPoopDate = user.lastPoopAt ? new Date(user.lastPoopAt) : null;
  const isConsecutive = lastPoopDate && isSameLocalDay(lastPoopDate, now, timezone);
  
  if (!isConsecutive) {
    // Check if it's the next day (consecutive)
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayISO = formatLocalDate(yesterday, timezone);
    
    if (lastPoopDate && formatLocalDate(lastPoopDate, timezone) === yesterdayISO) {
      // Consecutive day - increment streak
      updatedUser.poopStreak = (user.poopStreak || 0) + 1;
    } else {
      // Gap > 1 day - reset to 1
      updatedUser.poopStreak = 1;
    }
  } else {
    // Same day - no change to streak
    updatedUser.poopStreak = user.poopStreak || 0;
  }
  
  // Set last poop date
  updatedUser.lastPoopAt = now.toISOString();
  
  return { user: updatedUser };
}

/**
 * Reset poop streak if user missed a day (called with daily reset)
 */
export function resetPoopStreakIfMissed(user: User, now: Date, timezone: string): { user: User } {
  const updatedUser = { ...user };
  
  if (!user.lastPoopAt) {
    return { user: updatedUser };
  }
  
  const lastPoopDate = new Date(user.lastPoopAt);
  const lastPoopISO = formatLocalDate(lastPoopDate, timezone);
  const todayISO = formatLocalDate(now, timezone);
  
  // Check if it's been more than 1 day since last poop
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayISO = formatLocalDate(yesterday, timezone);
  
  if (lastPoopISO !== todayISO && lastPoopISO !== yesterdayISO) {
    // Missed more than 1 day - reset streak
    updatedUser.poopStreak = 0;
  }
  
  return { user: updatedUser };
}

/**
 * Get user's current poop streak status
 */
export function getPoopStreakStatus(user: User): {
  streak: number;
  isActive: boolean;
  lastPoopDate?: string;
} {
  const streak = user.poopStreak || 0;
  return {
    streak,
    isActive: streak > 0,
    lastPoopDate: user.lastPoopAt
  };
}

/**
 * Check if user should show poop badge
 */
export function shouldShowPoopBadge(user: User): boolean {
  return user.showPoopBadge === true && (user.poopStreak || 0) > 0;
}

/**
 * Toggle poop badge visibility
 */
export function togglePoopBadge(user: User): { user: User } {
  return {
    user: {
      ...user,
      showPoopBadge: !user.showPoopBadge
    }
  };
}

/**
 * Get poop streak display text
 */
export function getPoopStreakText(streak: number): string {
  if (streak === 0) {
    return "No streak";
  } else if (streak === 1) {
    return "1 day";
  } else {
    return `${streak} days`;
  }
}

/**
 * Get poop streak emoji based on streak length
 */
export function getPoopStreakEmoji(streak: number): string {
  if (streak === 0) {
    return "💩";
  } else if (streak < 3) {
    return "💩";
  } else if (streak < 7) {
    return "💩💩";
  } else if (streak < 14) {
    return "💩💩💩";
  } else {
    return "💩💩💩💩";
  }
}

// Helper functions for date operations
function formatLocalDate(date: Date, timezone: string): string {
  return new Date(date.toLocaleString("en-US", { timeZone: timezone }))
    .toISOString()
    .split('T')[0];
}

function isSameLocalDay(date1: Date, date2: Date, timezone: string): boolean {
  const local1 = formatLocalDate(date1, timezone);
  const local2 = formatLocalDate(date2, timezone);
  return local1 === local2;
}
