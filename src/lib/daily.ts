// Daily confession system utilities

import { User } from './types';
import { isSameLocalDay, startOfLocalDay, formatLocalDate } from './date';

/**
 * Check if user has posted today (for daily confessions)
 */
export function hasPostedToday(user: User, now: Date, timezone: string): boolean {
  if (!user.lastDailyAt) return false;
  
  const lastDailyDate = new Date(user.lastDailyAt);
  return isSameLocalDay(lastDailyDate, now, timezone);
}

/**
 * Check if user can post a normal confession (credits > 0 OR normalPostsToday < 1)
 */
export function canPostNormal(user: User, now: Date, timezone: string): boolean {
  // Reset counters if it's a new day
  const resetUser = resetAtMidnightIfNeeded(user, now, timezone).user;
  
  return resetUser.credits > 0 || resetUser.normalPostsToday < 1;
}

/**
 * Handle successful daily post - grants credits and updates streak
 */
export function onDailyPostSuccess(user: User, now: Date, timezone: string): { user: User } {
  const updatedUser = { ...user };
  const todayISO = formatLocalDate(now, timezone);
  
  // Check if this is consecutive day
  const lastDailyDate = user.lastDailyAt ? new Date(user.lastDailyAt) : null;
  const isConsecutive = lastDailyDate && isSameLocalDay(lastDailyDate, now, timezone);
  
  if (!isConsecutive) {
    // Reset streak if not consecutive
    updatedUser.streak = 1;
  } else {
    // Increment streak
    updatedUser.streak = (user.streak || 0) + 1;
  }
  
  // Set last daily date and grant credits
  updatedUser.lastDailyAt = now.toISOString();
  updatedUser.credits = 2; // Grant 2 credits for completing daily
  
  return { user: updatedUser };
}

/**
 * Handle successful normal post - decrement credits or increment counter
 */
export function onNormalPostSuccess(user: User, now: Date, timezone: string): { user: User } {
  const updatedUser = resetAtMidnightIfNeeded(user, now, timezone).user;
  
  if (updatedUser.credits > 0) {
    // Use a credit
    updatedUser.credits = updatedUser.credits - 1;
  } else {
    // Increment normal posts counter
    updatedUser.normalPostsToday = updatedUser.normalPostsToday + 1;
  }
  
  return { user: updatedUser };
}

/**
 * Reset credits and normal posts counter at midnight if needed
 */
export function resetAtMidnightIfNeeded(user: User, now: Date, timezone: string): { user: User } {
  const updatedUser = { ...user };
  
  // Check if we need to reset (new day)
  const lastResetDate = user.lastDailyAt ? new Date(user.lastDailyAt) : null;
  const shouldReset = !lastResetDate || !isSameLocalDay(lastResetDate, now, timezone);
  
  if (shouldReset) {
    updatedUser.credits = 0;
    updatedUser.normalPostsToday = 0;
  }
  
  return { user: updatedUser };
}

/**
 * Get daily confession prompt based on user preferences
 */
export function getDailyPrompt(user: User): string {
  const prompts = [
    "What's something you're grateful for today?",
    "What challenged you today?",
    "What made you smile today?",
    "What's on your mind right now?",
    "What are you looking forward to?",
    "What did you learn today?",
    "What's something you want to improve?",
    "What brought you joy today?",
    "What's a small win you had today?",
    "What's something you're proud of?"
  ];
  
  // Use streak to cycle through prompts for variety
  const promptIndex = (user.streak || 0) % prompts.length;
  return prompts[promptIndex];
}

/**
 * Check if user is eligible for daily confession
 */
export function canPostDaily(user: User, now: Date, timezone: string): boolean {
  if (!user.dailyOptIn) return false;
  
  // Check if user hasn't posted daily today
  return !hasPostedToday(user, now, timezone);
}

/**
 * Get user's daily streak status
 */
export function getStreakStatus(user: User): { streak: number; isActive: boolean } {
  const streak = user.streak || 0;
  return {
    streak,
    isActive: streak > 0
  };
}

/**
 * Get daily window status for user
 */
export function getDailyWindowStatus(user: User, now: Date, timezone: string): {
  isActive: boolean;
  timeRemaining?: number;
  nextWindow?: string;
} {
  if (!user.dailyWindow) {
    return { isActive: true }; // No window restriction
  }
  
  const localTime = new Date(now.toLocaleString("en-US", { timeZone: timezone }));
  const currentHour = localTime.getHours();
  
  switch (user.dailyWindow) {
    case "18-20":
      return {
        isActive: currentHour >= 18 && currentHour < 20,
        timeRemaining: currentHour < 18 ? (18 - currentHour) * 60 * 60 * 1000 : undefined,
        nextWindow: currentHour >= 20 ? "18:00" : undefined
      };
    case "20-22":
      return {
        isActive: currentHour >= 20 && currentHour < 22,
        timeRemaining: currentHour < 20 ? (20 - currentHour) * 60 * 60 * 1000 : undefined,
        nextWindow: currentHour >= 22 ? "20:00" : undefined
      };
    case "22-24":
      return {
        isActive: currentHour >= 22 || currentHour < 24,
        timeRemaining: currentHour < 22 ? (22 - currentHour) * 60 * 60 * 1000 : undefined,
        nextWindow: undefined
      };
    default:
      return { isActive: true };
  }
}
