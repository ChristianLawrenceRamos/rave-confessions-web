// Demon Hours logic and theming

/**
 * Check if demon hours are currently active (3-4 AM local time)
 */
export function isDemonActive(date: Date = new Date()): boolean {
  const hour = date.getHours();
  return hour >= 3 && hour < 4;
}

/**
 * Get demon theme classes based on active status
 */
export function demonTheme(active: boolean): { bg: string; text: string; classes: string } {
  if (active) {
    return {
      bg: 'linear-gradient(180deg, #0B0217 0%, #000000 100%)',
      text: '#E5E7EB',
      classes: 'demon-theme'
    };
  }
  
  return {
    bg: 'hsl(var(--background))',
    text: 'hsl(var(--foreground))',
    classes: ''
  };
}

/**
 * Get demon status information
 */
export function getDemonStatus() {
  const now = new Date();
  const isActive = isDemonActive(now);
  
  if (isActive) {
    const endTime = new Date(now);
    endTime.setHours(4, 0, 0, 0);
    
    const timeRemaining = endTime.getTime() - now.getTime();
    
    return {
      isActive: true,
      timeRemaining: Math.max(0, timeRemaining)
    };
  } else {
    // Calculate time until next demon hour
    const next3AM = new Date(now);
    next3AM.setHours(3, 0, 0, 0);
    
    // If it's already past 3 AM today, set to tomorrow
    if (now.getHours() >= 3) {
      next3AM.setDate(next3AM.getDate() + 1);
    }
    
    const timeUntilStart = next3AM.getTime() - now.getTime();
    
    return {
      isActive: false,
      timeUntilStart: Math.max(0, timeUntilStart)
    };
  }
}

/**
 * Get time remaining in current demon hour
 */
export function getTimeRemainingInDemonHour(): number {
  const now = new Date();
  const endTime = new Date(now);
  endTime.setHours(4, 0, 0, 0);
  
  return endTime.getTime() - now.getTime();
}

/**
 * Get demon prompt text
 */
export function getDemonPrompt(): string {
  return "I confess… what kept me awake tonight is…";
}

/**
 * Check if content should be auto-confessed during demon hours
 */
export function shouldAutoConfess(violationCategory?: string): boolean {
  return isDemonActive() && violationCategory !== undefined;
}

/**
 * Get demon hour banner text
 */
export function getDemonBannerText(): string {
  return "Demon Hours 🕯️ — unlimited confessions, 3–4 a.m.";
}

/**
 * Get demon hour inactive message
 */
export function getDemonInactiveMessage(): string {
  return "The hour has ended. See you tonight.";
}

/**
 * Get demon hour countdown text
 */
export function getDemonCountdownText(timeRemaining: number): string {
  const minutes = Math.floor(timeRemaining / 60000);
  const seconds = Math.floor((timeRemaining % 60000) / 1000);
  
  if (minutes > 0) {
    return `${minutes}m ${seconds}s remaining`;
  } else {
    return `${seconds}s remaining`;
  }
}
