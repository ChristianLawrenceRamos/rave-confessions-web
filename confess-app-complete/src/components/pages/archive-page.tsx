import React, { useState } from 'react';
import { Search, TrendingUp, Clock, MapPin } from 'lucide-react';
import { Input } from '../ui/input';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { ConfessionCard } from '../confession-card';

const mockArchiveConfessions = [
  {
    id: 'a1',
    content: "I've been to 50+ raves and still don't know how to shuffle. I just stand there and vibe.",
    category: 'Raves & Concerts',
    timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    likes: 342,
    dislikes: 23,
    isDaily: false,
    isDemon: false,
    hasPoop: false,
  },
  {
    id: 'a2',
    content: "I bought festival tickets 6 months ago and already know I'm not going. Too anxious to sell them.",
    category: 'Raves & Concerts',
    timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
    likes: 189,
    dislikes: 45,
    isDaily: false,
    isDemon: false,
    hasPoop: false,
  },
];

export function ArchivePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'newest' | 'venue'>('popular');
  const [filter, setFilter] = useState<'all' | 'mine' | 'venue'>('all');
  const [userVotes, setUserVotes] = useState<Record<string, 'like' | 'dislike'>>({});

  const handleVote = (confessionId: string, voteType: 'like' | 'dislike') => {
    const currentVote = userVotes[confessionId];
    const newVotes = { ...userVotes };
    
    if (currentVote === voteType) {
      delete newVotes[confessionId];
    } else {
      newVotes[confessionId] = voteType;
    }
    
    setUserVotes(newVotes);
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Header */}
      <div className="px-4 pt-4 space-y-3">
        <h2>Archive</h2>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search confessions, venues, cities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Quick Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <Badge
            variant={filter === 'mine' ? 'default' : 'outline'}
            className="cursor-pointer whitespace-nowrap"
            onClick={() => setFilter('mine')}
          >
            My Posts
          </Badge>
          <Badge
            variant={filter === 'all' ? 'default' : 'outline'}
            className="cursor-pointer whitespace-nowrap"
            onClick={() => setFilter('all')}
          >
            All App
          </Badge>
          <Badge
            variant={filter === 'venue' ? 'default' : 'outline'}
            className="cursor-pointer whitespace-nowrap"
            onClick={() => setFilter('venue')}
          >
            This Venue
          </Badge>
        </div>

        {/* Sort Options */}
        <Tabs value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="popular" className="text-xs">
              <TrendingUp className="h-3 w-3 mr-1" />
              Popular
            </TabsTrigger>
            <TabsTrigger value="newest" className="text-xs">
              <Clock className="h-3 w-3 mr-1" />
              Newest
            </TabsTrigger>
            <TabsTrigger value="venue" className="text-xs">
              <MapPin className="h-3 w-3 mr-1" />
              By Venue
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Results */}
      <div className="px-4 space-y-3">
        {mockArchiveConfessions.map((conf) => (
          <ConfessionCard
            key={conf.id}
            {...conf}
            isLiked={userVotes[conf.id] === 'like'}
            isDisliked={userVotes[conf.id] === 'dislike'}
            onVote={handleVote}
          />
        ))}
      </div>
    </div>
  );
}
