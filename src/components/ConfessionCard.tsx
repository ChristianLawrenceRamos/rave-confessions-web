'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader } from '@/components/primitives/Card';
import { Badge } from '@/components/primitives/Badge';
import { Button } from '@/components/primitives/Button';
import { Confession, VoteDirection } from '@/lib/types';
import { isAutoConfession, canModifyAutoConfession, getAutoConfessionHint } from '@/lib/autoconfession';
import { shouldShowPoopBadge, getPoopStreakText } from '@/lib/poop';
import { keepAutoConfession, deleteConfession } from '@/lib/repo';

export interface ConfessionCardProps {
  confession: Confession;
  className?: string;
  onVote?: (confessionId: string, vote: VoteDirection) => Promise<void>;
  onReport?: (confessionId: string) => Promise<void>;
  showModActions?: boolean;
  isAuthor?: boolean;
  showPoopBadge?: boolean;
  poopStreak?: number;
}

export function ConfessionCard({
  confession,
  className,
  onVote,
  onReport,
  showModActions = false,
  isAuthor = false,
  showPoopBadge = false,
  poopStreak = 0,
}: ConfessionCardProps) {
  const [isVoting, setIsVoting] = useState<VoteDirection | null>(null);
  const [isReporting, setIsReporting] = useState(false);
  const [isHandlingAutoConfession, setIsHandlingAutoConfession] = useState(false);

  const handleVote = async (vote: VoteDirection) => {
    if (!onVote || isVoting) return;
    
    setIsVoting(vote);
    try {
      await onVote(confession.id, vote);
    } catch (error) {
      console.error('Vote failed:', error);
      // TODO: Show toast error
    } finally {
      setIsVoting(null);
    }
  };

  const handleReport = async () => {
    if (!onReport || isReporting) return;
    
    setIsReporting(true);
    try {
      await onReport(confession.id);
      // TODO: Show success toast
    } catch (error) {
      console.error('Report failed:', error);
      // TODO: Show error toast
    } finally {
      setIsReporting(false);
    }
  };

  const handleKeepAutoConfession = async () => {
    if (!isAuthor || !isAutoConfession(confession) || isHandlingAutoConfession) return;
    
    setIsHandlingAutoConfession(true);
    try {
      await keepAutoConfession(confession.id);
      // TODO: Show success toast with streak info
    } catch (error) {
      console.error('Keep failed:', error);
      // TODO: Show error toast
    } finally {
      setIsHandlingAutoConfession(false);
    }
  };

  const handleDeleteAutoConfession = async () => {
    if (!isAuthor || !isAutoConfession(confession) || isHandlingAutoConfession) return;
    
    setIsHandlingAutoConfession(true);
    try {
      await deleteConfession(confession.id);
      // TODO: Show success toast
    } catch (error) {
      console.error('Delete failed:', error);
      // TODO: Show error toast
    } finally {
      setIsHandlingAutoConfession(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  const getCategoryBadge = () => {
    if (confession.category === 'All') return null;
    return (
      <Badge variant="outline" className="text-xs bg-pink-500/10 text-pink-400 border-pink-500/20">
        {confession.category}
      </Badge>
    );
  };

  const getSpecialBadge = () => {
    if (confession.isDemonHour) {
      return (
        <Badge variant="outline" className="text-xs bg-red-500/20 text-red-400 border-red-500/30">
          🕯️ Demon Hours
        </Badge>
      );
    }
    if (confession.isDaily) {
      return (
        <Badge variant="outline" className="text-xs bg-blue-500/20 text-blue-400 border-blue-500/30">
          ✨ Daily
        </Badge>
      );
    }
    return null;
  };

  const getPoopBadge = () => {
    if (showPoopBadge && poopStreak > 0) {
      return (
        <Badge 
          variant="outline" 
          className="text-xs bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
          title={`Poop streak: ${getPoopStreakText(poopStreak)}`}
        >
          💩 {poopStreak}
        </Badge>
      );
    }
    return null;
  };

  return (
    <Card className={cn('w-full transition-all hover:shadow-lg relative', className)}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-2 flex-wrap">
            {getCategoryBadge()}
            {getSpecialBadge()}
            {getPoopBadge()}
          </div>
          <div className="flex items-center space-x-2">
            <time className="text-xs text-gray-400" dateTime={confession.createdAt}>
              {formatDate(confession.createdAt)}
            </time>
            {/* Report button in top-right corner */}
            {onReport && (
              <button
                onClick={handleReport}
                disabled={isReporting}
                className="text-gray-400 hover:text-gray-200 transition-colors opacity-60 hover:opacity-100 p-1"
                title="Report confession"
              >
                {isReporting ? (
                  <div className="w-4 h-4 border border-gray-400 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <span className="text-sm">🚩</span>
                )}
              </button>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Confession Text */}
        <p className="text-gray-100 leading-relaxed whitespace-pre-wrap">
          {confession.text}
        </p>

        {/* Auto-Confession Keep/Delete UI */}
        {isAuthor && isAutoConfession(confession) && canModifyAutoConfession(confession) && (
          <div className="mt-4 rounded-xl border border-gray-600 bg-white/10 backdrop-blur-sm px-4 py-3 flex items-center justify-between gap-3">
            <div className="text-[13px] text-gray-300">
              {getAutoConfessionHint()}
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleKeepAutoConfession}
                disabled={isHandlingAutoConfession}
                className="rounded-lg border border-gray-600 px-3 py-1.5 text-[13px] hover:bg-gray-700/50 transition-colors disabled:opacity-50"
              >
                Keep
              </button>
              <button
                onClick={handleDeleteAutoConfession}
                disabled={isHandlingAutoConfession}
                className="rounded-lg bg-red-600 text-white px-3 py-1.5 text-[13px] hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                Delete
              </button>
            </div>
          </div>
        )}

        {/* Vote Count Display */}
        <div className="flex items-center justify-between text-sm text-gray-400">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <span>💚</span>
              <span>{confession.votes.up}</span>
            </span>
            <span className="flex items-center space-x-1">
              <span>💔</span>
              <span>{confession.votes.down}</span>
            </span>
          </div>
          <span>{confession.votes.up + confession.votes.down} votes</span>
        </div>

        {/* Vote Buttons */}
        {onVote && (
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleVote('up')}
              disabled={isVoting !== null || confession.hasVoted === 'up'}
              loading={isVoting === 'up'}
              className={cn(
                'flex-1 flex items-center justify-center space-x-2',
                confession.hasVoted === 'up' && 'bg-green-500/20 border-green-500/30 text-green-400'
              )}
            >
              <span>💚</span>
              <span>Heart</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleVote('down')}
              disabled={isVoting !== null || confession.hasVoted === 'down'}
              loading={isVoting === 'down'}
              className={cn(
                'flex-1 flex items-center justify-center space-x-2',
                confession.hasVoted === 'down' && 'bg-red-500/20 border-red-500/30 text-red-400'
              )}
            >
              <span>💔</span>
              <span>HeartCrack</span>
            </Button>
          </div>
        )}

        {/* Mod Actions */}
        {showModActions && (
          <div className="flex space-x-2 pt-2 border-t border-gray-700">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
            >
              🔥 Feature Viral
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
            >
              🎥 Feature Content
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
