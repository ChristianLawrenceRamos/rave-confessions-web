'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { AppHeader } from '@/components/AppHeader';
import { ConfessionCard } from '@/components/ConfessionCard';
import { Button } from '@/components/primitives/Button';
import { Card, CardContent } from '@/components/primitives/Card';
import { Confession, VoteDirection } from '@/lib/types';
import { getArchiveByMonth } from '@/lib/repo';

interface ArchiveData {
  [date: string]: Confession[];
}

export function Archive() {
  const [archiveData, setArchiveData] = useState<ArchiveData>({});
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  // Load archive data
  const loadArchive = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const data = await getArchiveByMonth(currentYear, currentMonth + 1);
      setArchiveData(data);
    } catch (err) {
      console.error('Error loading archive:', err);
      setError(err instanceof Error ? err.message : 'Failed to load archive');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadArchive();
  }, [currentYear, currentMonth]);

  const handleVote = async (confessionId: string, voteDirection: VoteDirection) => {
    // Archive votes are read-only for now
    console.log('Archive votes are read-only');
  };

  const handleReport = async (confessionId: string) => {
    // Archive reports are read-only for now
    console.log('Archive reports are read-only');
  };

  // Calendar helpers
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };

  const formatDateKey = (day: number) => {
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    return `${year}-${month}-${dayStr}`;
  };

  const getConfessionsForDay = (day: number) => {
    const dateKey = formatDateKey(day);
    return archiveData[dateKey] || [];
  };

  const isToday = (day: number) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    );
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
    setSelectedDate(null);
  };

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900">
        <AppHeader />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto"></div>
            <p className="mt-4 text-gray-400">Loading archive...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900">
        <AppHeader />
        <div className="container mx-auto px-4 py-8">
          <Card className="max-w-md mx-auto">
            <CardContent className="p-6 text-center">
              <h2 className="text-xl font-semibold mb-4 text-red-400">Error</h2>
              <p className="text-gray-300 mb-4">{error}</p>
              <Button onClick={loadArchive}>Try Again</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <AppHeader />
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/">
            <Button variant="outline" size="sm" className="flex items-center space-x-2">
              <span>←</span>
              <span>Back to Feed</span>
            </Button>
          </Link>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Archive
          </h1>
          <p className="text-gray-400 text-lg">
            Browse confessions by date
          </p>
        </div>

        {/* Calendar */}
        <Card className="max-w-4xl mx-auto mb-8">
          <CardContent className="p-6">
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-6">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigateMonth('prev')}
              >
                ← Previous
              </Button>
              
              <h2 className="text-2xl font-semibold">
                {monthNames[currentMonth]} {currentYear}
              </h2>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigateMonth('next')}
              >
                Next →
              </Button>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {/* Day headers */}
              {dayNames.map((day) => (
                <div key={day} className="p-2 text-center text-sm font-medium text-gray-400">
                  {day}
                </div>
              ))}
              
              {/* Calendar days */}
              {getDaysInMonth(currentDate).map((day, index) => {
                if (day === null) {
                  return <div key={index} className="p-2" />;
                }
                
                const confessions = getConfessionsForDay(day);
                const hasConfessions = confessions.length > 0;
                const isSelected = selectedDate === formatDateKey(day);
                
                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDate(formatDateKey(day))}
                    className={`
                      p-2 text-center text-sm rounded-lg transition-all duration-200 min-h-[44px] flex flex-col items-center justify-center
                      ${isToday(day) 
                        ? 'bg-pink-500 text-white font-semibold' 
                        : isSelected
                          ? 'bg-pink-500/20 text-pink-400 border border-pink-500/30'
                          : hasConfessions
                            ? 'bg-gray-700/50 text-gray-200 hover:bg-gray-700'
                            : 'text-gray-400 hover:bg-gray-800/50'
                      }
                    `}
                  >
                    <span>{day}</span>
                    {hasConfessions && (
                      <div className="flex items-center space-x-1 mt-1">
                        <span className="text-xs">📝</span>
                        <span className="text-xs">{confessions.length}</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Selected Day Confessions */}
        {selectedDate && archiveData[selectedDate] && (
          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">
                  Confessions from {new Date(selectedDate).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedDate(null)}
                >
                  Close
                </Button>
              </div>
              
              <div className="space-y-4">
                {archiveData[selectedDate].map((confession) => (
                  <ConfessionCard
                    key={confession.id}
                    confession={confession}
                    onVote={handleVote}
                    onReport={handleReport}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Empty state when no date selected */}
        {!selectedDate && (
          <div className="text-center text-gray-400">
            <p>Select a date to view confessions from that day</p>
          </div>
        )}
      </div>
    </div>
  );
}
