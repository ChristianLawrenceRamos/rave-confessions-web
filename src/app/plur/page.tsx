'use client';

import React, { useEffect, useState } from 'react';
import { Layout } from '@/components/Layout';
import { ConfessionCard } from '@/components/ConfessionCard';
import { Card, CardContent } from '@/components/primitives/Card';

// Mock PLUR confessions - in real app, fetch from API
const mockPlurConfessions = [
  {
    id: '2',
    text: 'First rave ever and I was so nervous! But this amazing person next to me shared their water and kandi with me. The PLUR vibes are real! 💚',
    votesPlur: 89,
    votesNotSo: 3,
    totalVotes: 92,
    status: 'PLUR' as const,
    featuredViral: true,
    featuredContent: false,
    createdAt: '2024-01-15T09:15:00Z',
  },
  {
    id: '3',
    text: 'I accidentally wore the wrong shoes and my feet were killing me. This stranger literally carried me to the medical tent. Faith in humanity restored! 🙏',
    votesPlur: 67,
    votesNotSo: 8,
    totalVotes: 75,
    status: 'PLUR' as const,
    featuredViral: false,
    featuredContent: true,
    createdAt: '2024-01-15T08:45:00Z',
  },
  {
    id: '5',
    text: 'Met my best friend at a rave 5 years ago. We\'ve been to every festival together since then. PLUR brought us together and I couldn\'t be more grateful! 💚✨',
    votesPlur: 156,
    votesNotSo: 2,
    totalVotes: 158,
    status: 'PLUR' as const,
    featuredViral: true,
    featuredContent: false,
    createdAt: '2024-01-14T20:30:00Z',
  },
  {
    id: '6',
    text: 'Saw someone having a bad trip and stayed with them for 3 hours until they felt better. Everyone deserves to feel safe at raves. That\'s what PLUR is all about 💚',
    votesPlur: 234,
    votesNotSo: 1,
    totalVotes: 235,
    status: 'PLUR' as const,
    featuredViral: true,
    featuredContent: true,
    createdAt: '2024-01-14T18:15:00Z',
  },
];

export default function PlurPage() {
  const [confessions, setConfessions] = useState(mockPlurConfessions);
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
          <div className="text-6xl mb-4">💚</div>
          <h1 className="text-4xl font-bold gradient-text">
            PLUR Archive
          </h1>
          <p className="text-textSecondary text-lg">
            The most wholesome, heartwarming, and genuinely PLUR confessions from the rave community.
          </p>
        </div>

        {/* PLUR Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card variant="elevated" className="border-plurPink/20">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-plurPink mb-2">
                {confessions.length}
              </div>
              <div className="text-textSecondary">PLUR Confessions</div>
            </CardContent>
          </Card>
          <Card variant="elevated" className="border-plurPurple/20">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-plurPurple mb-2">
                {confessions.reduce((sum, c) => sum + c.votesPlur, 0)}
              </div>
              <div className="text-textSecondary">Total PLUR Votes</div>
            </CardContent>
          </Card>
        </div>

        {/* PLUR Confessions Feed */}
        <div className="space-y-6">
          {confessions.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <div className="text-4xl mb-4">💚</div>
                <h3 className="text-xl font-semibold mb-2">No PLUR confessions yet</h3>
                <p className="text-textSecondary">
                  Keep spreading the PLUR vibes! Your positive confessions will appear here.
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
              {isLoading ? 'Loading...' : 'Load More PLUR Stories'}
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}
