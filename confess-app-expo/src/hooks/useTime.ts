// Time and Demon Hours Management Hook

import { useState, useEffect, useCallback } from 'react';
import { UseTimeReturn } from '../types';
import { isDemonActive, getTimeUntilDemonHours, getTimeUntilNextHour } from '../lib/demon';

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

  // Check if current time is in demon hours
  const checkDemonHours = useCallback(() => {
    const now = new Date();
    const hour = now.getHours();
    return hour >= 3 && hour < 4;
  }, []);

  // Get time until demon hours start
  const getTimeUntilDemonStart = useCallback(() => {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(3, 0, 0, 0); // 3:00 AM tomorrow
    
    const diff = tomorrow.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    return { hours, minutes };
  }, []);

  // Format time display
  const formatTimeDisplay = useCallback((hours: number, minutes: number) => {
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  }, []);

  // Check if it's currently demon hours
  const isCurrentlyDemonHours = useCallback(() => {
    return checkDemonHours();
  }, [checkDemonHours]);

  // Get demon hours status
  const getDemonHoursStatus = useCallback(() => {
    const now = new Date();
    const hour = now.getHours();
    
    if (hour >= 3 && hour < 4) {
      return 'active';
    } else if (hour < 3) {
      return 'upcoming';
    } else {
      return 'ended';
    }
  }, []);

  // Update time on mount and set interval
  useEffect(() => {
    updateTime(); // Initial update
    
    const interval = setInterval(updateTime, 60000); // Update every minute
    return () => clearInterval(interval);
  }, [updateTime]);

  return {
    isDemonActive: isDemonHoursActive,
    timeUntilNextHour,
    currentHour,
    timezone,
    checkDemonHours,
    getTimeUntilDemonStart,
    formatTimeDisplay,
    isCurrentlyDemonHours,
    getDemonHoursStatus,
  };
}
