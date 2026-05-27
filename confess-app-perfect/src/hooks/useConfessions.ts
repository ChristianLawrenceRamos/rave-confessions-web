import { useState, useEffect, useCallback } from 'react';

export interface Confession {
  id: string;
  content: string;
  category: string;
  timestamp: string;
  likes: number;
  dislikes: number;
  isDaily: boolean;
  isDemon: boolean;
  hasPoop: boolean;
  isAutoModerated: boolean;
  hasVoice?: boolean;
  voiceEffect?: 'none' | 'reverb' | 'pitch-up' | 'echo';
  voiceDuration?: number;
  createdAt?: string;
}

const STORAGE_KEY = 'confess_confessions';

export function useConfessions() {
  const [confessions, setConfessions] = useState<Confession[]>([]);
  const [loading, setLoading] = useState(true);

  // Load confessions from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setConfessions(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading confessions:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Save confessions to localStorage whenever they change
  useEffect(() => {
    if (!loading) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(confessions));
      } catch (error) {
        console.error('Error saving confessions:', error);
      }
    }
  }, [confessions, loading]);

  const addConfession = useCallback((confession: Omit<Confession, 'id' | 'timestamp'>) => {
    const newConfession: Confession = {
      ...confession,
      id: `conf-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };
    setConfessions(prev => [newConfession, ...prev]);
    return newConfession;
  }, []);

  const updateConfession = useCallback((id: string, updates: Partial<Confession>) => {
    setConfessions(prev =>
      prev.map(conf => conf.id === id ? { ...conf, ...updates } : conf)
    );
  }, []);

  const deleteConfession = useCallback((id: string) => {
    setConfessions(prev => prev.filter(conf => conf.id !== id));
  }, []);

  const vote = useCallback((id: string, type: 'like' | 'dislike') => {
    setConfessions(prev =>
      prev.map(conf => {
        if (conf.id === id) {
          return {
            ...conf,
            likes: type === 'like' ? conf.likes + 1 : conf.likes,
            dislikes: type === 'dislike' ? conf.dislikes + 1 : conf.dislikes,
          };
        }
        return conf;
      })
    );
  }, []);

  const filterByCategory = useCallback((category: string) => {
    if (category === 'All') return confessions;
    return confessions.filter(conf => conf.category === category);
  }, [confessions]);

  const filterByMode = useCallback((mode: 'all' | 'daily' | 'demon') => {
    if (mode === 'all') return confessions;
    if (mode === 'daily') return confessions.filter(conf => conf.isDaily);
    if (mode === 'demon') return confessions.filter(conf => conf.isDemon);
    return confessions;
  }, [confessions]);

  return {
    confessions,
    loading,
    addConfession,
    updateConfession,
    deleteConfession,
    vote,
    filterByCategory,
    filterByMode,
  };
}
