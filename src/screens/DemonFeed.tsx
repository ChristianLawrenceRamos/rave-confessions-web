'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { AppHeader } from '@/components/AppHeader';
import { ConfessionCard } from '@/components/ConfessionCard';
import { ComposeSheet } from '@/components/ComposeSheet';
import { Button } from '@/components/primitives/Button';
import { Card, CardContent } from '@/components/primitives/Card';
import { Confession, VoteDirection, PostMode } from '@/lib/types';
import { getDemonFeed, submitConfession, vote, report } from '@/lib/repo';
import { isDemonActive, getDemonStatus, getTimeRemainingInDemonHour } from '@/lib/demon';
import { getCurrentLocalDate, getUserTimezone, formatTimeRemaining } from '@/lib/date';

export function DemonFeed() {
  const [confessions, setConfessions] = useState<Confession[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState<string>('');
  const [timezone] = useState(getUserTimezone());

  // Load demon confessions
  const loadConfessions = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const todayISO = getCurrentLocalDate(timezone);
      const data = await getDemonFeed(todayISO);
      setConfessions(data);
    } catch (err) {
      console.error('Error loading demon confessions:', err);
      setError(err instanceof Error ? err.message : 'Failed to load confessions');
    } finally {
      setIsLoading(false);
    }
  };

  // Update countdown timer
  useEffect(() => {
    const updateTimer = () => {
      const remaining = getTimeRemainingInDemonHour(timezone);
      if (remaining > 0) {
        setTimeRemaining(formatTimeRemaining(remaining));
      } else {
        setTimeRemaining('00:00');
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [timezone]);

  useEffect(() => {
    loadConfessions();
  }, []);

  const handleVote = async (confessionId: string, voteDirection: VoteDirection) => {
    try {
      const updatedConfession = await vote(confessionId, voteDirection);
      setConfessions(prev => prev.map(conf => 
        conf.id === confessionId ? updatedConfession : conf
      ));
    } catch (error) {
      console.error('Vote failed:', error);
      // TODO: Show toast error
    }
  };

  const handleReport = async (confessionId: string) => {
    try {
      await report(confessionId);
      // TODO: Show success toast
    } catch (error) {
      console.error('Report failed:', error);
      // TODO: Show error toast
    }
  };

  const handleSubmitConfession = async (payload: { text: string; category: string; tags?: { event?: string; place?: string }; mode: PostMode }) => {
    const newConfession = await submitConfession(payload);
    setConfessions(prev => [newConfession, ...prev]);
  };

  const demonStatus = getDemonStatus(timezone);
  const demonActive = isDemonActive(new Date(), timezone);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900">
        <AppHeader />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
            <p className="mt-4 text-gray-400">Loading demon confessions...</p>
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
              <Button onClick={loadConfessions}>Try Again</Button>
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

        {/* Demon Hours Banner */}
        <Card className="mb-6 bg-red-500/10 border-red-500/20">
          <CardContent className="p-6">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <span className="text-4xl">🕯️</span>
                <h1 className="text-3xl font-bold text-red-400">Demon Hours</h1>
              </div>
              
              {demonActive ? (
                <div>
                  <p className="text-lg text-red-300 mb-2">Unlimited confessions, 3–4 a.m.</p>
                  <div className="flex items-center justify-center space-x-2">
                    <span className="text-sm text-gray-400">Time remaining:</span>
                    <span className="text-xl font-mono font-bold text-red-400">{timeRemaining}</span>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-lg text-red-300 mb-2">The hour has ended. See you tonight.</p>
                  <p className="text-sm text-gray-400">Demon Hours return at 3 AM local time</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Confessions List */}
        {confessions.length === 0 ? (
          <Card className="max-w-md mx-auto">
            <CardContent className="p-8 text-center">
              <div className="text-6xl mb-4">🕯️</div>
              <h3 className="text-xl font-semibold mb-2">
                {demonActive ? 'No demon confessions yet' : 'Demon Hours Ended'}
              </h3>
              <p className="text-gray-400 mb-4">
                {demonActive 
                  ? 'Be the first to share what keeps you awake tonight...'
                  : 'The witching hour has passed. Check back at 3 AM for unlimited confessions.'
                }
              </p>
              {demonActive && (
                <Button 
                  onClick={() => setIsComposeOpen(true)}
                  className="bg-red-500 hover:bg-red-600 text-white"
                >
                  Share First Demon Confession
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6 max-w-4xl mx-auto">
            {confessions.map((confession) => (
              <ConfessionCard
                key={confession.id}
                confession={confession}
                onVote={handleVote}
                onReport={handleReport}
              />
            ))}
          </div>
        )}

        {/* Floating Action Button - only show during active hours */}
        {demonActive && (
          <Button
            onClick={() => setIsComposeOpen(true)}
            className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-red-500 hover:bg-red-600 text-white shadow-lg z-40"
          >
            <span className="text-xl">🕯️</span>
          </Button>
        )}
      </div>

      {/* Compose Sheet */}
      <ComposeSheet
        isOpen={isComposeOpen}
        onClose={() => setIsComposeOpen(false)}
        mode="demon"
        onSubmit={handleSubmitConfession}
      />
    </div>
  );
}
