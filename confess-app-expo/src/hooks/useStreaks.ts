// Streak Management Hook for Daily and Poop Streaks

import { useState, useEffect, useCallback } from 'react';
import { UseStreaksReturn } from '../types';
import { isSameLocalDay, startOfLocalDay } from '../lib/date';

export function useStreaks(): UseStreaksReturn {
  const [dailyStreak, setDailyStreak] = useState(0);
  const [poopStreak, setPoopStreak] = useState(0);
  const [lastDailyAt, setLastDailyAt] = useState<string | null>(null);
  const [lastPoopAt, setLastPoopAt] = useState<string | null>(null);
  const [credits, setCredits] = useState(1); // Base credit per day
  const [normalPostsToday, setNormalPostsToday] = useState(0);

  // Load streak data from storage
  const loadStreaks = useCallback(() => {
    try {
      const stored = localStorage.getItem('streaks');
      if (stored) {
        const data = JSON.parse(stored);
        setDailyStreak(data.dailyStreak || 0);
        setPoopStreak(data.poopStreak || 0);
        setLastDailyAt(data.lastDailyAt || null);
        setLastPoopAt(data.lastPoopAt || null);
        setCredits(data.credits || 1);
        setNormalPostsToday(data.normalPostsToday || 0);
      }
    } catch (err) {
      console.error('Error loading streaks:', err);
    }
  }, []);

  // Save streak data to storage
  const saveStreaks = useCallback(() => {
    try {
      const data = {
        dailyStreak,
        poopStreak,
        lastDailyAt,
        lastPoopAt,
        credits,
        normalPostsToday,
        lastUpdated: new Date().toISOString(),
      };
      localStorage.setItem('streaks', JSON.stringify(data));
    } catch (err) {
      console.error('Error saving streaks:', err);
    }
  }, [dailyStreak, poopStreak, lastDailyAt, lastPoopAt, credits, normalPostsToday]);

  // Check if user has posted today
  const hasPostedToday = useCallback(() => {
    if (!lastDailyAt) return false;
    
    const today = new Date();
    const lastDaily = new Date(lastDailyAt);
    
    return isSameLocalDay(today, lastDaily);
  }, [lastDailyAt]);

  // Increment daily streak when posting daily confession
  const incrementDailyOnPost = useCallback(() => {
    const today = new Date();
    const todayISO = today.toISOString().split('T')[0];
    
    setLastDailyAt(todayISO);
    
    // Check if this continues the streak
    if (lastDailyAt) {
      const lastDaily = new Date(lastDailyAt);
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      
      if (isSameLocalDay(lastDaily, yesterday)) {
        // Continuing streak
        setDailyStreak(prev => prev + 1);
      } else if (!isSameLocalDay(lastDaily, today)) {
        // Streak broken, reset to 1
        setDailyStreak(1);
      }
    } else {
      // First daily post
      setDailyStreak(1);
    }
    
    // Daily posts give +2 credits (total 3 per day)
    setCredits(3);
  }, [lastDailyAt]);

  // Update poop streak when keeping auto-confession
  const updatePoopStreakOnKeep = useCallback(() => {
    const today = new Date();
    const todayISO = today.toISOString().split('T')[0];
    
    if (lastPoopAt) {
      const lastPoop = new Date(lastPoopAt);
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      
      if (isSameLocalDay(lastPoop, yesterday)) {
        // Continuing streak
        setPoopStreak(prev => prev + 1);
      } else if (!isSameLocalDay(lastPoop, today)) {
        // Gap in days, reset to 1
        setPoopStreak(1);
      }
      // If last poop was today, keep current streak
    } else {
      // First poop streak
      setPoopStreak(1);
    }
    
    setLastPoopAt(todayISO);
  }, [lastPoopAt]);

  // Reset streaks at midnight
  const resetAtMidnight = useCallback(() => {
    const now = new Date();
    const midnight = startOfLocalDay(now);
    const lastReset = localStorage.getItem('lastReset');
    
    if (!lastReset || new Date(lastReset) < midnight) {
      // Reset daily counters
      setCredits(1); // Base credit for new day
      setNormalPostsToday(0);
      
      // Save reset time
      localStorage.setItem('lastReset', now.toISOString());
    }
  }, []);

  // Use a normal post credit
  const useCredit = useCallback(() => {
    if (credits > 0) {
      setCredits(prev => prev - 1);
    } else {
      setNormalPostsToday(prev => prev + 1);
    }
  }, [credits]);

  // Check if user can post normally (has credits or hasn't used base post)
  const canPostNormal = useCallback(() => {
    return credits > 0 || normalPostsToday < 1;
  }, [credits, normalPostsToday]);

  // Load streaks on mount
  useEffect(() => {
    loadStreaks();
  }, [loadStreaks]);

  // Save streaks when they change
  useEffect(() => {
    saveStreaks();
  }, [saveStreaks]);

  // Check for midnight reset every minute
  useEffect(() => {
    const interval = setInterval(resetAtMidnight, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [resetAtMidnight]);

  return {
    dailyStreak,
    poopStreak,
    hasPostedToday: hasPostedToday(),
    credits,
    incrementDailyOnPost,
    updatePoopStreakOnKeep,
    resetAtMidnight,
    useCredit,
    canPostNormal: canPostNormal(),
    normalPostsToday,
  };
}
