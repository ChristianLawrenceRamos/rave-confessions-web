import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY_DAILY = 'confess_daily_streak';
const STORAGE_KEY_POOP = 'confess_poop_streak';
const STORAGE_KEY_LAST_DAILY = 'confess_last_daily_date';
const STORAGE_KEY_LAST_POOP = 'confess_last_poop_date';

export interface StreakData {
  daily: number;
  poop: number;
  lastDailyDate: string | null;
  lastPoopDate: string | null;
}

export function useStreaks() {
  const [streaks, setStreaks] = useState<StreakData>({
    daily: 0,
    poop: 0,
    lastDailyDate: null,
    lastPoopDate: null,
  });

  // Load streaks from localStorage
  useEffect(() => {
    try {
      const daily = parseInt(localStorage.getItem(STORAGE_KEY_DAILY) || '0', 10);
      const poop = parseInt(localStorage.getItem(STORAGE_KEY_POOP) || '0', 10);
      const lastDailyDate = localStorage.getItem(STORAGE_KEY_LAST_DAILY);
      const lastPoopDate = localStorage.getItem(STORAGE_KEY_LAST_POOP);

      setStreaks({
        daily,
        poop,
        lastDailyDate,
        lastPoopDate,
      });
    } catch (error) {
      console.error('Error loading streaks:', error);
    }
  }, []);

  // Check and update daily streak
  const checkDailyStreak = useCallback(() => {
    const today = new Date().toDateString();
    const lastDailyDate = streaks.lastDailyDate;

    if (lastDailyDate === today) {
      // Already completed today
      return;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toDateString();

    if (lastDailyDate === yesterdayStr) {
      // Continuing streak
      const newStreak = streaks.daily + 1;
      setStreaks(prev => ({
        ...prev,
        daily: newStreak,
        lastDailyDate: today,
      }));
      localStorage.setItem(STORAGE_KEY_DAILY, newStreak.toString());
      localStorage.setItem(STORAGE_KEY_LAST_DAILY, today);
    } else if (!lastDailyDate) {
      // First time
      setStreaks(prev => ({
        ...prev,
        daily: 1,
        lastDailyDate: today,
      }));
      localStorage.setItem(STORAGE_KEY_DAILY, '1');
      localStorage.setItem(STORAGE_KEY_LAST_DAILY, today);
    } else {
      // Streak broken, reset
      setStreaks(prev => ({
        ...prev,
        daily: 1,
        lastDailyDate: today,
      }));
      localStorage.setItem(STORAGE_KEY_DAILY, '1');
      localStorage.setItem(STORAGE_KEY_LAST_DAILY, today);
    }
  }, [streaks]);

  // Increment poop streak
  const incrementPoopStreak = useCallback(() => {
    const newPoop = streaks.poop + 1;
    const today = new Date().toDateString();

    setStreaks(prev => ({
      ...prev,
      poop: newPoop,
      lastPoopDate: today,
    }));
    localStorage.setItem(STORAGE_KEY_POOP, newPoop.toString());
    localStorage.setItem(STORAGE_KEY_LAST_POOP, today);
  }, [streaks.poop]);

  // Reset poop streak
  const resetPoopStreak = useCallback(() => {
    setStreaks(prev => ({
      ...prev,
      poop: 0,
      lastPoopDate: null,
    }));
    localStorage.setItem(STORAGE_KEY_POOP, '0');
    localStorage.removeItem(STORAGE_KEY_LAST_POOP);
  }, []);

  return {
    streaks,
    checkDailyStreak,
    incrementPoopStreak,
    resetPoopStreak,
  };
}
