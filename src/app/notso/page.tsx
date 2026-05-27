'use client';

import React, { useEffect, useState } from 'react';
import { Layout } from '@/components/Layout';
import { ConfessionCard } from '@/components/ConfessionCard';
import { Card, CardContent } from '@/components/primitives/Card';

// Mock Not-So-PLUR confessions - in real app, fetch from API
const mockNotSoConfessions = [
  {
    id: '4',
    text: 'Got way too drunk and made a fool of myself in front of everyone. Woke up the next day with the worst hangover and so much regret.',
    votesPlur: 5,
    votesNotSo: 78,
    totalVotes: 83,
    status: 'NOT_SO_PLUR' as const,
    featuredViral: false,
    featuredContent: false,
    createdAt: '2024-01-15T07:20:00Z',
  },
  {
    id: '7',
    text: 'Stole someone\'s water bottle because I was too lazy to go get my own. I know it was wrong but I was desperate and dehydrated.',
    votesPlur: 2,
    votesNotSo: 89,
    totalVotes: 91,
    status: 'NOT_SO_PLUR' as const,
    featuredViral: false,
    featuredContent: false,
    createdAt: '2024-01-14T22:45:00Z',
  },
  {
    id: '8',
    text: 'Left my friend alone at a rave because I wanted to chase after someone I had a crush on. She got lost and had a panic attack. I feel terrible about it.',
    votesPlur: 1,
    votesNotSo: 124,
    totalVotes: 125,
    status: 'NOT_SO_PLUR' as const,
    featuredViral: false,
    featuredContent: false,
    createdAt: '2024-01-14T19:30:00Z',
  },
  {
    id: '9',
    text: 'Took way too much molly and ended up in the medical tent. Ruined the night for my friends who had to take care of me instead of enjoying the music.',
    votesPlur: 8,
    votesNotSo: 67,
    totalVotes: 75,
    status: 'NOT_SO_PLUR' as const,
    featuredViral: false,
    featuredContent: false,
    createdAt: '2024-01-14T16:15:00Z',
  },
];

export default function NotSoPage() {
  const [confessions, setConfessions] = useState(mockNotSoConfessions);
  const [isLoading, setIsLoading] = useState(false);

  const handleVote = async (confessionId: string, vote: 'up' | 'down') => {
    // Optimistic update
    setConfessions(prev => prev.map(confession => {
      if (confession.id === confessionId) {
        const newVotesPlur = vote === 'up' ? confession.votesPlur + 1 : confession.votesPlur;
        const newVotesNotSo = vote === 'down' ? confession.votesNotSo + 1 : confession.votesNotSo;
        const newTotal = newVotesPlur + newVotesNotSo;
        
        return {
          ...confession,
          votesPlur: newVotesPlur,
          votesNotSo: newVotesNotSo,
          totalVotes: newTotal,
        };
      }
      return confession;
    }));
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="text-6xl mb-4">🔴</div>
          <h1 className="text-4xl font-bold text-notSoRed">
            Not-So-PLUR Archive
          </h1>
          <p className="text-textSecondary text-lg">
            Confessions that didn&apos;t quite make the PLUR cut. Sometimes we learn from our mistakes.
          </p>
        </div>

        {/* Warning */}
        <Card variant="outlined" className="border-notSoRed/30 bg-notSoRedTransparent">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2 text-notSoRed">
              <span className="text-lg">⚠️</span>
              <span className="text-sm font-medium">
                These confessions contain content that the community voted as Not-So-PLUR. 
                They may contain themes of regret, mistakes, or negative experiences.
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Not-So Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card variant="elevated" className="border-notSoRed/20">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-notSoRed mb-2">
                {confessions.length}
              </div>
              <div className="text-textSecondary">Not-So Confessions</div>
            </CardContent>
          </Card>
          <Card variant="elevated" className="border-notSoRed/20">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-notSoRed mb-2">
                {confessions.reduce((sum, c) => sum + c.votesNotSo, 0)}
              </div>
              <div className="text-textSecondary">Total Not-So Votes</div>
            </CardContent>
          </Card>
        </div>

        {/* Not-So Confessions Feed */}
        <div className="space-y-6">
          {confessions.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <div className="text-4xl mb-4">🔴</div>
                <h3 className="text-xl font-semibold mb-2">No Not-So confessions yet</h3>
                <p className="text-textSecondary">
                  Keep the PLUR vibes going! No negative confessions have been submitted.
                </p>
              </CardContent>
            </Card>
          ) : (
            confessions.map((confession) => (
              <ConfessionCard
                key={confession.id}
                confession={{
                  id: confession.id,
                  text: confession.text,
                  createdAt: confession.createdAt,
                  category: 'All',
                  votes: { up: confession.votesPlur, down: confession.votesNotSo },
                  reports: 0
                }}
                onVote={handleVote}
              />
            ))
          )}
        </div>

        {/* Load More */}
        {confessions.length > 0 && (
          <div className="text-center">
            <button 
              className="px-6 py-2 bg-surfaceElevated border border-border rounded-lg text-textPrimary hover:bg-surfaceHover transition-colors"
              disabled={isLoading}
            >
              {isLoading ? 'Loading...' : 'Load More Stories'}
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}
