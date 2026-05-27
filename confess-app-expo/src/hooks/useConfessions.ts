// Confessions Data Management Hook

import { useState, useEffect, useCallback } from 'react';
import { Confession, Category, PostConfessionData, UseConfessionsReturn } from '../types';
import { validateConfession } from '../lib/moderation';
import { getAutoConfession, shouldTriggerAutoConfession } from '../lib/autoconfession';
import { isDemonActive } from '../lib/demon';
import { updatePoopStreakOnKeep } from '../lib/poop';

// Mock data for development
const MOCK_CONFESSIONS: Confession[] = [
  {
    id: '1',
    text: 'I confess… I got way too drunk at the rave last weekend and made a fool of myself on the dance floor.',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    category: 'Nightlife',
    scope: 'inside',
    votes: { up: 12, down: 2 },
    hasVoted: null,
    ownerId: 'user1',
    reports: 0,
    audioUrl: undefined,
    audioEffect: 'none',
  },
  {
    id: '2',
    text: 'I confess… I have a huge crush on my roommate but they have no idea.',
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    category: 'Roommates',
    scope: 'outside',
    votes: { up: 8, down: 1 },
    hasVoted: null,
    ownerId: 'user2',
    reports: 0,
    audioUrl: undefined,
    audioEffect: 'none',
  },
  {
    id: '3',
    text: 'I confess… I pooped my pants.',
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    category: 'Random',
    scope: 'inside',
    votes: { up: 15, down: 0 },
    hasVoted: null,
    ownerId: 'user3',
    reports: 0,
    __autoConfession: true,
    audioUrl: undefined,
    audioEffect: 'none',
  },
];

export function useConfessions(): UseConfessionsReturn {
  const [confessions, setConfessions] = useState<Confession[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load confessions from storage or mock data
  const loadConfessions = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      // In a real app, this would fetch from an API
      // For now, use mock data
      const stored = localStorage.getItem('confessions');
      if (stored) {
        setConfessions(JSON.parse(stored));
      } else {
        setConfessions(MOCK_CONFESSIONS);
        localStorage.setItem('confessions', JSON.stringify(MOCK_CONFESSIONS));
      }
    } catch (err) {
      setError('Failed to load confessions');
      console.error('Error loading confessions:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch confessions with filtering
  const fetchConfessions = useCallback(async (
    category?: Category, 
    scope?: 'inside' | 'outside'
  ) => {
    try {
      setLoading(true);
      setError(null);
      
      let filtered = [...confessions];
      
      if (category && category !== 'All') {
        filtered = filtered.filter(c => c.category === category);
      }
      
      if (scope) {
        filtered = filtered.filter(c => c.scope === scope);
      }
      
      // Sort by creation date (newest first)
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      
      setConfessions(filtered);
    } catch (err) {
      setError('Failed to fetch confessions');
      console.error('Error fetching confessions:', err);
    } finally {
      setLoading(false);
    }
  }, [confessions]);

  // Vote on a confession
  const vote = useCallback(async (id: string, direction: 'up' | 'down') => {
    try {
      setConfessions(prev => prev.map(confession => {
        if (confession.id === id) {
          const newVotes = { ...confession.votes };
          const currentVote = confession.hasVoted;
          
          // Remove previous vote if exists
          if (currentVote) {
            newVotes[currentVote] = Math.max(0, newVotes[currentVote] - 1);
          }
          
          // Add new vote if different
          if (currentVote !== direction) {
            newVotes[direction] = newVotes[direction] + 1;
            return { ...confession, votes: newVotes, hasVoted: direction };
          } else {
            // If clicking same vote, remove it
            return { ...confession, votes: newVotes, hasVoted: null };
          }
        }
        return confession;
      }));
      
      // Save to localStorage
      localStorage.setItem('confessions', JSON.stringify(confessions));
    } catch (err) {
      setError('Failed to vote');
      console.error('Error voting:', err);
    }
  }, [confessions]);

  // Report a confession
  const report = useCallback(async (id: string) => {
    try {
      setConfessions(prev => prev.map(confession => {
        if (confession.id === id) {
          return { ...confession, reports: (confession.reports || 0) + 1 };
        }
        return confession;
      }));
      
      // Save to localStorage
      localStorage.setItem('confessions', JSON.stringify(confessions));
    } catch (err) {
      setError('Failed to report confession');
      console.error('Error reporting:', err);
    }
  }, [confessions]);

  // Add a new confession
  const addConfession = useCallback(async (data: PostConfessionData) => {
    try {
      setLoading(true);
      setError(null);
      
      // Validate the confession
      const validation = validateConfession(data.text);
      
      let finalText = data.text;
      let isAutoConfession = false;
      
      if (!validation.ok) {
        const isDemonHour = isDemonActive(new Date());
        
        if (isDemonHour && shouldTriggerAutoConfession(data.text, true, validation.category)) {
          // During Demon Hours, replace with auto-confession
          finalText = getAutoConfession();
          isAutoConfession = true;
        } else {
          // Outside Demon Hours, reject the content
          throw new Error(validation.reason || 'Content blocked');
        }
      }
      
      const newConfession: Confession = {
        id: Date.now().toString(),
        text: finalText,
        createdAt: new Date().toISOString(),
        category: data.category,
        scope: data.scope,
        tags: data.tags,
        votes: { up: 0, down: 0 },
        hasVoted: null,
        ownerId: 'current-user', // In real app, get from auth
        reports: 0,
        audioUrl: data.audioUri,
        audioEffect: data.audioEffect || 'none',
        __autoConfession: isAutoConfession,
        isDaily: data.mode === 'daily',
        isDemonHour: data.mode === 'demon',
      };
      
      setConfessions(prev => [newConfession, ...prev]);
      
      // Save to localStorage
      const updated = [newConfession, ...confessions];
      localStorage.setItem('confessions', JSON.stringify(updated));
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add confession');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [confessions]);

  // Keep an auto-confession
  const keepAutoConfession = useCallback(async (id: string) => {
    try {
      // Update poop streak
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const updatedUser = updatePoopStreakOnKeep(user, new Date());
      localStorage.setItem('user', JSON.stringify(updatedUser.user));
      
      // Remove the auto-confession flag
      setConfessions(prev => prev.map(confession => {
        if (confession.id === id) {
          return { ...confession, __autoConfession: false };
        }
        return confession;
      }));
      
    } catch (err) {
      setError('Failed to keep auto-confession');
      console.error('Error keeping auto-confession:', err);
    }
  }, []);

  // Delete a confession
  const deleteConfession = useCallback(async (id: string) => {
    try {
      setConfessions(prev => prev.filter(confession => confession.id !== id));
      
      // Save to localStorage
      const updated = confessions.filter(confession => confession.id !== id);
      localStorage.setItem('confessions', JSON.stringify(updated));
    } catch (err) {
      setError('Failed to delete confession');
      console.error('Error deleting confession:', err);
    }
  }, [confessions]);

  // Load confessions on mount
  useEffect(() => {
    loadConfessions();
  }, [loadConfessions]);

  return {
    confessions,
    loading,
    error,
    fetchConfessions,
    vote,
    report,
    addConfession,
    keepAutoConfession,
    deleteConfession,
  };
}
