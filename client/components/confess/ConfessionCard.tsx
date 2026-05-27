import React, { useState } from 'react';
import { Flag } from 'lucide-react';
import { ReactionBar } from './ReactionBar';
import { isAutoConfession, canModifyAutoConfession, getAutoConfessionHint } from '../../lib/autoconfession';
import { shouldShowPoopBadge, getPoopStreakText } from '../../lib/poop';
import type { Confession } from '../../hooks/useConfessions';

interface ConfessionCardProps {
  confession: Confession;
  onLike: (id: string) => void;
  onDislike: (id: string) => void;
  onFlag: (id: string) => void;
  onKeepAutoConfession?: (id: string) => void;
  onDeleteConfession?: (id: string) => void;
  isAuthor?: boolean;
  showPoopBadge?: boolean;
  poopStreak?: number;
  className?: string;
}

export function ConfessionCard({
  confession,
  onLike,
  onDislike,
  onFlag,
  onKeepAutoConfession,
  onDeleteConfession,
  isAuthor = false,
  showPoopBadge = false,
  poopStreak = 0,
  className
}: ConfessionCardProps) {
  const [isHandlingAutoConfession, setIsHandlingAutoConfession] = useState(false);

  const handleKeepAutoConfession = async () => {
    if (!isAuthor || !isAutoConfession(confession) || isHandlingAutoConfession || !onKeepAutoConfession) return;
    
    setIsHandlingAutoConfession(true);
    try {
      await onKeepAutoConfession(confession.id);
    } catch (error) {
      console.error('Keep failed:', error);
    } finally {
      setIsHandlingAutoConfession(false);
    }
  };

  const handleDeleteAutoConfession = async () => {
    if (!isAuthor || !isAutoConfession(confession) || isHandlingAutoConfession || !onDeleteConfession) return;
    
    setIsHandlingAutoConfession(true);
    try {
      await onDeleteConfession(confession.id);
    } catch (error) {
      console.error('Delete failed:', error);
    } finally {
      setIsHandlingAutoConfession(false);
    }
  };

  const getCategoryBadge = () => {
    if (confession.category === 'All') return null;
    return (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-brand/10 text-brand border border-brand/20">
        {confession.category}
      </span>
    );
  };

  const getSpecialBadge = () => {
    if (confession.isDemonHour) {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-500/20 text-red-500 border border-red-500/30">
          🕯️ Demon Hours
        </span>
      );
    }
    if (confession.isDaily) {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-500 border border-blue-500/30">
          ✨ Daily
        </span>
      );
    }
    return null;
  };

  const getPoopBadge = () => {
    if (showPoopBadge && poopStreak > 0) {
      return (
        <span 
          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-500/20 text-yellow-500 border border-yellow-500/30"
          title={`Poop streak: ${getPoopStreakText(poopStreak)}`}
        >
          💩 {poopStreak}
        </span>
      );
    }
    return null;
  };

  return (
    <div className={`confession-card relative ${className || ''}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-2 flex-wrap">
          {getCategoryBadge()}
          {getSpecialBadge()}
          {getPoopBadge()}
        </div>
        
        <div className="flex items-center space-x-2">
          <time className="text-xs text-text-secondary" dateTime={confession.createdAt}>
            {confession.timestamp}
          </time>
          
          {/* Report button */}
          <button
            onClick={() => onFlag(confession.id)}
            className="touch-target text-text-tertiary hover:text-text-secondary transition-colors opacity-60 hover:opacity-100"
            aria-label="Report confession"
            title="Report"
          >
            <Flag className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="mb-4">
        <p className="text-text-primary leading-relaxed whitespace-pre-wrap">
          {confession.text}
        </p>

        {/* Auto-Confession Keep/Delete UI */}
        {isAuthor && isAutoConfession(confession) && canModifyAutoConfession(confession) && (
          <div className="mt-4 rounded-xl border border-stroke bg-surface/70 backdrop-blur-sm px-4 py-3 flex items-center justify-between gap-3">
            <div className="text-[13px] text-text-secondary">
              {getAutoConfessionHint()}
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleKeepAutoConfession}
                disabled={isHandlingAutoConfession}
                className="rounded-lg border border-stroke px-3 py-1.5 text-[13px] hover:bg-stroke/50 transition-colors disabled:opacity-50"
              >
                Keep
              </button>
              <button
                onClick={handleDeleteAutoConfession}
                disabled={isHandlingAutoConfession}
                className="rounded-lg bg-danger text-white px-3 py-1.5 text-[13px] hover:bg-danger/90 transition-colors disabled:opacity-50"
              >
                Delete
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Reaction Bar */}
      <ReactionBar
        likes={confession.reactions.likes}
        dislikes={confession.reactions.dislikes}
        userVote={confession.reactions.userVote}
        onLike={() => onLike(confession.id)}
        onDislike={() => onDislike(confession.id)}
      />
    </div>
  );
}
