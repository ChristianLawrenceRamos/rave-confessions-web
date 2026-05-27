import React from 'react';
import { Flame } from 'lucide-react';
import { Badge } from './ui/badge';

interface StreakPillProps {
  type: 'daily' | 'poop';
  count: number;
}

export function StreakPill({ type, count }: StreakPillProps) {
  return (
    <Badge 
      variant="secondary" 
      className={`${
        type === 'daily' 
          ? 'bg-orange-100 text-orange-700 border-orange-200' 
          : 'bg-amber-100 text-amber-700 border-amber-200'
      }`}
    >
      {type === 'daily' ? (
        <>
          <Flame className="h-3 w-3 mr-1" />
          {count} day streak
        </>
      ) : (
        <>
          💩 {count} poop streak
        </>
      )}
    </Badge>
  );
}
