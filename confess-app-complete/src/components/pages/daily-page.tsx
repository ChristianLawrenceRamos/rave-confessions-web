import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Card } from '../ui/card';
import { StreakPill } from '../streak-pill';
import { ConfessionCard } from '../confession-card';

const dailyQuestion = "What's something you did at a concert/rave that you'd never admit out loud?";

const mockDailyConfessions = [
  {
    id: 'd1',
    content: "I pretended to know the DJ's entire set just to impress someone. I had never heard any of those tracks before.",
    category: 'Raves & Concerts',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    likes: 45,
    dislikes: 3,
    isDaily: true,
    isDemon: false,
    hasPoop: false,
  },
  {
    id: 'd2',
    content: "I left early from a festival I paid $300 for because I was too tired. Told everyone I had an emergency.",
    category: 'Raves & Concerts',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    likes: 89,
    dislikes: 12,
    isDaily: true,
    isDemon: false,
    hasPoop: false,
  },
];

export function DailyPage() {
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [confession, setConfession] = useState('');
  const [userVotes, setUserVotes] = useState<Record<string, 'like' | 'dislike'>>({});

  const handleSubmit = () => {
    if (confession.trim()) {
      setHasSubmitted(true);
    }
  };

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

  if (hasSubmitted) {
    return (
      <div className="space-y-4 pb-20">
        {/* Success Banner */}
        <div className="bg-gradient-to-br from-purple-50 to-violet-50 border-b border-purple-200 px-4 py-6">
          <div className="max-w-md mx-auto text-center space-y-3">
            <div className="flex items-center justify-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-600" />
              <h2 className="text-purple-900">Posted!</h2>
            </div>
            <p className="text-sm text-purple-700">+2 credits unlocked</p>
            <div className="flex items-center justify-center gap-2">
              <StreakPill type="daily" count={7} />
            </div>
          </div>
        </div>

        {/* Feed of Other Daily Confessions */}
        <div className="px-4 space-y-3">
          <h3>Today's Daily Confessions</h3>
          {mockDailyConfessions.map((conf) => (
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

  return (
    <div className="min-h-[calc(100vh-130px)] flex items-center justify-center px-4 pb-20">
      <Card className="w-full max-w-md p-6 space-y-4 bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200">
        <div className="flex items-center justify-center gap-2">
          <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
        </div>
        
        <div className="text-center space-y-2">
          <h2 className="text-purple-900">Today's Daily</h2>
          <p className="text-sm text-purple-700">{dailyQuestion}</p>
        </div>

        <Textarea
          placeholder="I confess..."
          value={confession}
          onChange={(e) => setConfession(e.target.value)}
          className="min-h-[120px] bg-white"
        />

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{confession.length} / 500</span>
          <span>Submit to see others' answers</span>
        </div>

        <Button
          onClick={handleSubmit}
          disabled={confession.length < 10}
          className="w-full bg-purple-600 hover:bg-purple-700"
        >
          Submit & See Feed
        </Button>

        <p className="text-xs text-center text-purple-600">
          Complete Daily to earn +2 credits & keep your 🔥 streak
        </p>
      </Card>
    </div>
  );
}
