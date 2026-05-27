// Demon Hours utilities

import { User, DemonTheme } from './types';
import { formatLocalDate } from './date';

/**
 * Check if Demon Hours are currently active (3-4 AM local time)
 */
export function isDemonActive(now: Date, timezone: string): boolean {
  const localTime = new Date(now.toLocaleString("en-US", { timeZone: timezone }));
  const hour = localTime.getHours();
  
  // Demon Hours are from 3:00 AM to 3:59:59 AM
  return hour === 3;
}

/**
 * Handle successful demon post - set lastDemonAt and optional streak logic
 */
export function onDemonPostSuccess(user: User, now: Date, timezone: string): { user: User } {
  const updatedUser = { ...user };
  const todayISO = formatLocalDate(now, timezone);
  
  // Set last demon post date
  updatedUser.lastDemonAt = now.toISOString();
  
  // Optional: increment demon streak (for future use)
  const lastDemonDate = user.lastDemonAt ? new Date(user.lastDemonAt) : null;
  const isConsecutive = lastDemonDate && 
    formatLocalDate(lastDemonDate, timezone) === todayISO;
  
  if (!isConsecutive) {
    // Could reset demon streak here if not consecutive
    // For now, we'll just track the last demon post
  }
  
  // NO credits changes here - demon posts don't affect daily system
  
  return { user: updatedUser };
}

/**
 * Get demon theme colors for when active
 */
export function demonTheme(active: boolean): DemonTheme {
  if (!active) {
    return {
      bg: '#FFFFFF',
      text: '#000000'
    };
  }
  
  return {
    bg: 'linear-gradient(180deg, #0B0217 0%, #000000 100%)',
    text: '#E5E7EB'
  };
}

/**
 * Get time until next Demon Hours in milliseconds
 */
export function getTimeUntilDemonHours(timezone: string): number {
  const now = new Date();
  const localTime = new Date(now.toLocaleString("en-US", { timeZone: timezone }));
  
  // Calculate next 3 AM
  const nextDemonHour = new Date(localTime);
  nextDemonHour.setHours(3, 0, 0, 0);
  
  // If it's past 3 AM today, get tomorrow's 3 AM
  if (localTime.getHours() >= 3) {
    nextDemonHour.setDate(nextDemonHour.getDate() + 1);
  }
  
  return nextDemonHour.getTime() - now.getTime();
}

/**
 * Get time remaining in current Demon Hour in milliseconds
 */
export function getTimeRemainingInDemonHour(timezone: string): number {
  if (!isDemonActive(new Date(), timezone)) {
    return 0;
  }
  
  const now = new Date();
  const localTime = new Date(now.toLocaleString("en-US", { timeZone: timezone }));
  
  // Calculate end of current Demon Hour (4:00 AM)
  const endOfDemonHour = new Date(localTime);
  endOfDemonHour.setHours(4, 0, 0, 0);
  
  return endOfDemonHour.getTime() - now.getTime();
}

/**
 * Get demon status information
 */
export function getDemonStatus(timezone: string): {
  isActive: boolean;
  timeRemaining?: number;
  nextDemonHours?: number;
  canPost: boolean;
} {
  const now = new Date();
  const active = isDemonActive(now, timezone);
  
  if (active) {
    return {
      isActive: true,
      timeRemaining: getTimeRemainingInDemonHour(timezone),
      canPost: true
    };
  }
  
  return {
    isActive: false,
    nextDemonHours: getTimeUntilDemonHours(timezone),
    canPost: false
  };
}

/**
 * Get demon hour prompt for compose
 */
export function getDemonPrompt(): string {
  const prompts = [
    "I confess... what kept me awake tonight is...",
    "The thoughts running through my mind at 3 AM are...",
    "What I can only admit in the darkness is...",
    "The secret I've been holding onto is...",
    "What I wish I could tell everyone is...",
    "The truth I've been avoiding is...",
    "What's really keeping me up tonight is...",
    "The confession I've been too afraid to make is...",
    "In these quiet hours, I admit...",
    "What the night has revealed to me is..."
  ];
  
  // Use current time to get a consistent prompt for the session
  const promptIndex = new Date().getMinutes() % prompts.length;
  return prompts[promptIndex];
}

/**
 * Check if user has posted during demon hours today
 */
export function hasPostedDemonToday(user: User, now: Date, timezone: string): boolean {
  if (!user.lastDemonAt) return false;
  
  const lastDemonDate = new Date(user.lastDemonAt);
  const todayISO = formatLocalDate(now, timezone);
  const lastDemonISO = formatLocalDate(lastDemonDate, timezone);
  
  return todayISO === lastDemonISO;
}

/**
 * Get demon participation stats (for future analytics)
 */
export function getDemonStats(user: User): {
  totalDemonPosts: number;
  lastDemonPost?: string;
  demonStreak?: number;
} {
  return {
    totalDemonPosts: 0, // Would need to be tracked separately
    lastDemonPost: user.lastDemonAt,
    demonStreak: user.demonStreak
  };
}
