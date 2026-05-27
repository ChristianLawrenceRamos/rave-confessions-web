import { useState, useEffect, useCallback } from 'react';

export interface UserStreaks {
  dailyStreak: number;
  poopStreak: number;
  lastDailyAt?: string;
  lastPoopAt?: string;
  credits: number;
  normalPostsToday: number;
  dailyOptIn: boolean;
  demonOptIn: boolean;
  showPoopBadge: boolean;
}

const STORAGE_KEY = 'confess_user_streaks';

const defaultStreaks: UserStreaks = {
  dailyStreak: 0,
  poopStreak: 0,
  credits: 0,
  normalPostsToday: 0,
  dailyOptIn: true,
  demonOptIn: true,
  showPoopBadge: false
};

export function useStreaks() {
  const [streaks, setStreaks] = useState<UserStreaks>(defaultStreaks);

  // Load streaks from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setStreaks({ ...defaultStreaks, ...parsed });
      } catch (error) {
        console.error('Failed to parse stored streaks:', error);
        setStreaks(defaultStreaks);
      }
    }
  }, []);

  // Save streaks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(streaks));
  }, [streaks]);

  // Check if user has posted daily today
  const hasPostedToday = useCallback(() => {
    if (!streaks.lastDailyAt) return false;
    
    const lastDaily = new Date(streaks.lastDailyAt);
    const today = new Date();
    
    return lastDaily.toDateString() === today.toDateString();
  }, [streaks.lastDailyAt]);

  // Check if user can post normal confessions today
  const canPostNormal = useCallback(() => {
    // Base: 1 normal post per day
    if (streaks.normalPostsToday < 1) return true;
    
    // Extra posts if daily completed and credits available
    if (hasPostedToday() && streaks.credits > 0) return true;
    
    return false;
  }, [streaks.normalPostsToday, streaks.credits, hasPostedToday]);

  // Get available posts today
  const getAvailablePosts = useCallback(() => {
    let available = 0;
    
    // Base post
    if (streaks.normalPostsToday < 1) available++;
    
    // Credits from daily
    if (hasPostedToday()) {
      available += streaks.credits;
    }
    
    return available;
  }, [streaks.normalPostsToday, streaks.credits, hasPostedToday]);

  // Increment daily streak on successful daily post
  const incrementDailyOnPost = useCallback(() => {
    setStreaks(prev => {
      const now = new Date();
      const today = now.toDateString();
      const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000).toDateString();
      
      let newDailyStreak = prev.dailyStreak;
      
      if (prev.lastDailyAt) {
        const lastDailyDate = new Date(prev.lastDailyAt).toDateString();
        
        if (lastDailyDate === yesterday) {
          // Consecutive day
          newDailyStreak++;
        } else if (lastDailyDate !== today) {
          // Gap in streak
          newDailyStreak = 1;
        }
      } else {
        // First daily post
        newDailyStreak = 1;
      }
      
      return {
        ...prev,
        dailyStreak: newDailyStreak,
        lastDailyAt: now.toISOString(),
        credits: 2, // Daily completion gives 2 credits
        normalPostsToday: 0 // Reset normal posts when daily is completed
      };
    });
  }, []);

  // Increment normal post count
  const incrementNormalPost = useCallback(() => {
    setStreaks(prev => {
      const newNormalPosts = prev.normalPostsToday + 1;
      const newCredits = Math.max(0, prev.credits - 1);
      
      return {
        ...prev,
        normalPostsToday: newNormalPosts,
        credits: newCredits
      };
    });
  }, []);

  // Increment poop streak when auto-confession is kept
  const incrementPoopStreak = useCallback(() => {
    setStreaks(prev => {
      const now = new Date();
      const today = now.toDateString();
      const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000).toDateString();
      
      let newPoopStreak = prev.poopStreak;
      
      if (prev.lastPoopAt) {
        const lastPoopDate = new Date(prev.lastPoopAt).toDateString();
        
        if (lastPoopDate === yesterday) {
          // Consecutive night
          newPoopStreak++;
        } else if (lastPoopDate !== today) {
          // Gap in streak, reset to 1
          newPoopStreak = 1;
        }
      } else {
        // First poop streak
        newPoopStreak = 1;
      }
      
      return {
        ...prev,
        poopStreak: newPoopStreak,
        lastPoopAt: now.toISOString()
      };
    });
  }, []);

  // Reset streaks at midnight
  const resetAtMidnight = useCallback(() => {
    setStreaks(prev => {
      const now = new Date();
      const today = now.toDateString();
      
      // Check if we've crossed midnight since last reset
      if (prev.lastDailyAt) {
        const lastDailyDate = new Date(prev.lastDailyAt).toDateString();
        if (lastDailyDate === today) {
          // Already reset today
          return prev;
        }
      }
      
      // Reset daily counters
      return {
        ...prev,
        credits: 0,
        normalPostsToday: 0
      };
    });
  }, []);

  // Reset poop streak if missed night
  const resetPoopStreakIfMissed = useCallback(() => {
    setStreaks(prev => {
      if (!prev.lastPoopAt) return prev;
      
      const lastPoop = new Date(prev.lastPoopAt);
      const now = new Date();
      const daysDiff = Math.floor((now.getTime() - lastPoop.getTime()) / (1000 * 60 * 60 * 24));
      
      // If more than 1 day has passed, reset streak
      if (daysDiff > 1) {
        return {
          ...prev,
          poopStreak: 0
        };
      }
      
      return prev;
    });
  }, []);

  // Toggle poop badge visibility
  const togglePoopBadge = useCallback(() => {
    setStreaks(prev => ({
      ...prev,
      showPoopBadge: !prev.showPoopBadge
    }));
  }, []);

  // Update settings
  const updateSettings = useCallback((settings: Partial<Pick<UserStreaks, 'dailyOptIn' | 'demonOptIn'>>) => {
    setStreaks(prev => ({
      ...prev,
      ...settings
    }));
  }, []);

  // Check if it's a new day and reset if needed
  useEffect(() => {
    const checkMidnight = () => {
      resetAtMidnight();
      resetPoopStreakIfMissed();
    };

    // Check immediately
    checkMidnight();

    // Set up interval to check every minute
    const interval = setInterval(checkMidnight, 60000);

    return () => clearInterval(interval);
  }, [resetAtMidnight, resetPoopStreakIfMissed]);

  return {
    streaks,
    hasPostedToday,
    canPostNormal,
    getAvailablePosts,
    incrementDailyOnPost,
    incrementNormalPost,
    incrementPoopStreak,
    togglePoopBadge,
    updateSettings
  };
}
