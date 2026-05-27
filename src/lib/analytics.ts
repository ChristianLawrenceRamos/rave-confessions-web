// Analytics tracking system

export interface AnalyticsEvent {
  event: string;
  userId?: string;
  timestamp: string;
  properties?: Record<string, any>;
}

/**
 * Track an analytics event
 */
export async function track(
  event: string, 
  userId?: string, 
  properties?: Record<string, any>
): Promise<void> {
  try {
    const analyticsEvent: AnalyticsEvent = {
      event,
      userId,
      timestamp: new Date().toISOString(),
      properties
    };

    // In a real app, this would send to your analytics service
    console.log('Analytics Event:', analyticsEvent);
    
    // For now, we'll store in localStorage for demo purposes
    if (typeof window !== 'undefined') {
      const existingEvents = JSON.parse(localStorage.getItem('analytics_events') || '[]');
      existingEvents.push(analyticsEvent);
      
      // Keep only last 100 events to prevent storage bloat
      if (existingEvents.length > 100) {
        existingEvents.splice(0, existingEvents.length - 100);
      }
      
      localStorage.setItem('analytics_events', JSON.stringify(existingEvents));
    }
  } catch (error) {
    console.error('Analytics tracking failed:', error);
  }
}

/**
 * Track demon auto-confession triggered
 */
export async function trackDemonAutoConfession(
  userId: string, 
  localDate: string, 
  category: string
): Promise<void> {
  await track('demon_autoconfession_triggered', userId, {
    localDate,
    category,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  });
}

/**
 * Track poop streak increment
 */
export async function trackPoopStreakIncrement(
  userId: string, 
  localDate: string, 
  streak: number
): Promise<void> {
  await track('poop_streak_increment', userId, {
    localDate,
    streak,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  });
}

/**
 * Track poop streak reset
 */
export async function trackPoopStreakReset(
  userId: string, 
  localDate: string, 
  previousStreak: number
): Promise<void> {
  await track('poop_streak_reset', userId, {
    localDate,
    previousStreak,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  });
}

/**
 * Track confession submission
 */
export async function trackConfessionSubmit(
  userId: string,
  mode: 'normal' | 'daily' | 'demon',
  category: string,
  isAutoConfession?: boolean
): Promise<void> {
  await track('confession_submit', userId, {
    mode,
    category,
    isAutoConfession,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  });
}

/**
 * Track vote action
 */
export async function trackVote(
  userId: string,
  confessionId: string,
  direction: 'up' | 'down',
  category: string
): Promise<void> {
  await track('confession_vote', userId, {
    confessionId,
    direction,
    category
  });
}

/**
 * Track report action
 */
export async function trackReport(
  userId: string,
  confessionId: string,
  category: string,
  reason?: string
): Promise<void> {
  await track('confession_report', userId, {
    confessionId,
    category,
    reason
  });
}

/**
 * Get analytics events from localStorage (for demo purposes)
 */
export function getAnalyticsEvents(): AnalyticsEvent[] {
  if (typeof window === 'undefined') {
    return [];
  }
  
  try {
    return JSON.parse(localStorage.getItem('analytics_events') || '[]');
  } catch (error) {
    console.error('Failed to get analytics events:', error);
    return [];
  }
}

/**
 * Clear analytics events (for demo purposes)
 */
export function clearAnalyticsEvents(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('analytics_events');
  }
}
