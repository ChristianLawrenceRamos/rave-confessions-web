import React from 'react';
import { Heart, HeartCrack } from 'lucide-react';

interface ReactionBarProps {
  likes: number;
  dislikes: number;
  userVote?: 'like' | 'dislike' | null;
  onLike: () => void;
  onDislike: () => void;
  disabled?: boolean;
  className?: string;
}

export function ReactionBar({ 
  likes, 
  dislikes, 
  userVote, 
  onLike, 
  onDislike, 
  disabled = false,
  className 
}: ReactionBarProps) {
  return (
    <div className={`flex items-center justify-between ${className || ''}`}>
      {/* Vote counts */}
      <div className="flex items-center space-x-4 text-sm text-text-secondary">
        <div className="flex items-center space-x-1">
          <Heart className="h-4 w-4" />
          <span>{likes}</span>
        </div>
        <div className="flex items-center space-x-1">
          <HeartCrack className="h-4 w-4" />
          <span>{dislikes}</span>
        </div>
        <span>{likes + dislikes} votes</span>
      </div>

      {/* Action buttons */}
      <div className="flex space-x-2">
        <button
          onClick={onLike}
          disabled={disabled || userVote === 'like'}
          className={`touch-target flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors border ${
            userVote === 'like'
              ? 'bg-success/20 border-success text-success'
              : 'border-stroke bg-surface hover:bg-stroke/50 text-text-secondary hover:text-text-primary'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          aria-label={`Like confession (${likes} likes)`}
          aria-pressed={userVote === 'like'}
        >
          <Heart className="h-4 w-4" />
          <span>Heart</span>
        </button>
        
        <button
          onClick={onDislike}
          disabled={disabled || userVote === 'dislike'}
          className={`touch-target flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors border ${
            userVote === 'dislike'
              ? 'bg-danger/20 border-danger text-danger'
              : 'border-stroke bg-surface hover:bg-stroke/50 text-text-secondary hover:text-text-primary'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          aria-label={`Dislike confession (${dislikes} dislikes)`}
          aria-pressed={userVote === 'dislike'}
        >
          <HeartCrack className="h-4 w-4" />
          <span>HeartCrack</span>
        </button>
      </div>
    </div>
  );
}
