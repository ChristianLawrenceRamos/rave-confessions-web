// Poop Streak Logic for Auto-Confessions

export function updatePoopStreakOnKeep(user: any, now: Date, tz?: string): { user: any } {
  const today = now.toISOString().split('T')[0];
  const lastPoop = user.lastPoopAt;
  
  let newStreak = 1;
  
  if (lastPoop) {
    const lastPoopDate = new Date(lastPoop);
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    
    // If last poop was yesterday, increment streak
    if (lastPoopDate.toDateString() === yesterday.toDateString()) {
      newStreak = (user.poopStreak || 0) + 1;
    }
    // If last poop was today, keep current streak
    else if (lastPoopDate.toDateString() === now.toDateString()) {
      newStreak = user.poopStreak || 0;
    }
    // Otherwise, reset to 1 (gap in days)
    else {
      newStreak = 1;
    }
  }
  
  return {
    user: {
      ...user,
      poopStreak: newStreak,
      lastPoopAt: today
    }
  };
}

export function resetPoopStreakIfMissed(user: any, now: Date, tz?: string): { user: any } {
  const today = now.toISOString().split('T')[0];
  const lastPoop = user.lastPoopAt;
  
  if (lastPoop) {
    const lastPoopDate = new Date(lastPoop);
    const twoDaysAgo = new Date(now);
    twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
    
    // If last poop was more than 2 days ago, reset streak
    if (lastPoopDate < twoDaysAgo) {
      return {
        user: {
          ...user,
          poopStreak: 0
        }
      };
    }
  }
  
  return { user };
}

export function getPoopStreakEmoji(streak: number): string {
  if (streak === 0) return '💩';
  if (streak < 3) return '💩';
  if (streak < 7) return '🔥';
  if (streak < 14) return '⚡';
  if (streak < 30) return '👑';
  return '🏆';
}

export function getPoopStreakMessage(streak: number): string {
  if (streak === 0) return 'No streak yet';
  if (streak === 1) return '1 day streak';
  if (streak < 7) return `${streak} day streak`;
  if (streak < 30) return `${streak} day streak`;
  return `${streak} day streak!`;
}

export function shouldShowPoopBadge(user: any, confession: any): boolean {
  // Show badge if:
  // 1. User has poop badge enabled for public
  // 2. OR this is the user's own confession and they have any streak
  // 3. AND the confession is an auto-confession
  
  if (!confession.__autoConfession) return false;
  
  if (user.poopBadgePublic && user.poopStreak > 0) {
    return true;
  }
  
  if (confession.ownerId === user.id && user.poopStreak > 0) {
    return true;
  }
  
  return false;
}

export function getPoopStreakDisplay(user: any): { emoji: string; text: string; showPublic: boolean } {
  const streak = user.poopStreak || 0;
  
  return {
    emoji: getPoopStreakEmoji(streak),
    text: getPoopStreakMessage(streak),
    showPublic: user.poopBadgePublic && streak > 0
  };
}
