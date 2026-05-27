'use client';

import React, { useState, useEffect } from 'react';
import { AppHeader } from '@/components/AppHeader';
import { ConfessionCard } from '@/components/ConfessionCard';
import { CategoryChips, CategoryChipsScrollable } from '@/components/CategoryChips';
import { ComposeSheet } from '@/components/ComposeSheet';
import { Button } from '@/components/primitives/Button';
import { Card, CardContent } from '@/components/primitives/Card';
import { Confession, Category, PostMode, VoteDirection } from '@/lib/types';
import { getFeed, submitConfession, vote, report } from '@/lib/repo';
import { isDemonActive, getDemonStatus } from '@/lib/demon';
import { getUserTimezone } from '@/lib/date';
import { cn } from '@/lib/utils';

interface FeedProps {
  feedType?: 'all' | 'daily' | 'demon';
  className?: string;
}

export function Feed({ feedType = 'all', className }: FeedProps) {
  const [confessions, setConfessions] = useState<Confession[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [composeMode, setComposeMode] = useState<PostMode>('normal');
  const [timezone] = useState(getUserTimezone());

  // Load confessions
  useEffect(() => {
    const loadConfessions = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const data = await getFeed(selectedCategory === 'All' ? undefined : selectedCategory);
        setConfessions(data);
      } catch (err) {
        console.error('Error loading confessions:', err);
        setError(err instanceof Error ? err.message : 'Failed to load confessions');
      } finally {
        setIsLoading(false);
      }
    };

    loadConfessions();
  }, [selectedCategory]);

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

  const handleComposeClick = () => {
    const demonStatus = getDemonStatus(timezone);
    
    if (demonStatus.isActive) {
      // If demon hours are active, show mode selection
      const mode = confirm('Demon Hours are active! Post unlimited confessions? (Cancel for normal mode)')
        ? 'demon' : 'normal';
      setComposeMode(mode);
    } else {
      setComposeMode('normal');
    }
    
    setIsComposeOpen(true);
  };

  const demonStatus = getDemonStatus(timezone);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900">
        <AppHeader />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto"></div>
            <p className="mt-4 text-gray-400">Loading confessions...</p>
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
    <div className={cn('min-h-screen bg-gray-900', className)}>
      <AppHeader />
      
      <div className="container mx-auto px-4 py-8">
        {/* Demon Hours Banner */}
        {demonStatus.isActive && (
          <Card className="mb-6 bg-red-500/10 border-red-500/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🕯️</span>
                  <div>
                    <h3 className="font-semibold text-red-400">Demon Hours Active</h3>
                    <p className="text-sm text-red-300">Unlimited confessions, 3–4 a.m.</p>
                  </div>
                </div>
                <Button
                  onClick={() => {
                    setComposeMode('demon');
                    setIsComposeOpen(true);
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white"
                >
                  Post Now
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Category Filter */}
        <div className="mb-6">
          <div className="hidden md:block">
            <CategoryChips
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </div>
          <div className="md:hidden">
            <CategoryChipsScrollable
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </div>
        </div>

        {/* Confessions List */}
        {confessions.length === 0 ? (
          <Card className="max-w-md mx-auto">
            <CardContent className="p-8 text-center">
              <div className="text-6xl mb-4">💭</div>
              <h3 className="text-xl font-semibold mb-2">No confessions yet</h3>
              <p className="text-gray-400 mb-4">
                Be the first to share a confession in this category!
              </p>
              <Button onClick={handleComposeClick}>Share First Confession</Button>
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

        {/* Floating Action Button */}
        <Button
          onClick={handleComposeClick}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-pink-500 hover:bg-pink-600 text-white shadow-lg z-40"
        >
          <span className="text-xl">+</span>
        </Button>
      </div>

      {/* Compose Sheet */}
      <ComposeSheet
        isOpen={isComposeOpen}
        onClose={() => setIsComposeOpen(false)}
        mode={composeMode}
        onSubmit={handleSubmitConfession}
      />
    </div>
  );
}
