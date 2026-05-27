import { useState, useEffect, useCallback } from 'react';

export interface Confession {
  id: string;
  text: string;
  category: string;
  createdAt: string;
  timestamp: string;
  isDemonHour?: boolean;
  isDaily?: boolean;
  ownerId?: string;
  poopBadge?: boolean;
  reactions: {
    likes: number;
    dislikes: number;
    userVote?: 'like' | 'dislike' | null;
  };
  __autoConfession?: boolean;
  reports?: number;
}

export interface PostConfessionData {
  text: string;
  category: string;
  mode: 'normal' | 'daily' | 'demon';
  tags?: {
    event?: string;
    location?: string;
  };
}

const STORAGE_KEY = 'confess_confessions';
const USER_ID = 'user_1'; // Mock user ID

// Mock data
const initialConfessions: Confession[] = [
  {
    id: 'conf-1',
    text: 'I confess that I love staying up late reading confessions like these.',
    category: 'Random',
    createdAt: new Date().toISOString(),
    timestamp: 'just now',
    reactions: { likes: 5, dislikes: 2 },
    reports: 0
  },
  {
    id: 'conf-2',
    text: 'I confess that I pretended to be sick to skip work and binge-watch Netflix all day.',
    category: 'Work',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    timestamp: '1h ago',
    reactions: { likes: 12, dislikes: 3 },
    reports: 0
  },
  {
    id: 'conf-3',
    text: 'I confess that I have a secret playlist of songs I only listen to when I\'m alone.',
    category: 'Random',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    timestamp: '2h ago',
    reactions: { likes: 8, dislikes: 1 },
    reports: 0
  },
  {
    id: 'conf-4',
    text: 'I confess that I ate my roommate\'s leftovers and blamed it on the cat.',
    category: 'Roommates',
    createdAt: new Date(Date.now() - 10800000).toISOString(),
    timestamp: '3h ago',
    reactions: { likes: 15, dislikes: 2 },
    reports: 0
  },
  {
    id: 'conf-5',
    text: 'I confess… I pooped my pants.',
    category: 'Random',
    createdAt: new Date(Date.now() - 14400000).toISOString(),
    timestamp: '4h ago',
    isDemonHour: true,
    reactions: { likes: 3, dislikes: 7 },
    reports: 0,
    ownerId: USER_ID,
    __autoConfession: true
  }
];

export function useConfessions() {
  const [confessions, setConfessions] = useState<Confession[]>([]);
  const [loading, setLoading] = useState(true);

  // Load confessions from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setConfessions(parsed);
      } catch (error) {
        console.error('Failed to parse stored confessions:', error);
        setConfessions(initialConfessions);
      }
    } else {
      setConfessions(initialConfessions);
    }
    setLoading(false);
  }, []);

  // Save confessions to localStorage whenever they change
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(confessions));
    }
  }, [confessions, loading]);

  const fetchByCategory = useCallback((category?: string) => {
    if (!category || category === 'All') {
      return confessions;
    }
    return confessions.filter(conf => conf.category === category);
  }, [confessions]);

  const fetchByTab = useCallback((tab: 'all' | 'daily' | 'demon') => {
    switch (tab) {
      case 'daily':
        return confessions.filter(conf => conf.isDaily);
      case 'demon':
        return confessions.filter(conf => conf.isDemonHour);
      default:
        return confessions;
    }
  }, [confessions]);

  const like = useCallback((id: string) => {
    setConfessions(prev => prev.map(conf => {
      if (conf.id === id) {
        const currentVote = conf.reactions.userVote;
        let newLikes = conf.reactions.likes;
        let newDislikes = conf.reactions.dislikes;
        let newUserVote: 'like' | 'dislike' | null = 'like';

        if (currentVote === 'like') {
          // Already liked, remove like
          newLikes--;
          newUserVote = null;
        } else if (currentVote === 'dislike') {
          // Was disliking, switch to like
          newDislikes--;
          newLikes++;
        } else {
          // No vote, add like
          newLikes++;
        }

        return {
          ...conf,
          reactions: {
            ...conf.reactions,
            likes: newLikes,
            dislikes: newDislikes,
            userVote: newUserVote
          }
        };
      }
      return conf;
    }));
  }, []);

  const dislike = useCallback((id: string) => {
    setConfessions(prev => prev.map(conf => {
      if (conf.id === id) {
        const currentVote = conf.reactions.userVote;
        let newLikes = conf.reactions.likes;
        let newDislikes = conf.reactions.dislikes;
        let newUserVote: 'like' | 'dislike' | null = 'dislike';

        if (currentVote === 'dislike') {
          // Already disliked, remove dislike
          newDislikes--;
          newUserVote = null;
        } else if (currentVote === 'like') {
          // Was liking, switch to dislike
          newLikes--;
          newDislikes++;
        } else {
          // No vote, add dislike
          newDislikes++;
        }

        return {
          ...conf,
          reactions: {
            ...conf.reactions,
            likes: newLikes,
            dislikes: newDislikes,
            userVote: newUserVote
          }
        };
      }
      return conf;
    }));
  }, []);

  const addConfession = useCallback((data: PostConfessionData) => {
    const newConfession: Confession = {
      id: `conf-${Date.now()}`,
      text: data.text,
      category: data.category,
      createdAt: new Date().toISOString(),
      timestamp: 'just now',
      reactions: { likes: 0, dislikes: 0, userVote: null },
      reports: 0,
      ownerId: USER_ID,
      ...(data.mode === 'daily' && { isDaily: true }),
      ...(data.mode === 'demon' && { isDemonHour: true })
    };

    setConfessions(prev => [newConfession, ...prev]);
    return newConfession;
  }, []);

  const report = useCallback((id: string) => {
    setConfessions(prev => prev.map(conf => 
      conf.id === id 
        ? { ...conf, reports: (conf.reports || 0) + 1 }
        : conf
    ));
  }, []);

  const keepAutoConfession = useCallback((id: string) => {
    // This will trigger poop streak increment in useStreaks
    return { success: true, message: 'Kept. Poop streak +1 💩' };
  }, []);

  const deleteConfession = useCallback((id: string) => {
    setConfessions(prev => prev.filter(conf => conf.id !== id));
    return { success: true, message: 'Deleted.' };
  }, []);

  return {
    confessions,
    loading,
    fetchByCategory,
    fetchByTab,
    like,
    dislike,
    addConfession,
    report,
    keepAutoConfession,
    deleteConfession
  };
}
