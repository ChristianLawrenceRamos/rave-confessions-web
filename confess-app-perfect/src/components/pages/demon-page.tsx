import React, { useState } from 'react';
import { Bell } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import { SwipeableConfessionCard } from '../swipeable-confession-card';

const mockDemonConfessions = [
  {
    id: 'dm1',
    content: "I told my friends I was leaving the rave early but I actually went to a different stage to avoid them. Best decision ever.",
    category: 'Raves & Concerts',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    likes: 67,
    dislikes: 8,
    isDaily: false,
    isDemon: true,
    hasPoop: false,
  },
  {
    id: 'dm2',
    content: "I've been sneaking into VIP sections at festivals for 3 years. Never been caught. The trick is confidence.",
    category: 'Raves & Concerts',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    likes: 234,
    dislikes: 45,
    isDaily: false,
    isDemon: true,
    hasPoop: true,
  },
];

interface DemonPageProps {
  isDemonHours: boolean;
}

export function DemonPage({ isDemonHours }: DemonPageProps) {
  const [notifyEnabled, setNotifyEnabled] = useState(false);
  const [swipedCards, setSwipedCards] = useState<Set<string>>(new Set());

  const handleSwipe = (id: string, direction: 'like' | 'dislike') => {
    setSwipedCards(prev => new Set([...prev, id]));
  };

  const filteredConfessions = mockDemonConfessions.filter(c => !swipedCards.has(c.id));

  if (!isDemonHours) {
    return (
      <div className="min-h-[calc(100vh-130px)] flex items-center justify-center px-4 pb-20">
        <Card className="w-full max-w-md p-8 text-center space-y-4 bg-gradient-to-br from-purple-900/10 to-orange-900/10 border-orange-200">
          <div className="text-6xl mb-4">🕯️</div>
          <h2>Demon Hours</h2>
          <p className="text-muted-foreground">
            Open nightly 3:00–4:00 a.m.
          </p>
          <p className="text-sm text-muted-foreground">
            Unlimited confessions during the witching hour
          </p>
          
          <div className="pt-4 flex items-center justify-between bg-muted/50 p-4 rounded-lg">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              <span className="text-sm">Notify me</span>
            </div>
            <Switch
              checked={notifyEnabled}
              onCheckedChange={setNotifyEnabled}
            />
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-20 bg-gradient-to-b from-demon-bg-start to-demon-bg-end min-h-screen">
      {/* Demon Hours Banner */}
      <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 border-b border-orange-500/30 px-4 py-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <span className="text-2xl animate-pulse">🕯️</span>
            <div>
              <h3 className="text-orange-100">Demon Hours</h3>
              <p className="text-xs text-orange-200">Unlimited confessions • 3:00–4:00 a.m.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Card Stack */}
      <div className="px-4">
        {filteredConfessions.length === 0 ? (
          <div className="text-center py-12 text-orange-200">
            <p>No more demon confessions</p>
            <p className="text-sm mt-1 text-orange-300">Come back tomorrow night</p>
          </div>
        ) : (
          <div className="relative h-[500px]">
            {filteredConfessions.slice(0, 3).map((confession, index) => (
              <div
                key={confession.id}
                className="absolute top-0 left-0 right-0"
                style={{
                  zIndex: 3 - index,
                  transform: `translateY(${index * 8}px) scale(${1 - index * 0.05})`,
                  opacity: 1 - index * 0.2,
                }}
              >
                {index === 0 ? (
                  <SwipeableConfessionCard
                    {...confession}
                    onSwipe={handleSwipe}
                  />
                ) : (
                  <div className="w-full pointer-events-none">
                    <div className="p-4 space-y-3 rounded-lg border bg-card border-orange-500/20">
                      <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                        <p className="text-sm">Next confession...</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
