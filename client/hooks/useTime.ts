import { useState, useEffect, useCallback } from 'react';

export interface DemonStatus {
  isActive: boolean;
  timeRemaining?: number; // milliseconds until end of demon hour
  timeUntilStart?: number; // milliseconds until next demon hour
}

// Get user's timezone
const getUserTimezone = (): string => {
  if (typeof window !== 'undefined') {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  }
  return 'UTC';
};

// Check if demon hours are currently active (3-4 AM local time)
const isDemonActive = (date: Date, timezone: string): boolean => {
  const localTime = new Date(date.toLocaleString("en-US", { timeZone: timezone }));
  const hour = localTime.getHours();
  return hour >= 3 && hour < 4;
};

// Get time until next demon hour starts
const getTimeUntilNextDemon = (timezone: string): number => {
  const now = new Date();
  const localTime = new Date(now.toLocaleString("en-US", { timeZone: timezone }));
  
  // Set target to next 3 AM
  const next3AM = new Date(localTime);
  next3AM.setHours(3, 0, 0, 0);
  
  // If it's already past 3 AM today, set to tomorrow
  if (localTime.getHours() >= 3) {
    next3AM.setDate(next3AM.getDate() + 1);
  }
  
  return next3AM.getTime() - now.getTime();
};

// Get time remaining in current demon hour
const getTimeRemainingInDemon = (timezone: string): number => {
  const now = new Date();
  const localTime = new Date(now.toLocaleString("en-US", { timeZone: timezone }));
  
  // Set end time to 4 AM today
  const endTime = new Date(localTime);
  endTime.setHours(4, 0, 0, 0);
  
  return endTime.getTime() - now.getTime();
};

// Format time in mm:ss format
const formatTime = (milliseconds: number): string => {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

export function useTime() {
  const [timezone] = useState(getUserTimezone());
  const [currentTime, setCurrentTime] = useState(new Date());
  const [demonStatus, setDemonStatus] = useState<DemonStatus>({ isActive: false });

  // Update current time every second
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now);
      
      // Update demon status
      const isActive = isDemonActive(now, timezone);
      
      if (isActive) {
        const timeRemaining = getTimeRemainingInDemon(timezone);
        setDemonStatus({
          isActive: true,
          timeRemaining: Math.max(0, timeRemaining)
        });
      } else {
        const timeUntilStart = getTimeUntilNextDemon(timezone);
        setDemonStatus({
          isActive: false,
          timeUntilStart: Math.max(0, timeUntilStart)
        });
      }
    };

    // Update immediately
    updateTime();

    // Update every second
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [timezone]);

  // Get demon status with current time
  const getDemonStatus = useCallback((): DemonStatus => {
    const now = new Date();
    const isActive = isDemonActive(now, timezone);
    
    if (isActive) {
      const timeRemaining = getTimeRemainingInDemon(timezone);
      return {
        isActive: true,
        timeRemaining: Math.max(0, timeRemaining)
      };
    } else {
      const timeUntilStart = getTimeUntilNextDemon(timezone);
      return {
        isActive: false,
        timeUntilStart: Math.max(0, timeUntilStart)
      };
    }
  }, [timezone]);

  // Check if demon is active at a specific time
  const isDemonActiveAt = useCallback((date: Date): boolean => {
    return isDemonActive(date, timezone);
  }, [timezone]);

  // Get formatted countdown to demon hour start
  const getDemonCountdown = useCallback((): string => {
    if (demonStatus.isActive) {
      return formatTime(demonStatus.timeRemaining || 0);
    } else {
      const hours = Math.floor((demonStatus.timeUntilStart || 0) / (1000 * 60 * 60));
      const minutes = Math.floor(((demonStatus.timeUntilStart || 0) % (1000 * 60 * 60)) / (1000 * 60));
      
      if (hours > 0) {
        return `${hours}h ${minutes}m`;
      } else {
        return formatTime(demonStatus.timeUntilStart || 0);
      }
    }
  }, [demonStatus]);

  // Get next demon hour start time
  const getNextDemonStart = useCallback((): Date => {
    const now = new Date();
    const localTime = new Date(now.toLocaleString("en-US", { timeZone: timezone }));
    
    const next3AM = new Date(localTime);
    next3AM.setHours(3, 0, 0, 0);
    
    // If it's already past 3 AM today, set to tomorrow
    if (localTime.getHours() >= 3) {
      next3AM.setDate(next3AM.getDate() + 1);
    }
    
    return next3AM;
  }, [timezone]);

  // Get current local date string (YYYY-MM-DD)
  const getLocalDateString = useCallback((): string => {
    const now = new Date();
    const localTime = new Date(now.toLocaleString("en-US", { timeZone: timezone }));
    return localTime.toISOString().split('T')[0];
  }, [timezone]);

  // Get relative time string (e.g., "2h ago", "just now")
  const getRelativeTime = useCallback((date: Date): string => {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    
    return date.toLocaleDateString();
  }, []);

  return {
    timezone,
    currentTime,
    demonStatus,
    getDemonStatus,
    isDemonActiveAt,
    getDemonCountdown,
    getNextDemonStart,
    getLocalDateString,
    getRelativeTime
  };
}
