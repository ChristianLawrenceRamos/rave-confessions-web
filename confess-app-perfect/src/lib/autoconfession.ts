// Auto-confession replacement system

/**
 * Get the auto-confession text that replaces violations during Demon Hours
 */
export function getAutoConfession(): string {
  return "I confess… I pooped my pants.";
}

/**
 * Check if a confession is an auto-confession
 */
export function isAutoConfession(confession: { __autoConfession?: boolean }): boolean {
  return confession.__autoConfession === true;
}

/**
 * Check if user can still modify an auto-confession (within 10 minutes)
 */
export function canModifyAutoConfession(confession: { createdAt?: string }): boolean {
  if (!confession.createdAt) return false;
  
  const createdAt = new Date(confession.createdAt);
  const now = new Date();
  const diffInMinutes = (now.getTime() - createdAt.getTime()) / (1000 * 60);
  
  return diffInMinutes < 10;
}

/**
 * Get the modification window remaining time in minutes
 */
export function getModificationWindowRemaining(confession: { createdAt?: string }): number {
  if (!confession.createdAt) return 0;
  
  const createdAt = new Date(confession.createdAt);
  const now = new Date();
  const diffInMinutes = (now.getTime() - createdAt.getTime()) / (1000 * 60);
  
  return Math.max(0, 10 - Math.ceil(diffInMinutes));
}

/**
 * Get toast message for auto-confession replacement
 */
export function getAutoConfessionToast(): string {
  return "Your confession was adjusted. You can delete it or keep it.";
}

/**
 * Get toast message for keeping auto-confession
 */
export function getKeepToast(streak: number): string {
  return `Kept. Poop streak +1 💩 (${streak} total)`;
}

/**
 * Get toast message for deleting auto-confession
 */
export function getDeleteToast(): string {
  return "Deleted.";
}

/**
 * Get auto-confession UI hint text
 */
export function getAutoConfessionHint(): string {
  return "Auto-Confession 🫠 — keep it or delete it?";
}
