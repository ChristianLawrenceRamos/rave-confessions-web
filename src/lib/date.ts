// Date utilities for timezone-aware operations

/**
 * Get current local time in the specified timezone
 */
export function localNow(timezone: string): Date {
  const now = new Date();
  // Convert to the specified timezone
  return new Date(now.toLocaleString("en-US", { timeZone: timezone }));
}

/**
 * Check if two dates are on the same local day in the specified timezone
 */
export function isSameLocalDay(a: Date, b: Date, timezone: string): boolean {
  const aLocal = new Date(a.toLocaleString("en-US", { timeZone: timezone }));
  const bLocal = new Date(b.toLocaleString("en-US", { timeZone: timezone }));
  
  return (
    aLocal.getFullYear() === bLocal.getFullYear() &&
    aLocal.getMonth() === bLocal.getMonth() &&
    aLocal.getDate() === bLocal.getDate()
  );
}

/**
 * Get the start of the local day (00:00:00) in the specified timezone
 */
export function startOfLocalDay(date: Date, timezone: string): Date {
  const localDate = new Date(date.toLocaleString("en-US", { timeZone: timezone }));
  localDate.setHours(0, 0, 0, 0);
  
  // Convert back to UTC
  const utcOffset = localDate.getTimezoneOffset() * 60000;
  const localOffset = new Date(localDate.toLocaleString("en-US", { timeZone: timezone })).getTimezoneOffset() * 60000;
  
  return new Date(localDate.getTime() + utcOffset - localOffset);
}

/**
 * Get the end of the local day (23:59:59.999) in the specified timezone
 */
export function endOfLocalDay(date: Date, timezone: string): Date {
  const localDate = new Date(date.toLocaleString("en-US", { timeZone: timezone }));
  localDate.setHours(23, 59, 59, 999);
  
  // Convert back to UTC
  const utcOffset = localDate.getTimezoneOffset() * 60000;
  const localOffset = new Date(localDate.toLocaleString("en-US", { timeZone: timezone })).getTimezoneOffset() * 60000;
  
  return new Date(localDate.getTime() + utcOffset - localOffset);
}

/**
 * Format a date as YYYY-MM-DD in the specified timezone
 */
export function formatLocalDate(date: Date, timezone: string): string {
  const localDate = new Date(date.toLocaleString("en-US", { timeZone: timezone }));
  const year = localDate.getFullYear();
  const month = String(localDate.getMonth() + 1).padStart(2, '0');
  const day = String(localDate.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Get the current local date as YYYY-MM-DD in the specified timezone
 */
export function getCurrentLocalDate(timezone: string): string {
  return formatLocalDate(new Date(), timezone);
}

/**
 * Check if a date is today in the specified timezone
 */
export function isToday(date: Date, timezone: string): boolean {
  return isSameLocalDay(date, new Date(), timezone);
}

/**
 * Get time until next hour in milliseconds
 */
export function getTimeUntilNextHour(timezone: string): number {
  const now = localNow(timezone);
  const nextHour = new Date(now);
  nextHour.setHours(now.getHours() + 1, 0, 0, 0);
  return nextHour.getTime() - now.getTime();
}

/**
 * Format time remaining as mm:ss
 */
export function formatTimeRemaining(milliseconds: number): string {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

/**
 * Get user's timezone from browser or default to UTC
 */
export function getUserTimezone(): string {
  if (typeof window !== 'undefined') {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  }
  return 'UTC';
}
