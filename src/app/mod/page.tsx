'use client';

import React, { useState } from 'react';
import { Layout } from '@/components/Layout';
import { ConfessionCard } from '@/components/ConfessionCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/primitives/Card';
import { Button } from '@/components/primitives/Button';
import { Badge } from '@/components/primitives/Badge';

// Mock data for moderator dashboard
const mockPendingConfessions = [
  {
    id: 'pending-1',
    text: 'Had an amazing time at the festival! Made so many new friends and the music was incredible.',
    votesPlur: 12,
    votesNotSo: 3,
    totalVotes: 15,
    status: 'SWING' as const,
    featuredViral: false,
    featuredContent: false,
    createdAt: '2024-01-15T11:30:00Z',
  },
  {
    id: 'pending-2',
    text: 'Got separated from my group and ended up dancing with strangers all night. Best night ever!',
    votesPlur: 8,
    votesNotSo: 1,
    totalVotes: 9,
    status: 'SWING' as const,
    featuredViral: false,
    featuredContent: false,
    createdAt: '2024-01-15T10:45:00Z',
  },
];

const mockModerationHistory = [
  {
    id: 'mod-1',
    confessionId: '1',
    action: 'APPROVED',
    timestamp: '2024-01-15T10:30:00Z',
    moderator: 'moderator1',
  },
  {
    id: 'mod-2',
    confessionId: '2',
    action: 'FEATURED_VIRAL',
    timestamp: '2024-01-15T09:15:00Z',
    moderator: 'moderator2',
  },
  {
    id: 'mod-3',
    confessionId: '3',
    action: 'APPROVED',
    timestamp: '2024-01-15T08:45:00Z',
    moderator: 'moderator1',
  },
];

export default function ModDashboardPage() {
  const [activeTab, setActiveTab] = useState<'pending' | 'history' | 'featured'>('pending');
  const [pendingConfessions, setPendingConfessions] = useState(mockPendingConfessions);
  const [isLoading, setIsLoading] = useState(false);

  const handleModAction = async (confessionId: string, action: 'approve' | 'decline' | 'flag' | 'feature') => {
    setIsLoading(true);
    
    try {
      // In real app, make API call here
      // await fetch(`/api/mod/${confessionId}/${action}`, { method: 'POST' });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      if (action === 'approve') {
        setPendingConfessions(prev => prev.filter(c => c.id !== confessionId));
      } else if (action === 'decline') {
        setPendingConfessions(prev => prev.filter(c => c.id !== confessionId));
      }
    } catch (error) {
      console.error('Mod action failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getActionBadge = (action: string) => {
    switch (action) {
      case 'APPROVED':
        return <Badge variant="default">Approved</Badge>;
      case 'DECLINED':
        return <Badge variant="destructive">Declined</Badge>;
      case 'FEATURED_VIRAL':
        return <Badge variant="featured">🔥 Featured</Badge>;
      case 'FEATURED_CONTENT':
        return <Badge variant="featured">🎥 Featured</Badge>;
      case 'FLAGGED':
        return <Badge variant="notSo">🚩 Flagged</Badge>;
      default:
        return <Badge variant="secondary">{action}</Badge>;
    }
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="text-4xl mb-4">🛡️</div>
          <h1 className="text-3xl font-bold gradient-text">
            Moderator Dashboard
          </h1>
          <p className="text-textSecondary">
            Review and moderate community confessions
          </p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-surfaceElevated p-1 rounded-lg">
          {[
            { key: 'pending', label: 'Pending', count: pendingConfessions.length },
            { key: 'history', label: 'History', count: mockModerationHistory.length },
            { key: 'featured', label: 'Featured', count: 0 },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as 'pending' | 'history' | 'featured')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? 'bg-plurPink text-white'
                  : 'text-textSecondary hover:text-textPrimary hover:bg-surfaceHover'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'pending' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Pending Review</h2>
              <Badge variant="warning">{pendingConfessions.length} pending</Badge>
            </div>

            {pendingConfessions.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <div className="text-4xl mb-4">✅</div>
                  <h3 className="text-xl font-semibold mb-2">All caught up!</h3>
                  <p className="text-textSecondary">
                    No confessions are currently pending review.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {pendingConfessions.map((confession) => (
                  <div key={confession.id} className="space-y-4">
                    <ConfessionCard
                      confession={{
                        id: confession.id,
                        text: confession.text,
                        createdAt: confession.createdAt,
                        category: 'All',
                        votes: { up: confession.votesPlur, down: confession.votesNotSo },
                        reports: 0
                      }}
                      showModActions={true}
                    />
                    <div className="flex space-x-2">
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => handleModAction(confession.id, 'approve')}
                        disabled={isLoading}
                      >
                        ✅ Approve
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleModAction(confession.id, 'decline')}
                        disabled={isLoading}
                      >
                        ❌ Decline
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleModAction(confession.id, 'flag')}
                        disabled={isLoading}
                      >
                        🚩 Flag
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Moderation History</h2>
            
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b border-border">
                      <tr>
                        <th className="text-left p-4 text-sm font-medium text-textSecondary">Confession ID</th>
                        <th className="text-left p-4 text-sm font-medium text-textSecondary">Action</th>
                        <th className="text-left p-4 text-sm font-medium text-textSecondary">Moderator</th>
                        <th className="text-left p-4 text-sm font-medium text-textSecondary">Timestamp</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockModerationHistory.map((item) => (
                        <tr key={item.id} className="border-b border-border">
                          <td className="p-4 text-sm text-textPrimary">{item.confessionId}</td>
                          <td className="p-4">{getActionBadge(item.action)}</td>
                          <td className="p-4 text-sm text-textSecondary">{item.moderator}</td>
                          <td className="p-4 text-sm text-textSecondary">
                            {new Date(item.timestamp).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'featured' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Featured Confessions</h2>
            
            <Card>
              <CardContent className="p-8 text-center">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-semibold mb-2">Featured Content</h3>
                <p className="text-textSecondary">
                  Confessions that have been featured as viral or content will appear here.
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </Layout>
  );
}
