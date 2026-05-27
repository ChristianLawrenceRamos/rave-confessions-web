// Demon Hours Logic for Confess App

export function isDemonActive(now: Date, timezone?: string): boolean {
  const hour = now.getHours();
  return hour >= 3 && hour < 4;
}

export function onDemonPostSuccess(user: any, now: Date, tz?: string): { user: any } {
  return {
    user: {
      ...user,
      lastDemonAt: now.toISOString().split('T')[0],
      demonStreak: (user.demonStreak || 0) + 1
    }
  };
}

export function demonTheme(active: boolean): { bg: string; text: string; className: string } {
  if (active) {
    return {
      bg: 'linear-gradient(180deg, #0B0217 0%, #000000 100%)',
      text: '#E5E7EB',
      className: 'demon-theme'
    };
  }
  
  return {
    bg: '#FAFAFB',
    text: '#111827',
    className: 'bg-bg text-text-primary'
  };
}

export function shouldAutoConfess(now: Date, tz: string, violationCategory?: string): boolean {
  return isDemonActive(now, tz) && violationCategory !== null;
}

export function getDemonHoursCountdown(): { hours: number; minutes: number } {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(3, 0, 0, 0); // 3:00 AM tomorrow
  
  const diff = tomorrow.getTime() - now.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  return { hours, minutes };
}

export function getTimeUntilDemonEnds(): { minutes: number; seconds: number } {
  const now = new Date();
  const endOfDemon = new Date(now);
  endOfDemon.setHours(4, 0, 0, 0); // 4:00 AM today or tomorrow
  
  if (endOfDemon <= now) {
    endOfDemon.setDate(endOfDemon.getDate() + 1);
  }
  
  const diff = endOfDemon.getTime() - now.getTime();
  const minutes = Math.floor(diff / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  
  return { minutes, seconds };
}

export function formatDemonTime(hours: number, minutes: number): string {
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
}

export function isInDemonWindow(date: Date): boolean {
  const hour = date.getHours();
  return hour >= 3 && hour < 4;
}

export function getDemonHoursStatus(): 'active' | 'upcoming' | 'ended' {
  const now = new Date();
  const hour = now.getHours();
  
  if (hour >= 3 && hour < 4) {
    return 'active';
  } else if (hour < 3) {
    return 'upcoming';
  } else {
    return 'ended';
  }
}

export function getNextDemonHours(): Date {
  const now = new Date();
  const next = new Date(now);
  
  if (now.getHours() >= 4) {
    // If it's past 4 AM, next demon hours is tomorrow
    next.setDate(next.getDate() + 1);
  }
  
  next.setHours(3, 0, 0, 0);
  return next;
}

export function getTimeUntilDemonHours(): { hours: number; minutes: number } {
  const now = new Date();
  const next = getNextDemonHours();
  
  const diff = next.getTime() - now.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  return { hours, minutes };
}

export function getTimeUntilNextHour(): { hours: number; minutes: number } {
  const now = new Date();
  const nextHour = new Date(now);
  nextHour.setHours(now.getHours() + 1, 0, 0, 0);
  
  const diff = nextHour.getTime() - now.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  return { hours, minutes };
}
