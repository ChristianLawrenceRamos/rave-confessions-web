import { useState, useEffect, useCallback } from 'react';

export function isDemonActive(date: Date = new Date()): boolean {
  const hour = date.getHours();
  return hour >= 3 && hour < 4;
}

export function getTimeUntilDemonHours(): { hours: number; minutes: number } {
  const now = new Date();
  const next3AM = new Date(now);
  next3AM.setHours(3, 0, 0, 0);
  
  // If it's already past 3 AM today, set to tomorrow
  if (now.getHours() >= 3) {
    next3AM.setDate(next3AM.getDate() + 1);
  }
  
  const diff = next3AM.getTime() - now.getTime();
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

export interface UseTimeReturn {
  isDemonActive: boolean;
  timeUntilNextHour: { hours: number; minutes: number };
  currentHour: number;
  timezone: string;
  checkDemonHours: () => boolean;
  getTimeUntilDemonStart: () => { hours: number; minutes: number };
  formatTimeDisplay: (time: { hours: number; minutes: number }) => string;
  isCurrentlyDemonHours: boolean;
  getDemonHoursStatus: () => {
    isActive: boolean;
    timeRemaining?: number;
    timeUntilStart?: number;
  };
}

export function useTime(): UseTimeReturn {
  const [isDemonHoursActive, setIsDemonHoursActive] = useState(false);
  const [timeUntilNextHour, setTimeUntilNextHour] = useState({ hours: 0, minutes: 0 });
  const [currentHour, setCurrentHour] = useState(new Date().getHours());
  const [timezone, setTimezone] = useState('');

  // Update time every minute
  const updateTime = useCallback(() => {
    const now = new Date();
    const hour = now.getHours();
    
    setCurrentHour(hour);
    setIsDemonHoursActive(isDemonActive(now));
    
    if (isDemonActive(now)) {
      // During demon hours, show time until 4 AM
      const endOfDemon = new Date(now);
      endOfDemon.setHours(4, 0, 0, 0);
      
      const diff = endOfDemon.getTime() - now.getTime();
      const minutes = Math.floor(diff / (1000 * 60));
      
      setTimeUntilNextHour({
        hours: 0,
        minutes: minutes
      });
    } else {
      // Outside demon hours, show time until next demon hours
      setTimeUntilNextHour(getTimeUntilDemonHours());
    }
    
    // Set timezone
    setTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone);
  }, []);

  useEffect(() => {
    updateTime();
    const interval = setInterval(updateTime, 60000); // Update every minute
    return () => clearInterval(interval);
  }, [updateTime]);

  const checkDemonHours = useCallback(() => {
    return isDemonActive();
  }, []);

  const getTimeUntilDemonStart = useCallback(() => {
    return getTimeUntilDemonHours();
  }, []);

  const formatTimeDisplay = useCallback((time: { hours: number; minutes: number }) => {
    if (time.hours > 0) {
      return `${time.hours}h ${time.minutes}m`;
    }
    return `${time.minutes}m`;
  }, []);

  const getDemonHoursStatus = useCallback(() => {
    const now = new Date();
    const isActive = isDemonActive(now);
    
    if (isActive) {
      const endOfDemon = new Date(now);
      endOfDemon.setHours(4, 0, 0, 0);
      const timeRemaining = endOfDemon.getTime() - now.getTime();
      
      return {
        isActive: true,
        timeRemaining: Math.max(0, timeRemaining),
      };
    } else {
      const timeUntilStart = getTimeUntilDemonHours();
      return {
        isActive: false,
        timeUntilStart: (timeUntilStart.hours * 60 + timeUntilStart.minutes) * 60 * 1000,
      };
    }
  }, []);

  return {
    isDemonActive: isDemonHoursActive,
    timeUntilNextHour,
    currentHour,
    timezone,
    checkDemonHours,
    getTimeUntilDemonStart,
    formatTimeDisplay,
    isCurrentlyDemonHours: isDemonHoursActive,
    getDemonHoursStatus,
  };
}
