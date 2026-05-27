import React from 'react';
import { Heart, HeartCrack, Flag, Sparkles, Flame } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { VoicePlayer } from './voice-player';

interface ConfessionCardProps {
  id: string;
  content: string;
  category: string;
  timestamp: string;
  likes: number;
  dislikes: number;
  isLiked?: boolean;
  isDisliked?: boolean;
  isDaily?: boolean;
  isDemon?: boolean;
  hasPoop?: boolean;
  isAutoModerated?: boolean;
  hasVoice?: boolean;
  voiceEffect?: 'none' | 'reverb' | 'pitch-up' | 'echo';
  voiceDuration?: number;
  onVote?: (id: string, type: 'like' | 'dislike') => void;
  onKeepAutoConfession?: (id: string) => void;
  onDeleteAutoConfession?: (id: string) => void;
  onFlag?: (id: string) => void;
}

export function ConfessionCard({
  id,
  content,
  category,
  timestamp,
  likes,
  dislikes,
  isLiked = false,
  isDisliked = false,
  isDaily = false,
  isDemon = false,
  hasPoop = false,
  isAutoModerated = false,
  hasVoice = false,
  voiceEffect = 'none',
  voiceDuration = 0,
  onVote,
  onKeepAutoConfession,
  onDeleteAutoConfession,
  onFlag
}: ConfessionCardProps) {
  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - time.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) return `${diffInMinutes}m`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d`;
  };

  return (
    <Card className={`p-4 space-y-3 ${isDemon ? 'bg-card border-purple-500/20' : 'bg-card'}`}>
      {/* Auto-moderation banner */}
      {isAutoModerated && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-3">
          <p className="text-sm text-yellow-800 mb-2">
            Auto-Confession 🫠 — keep it or delete it?
          </p>
          <div className="flex gap-2">
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => onKeepAutoConfession?.(id)}
              className="text-green-600 border-green-200 hover:bg-green-50"
            >
              Keep
            </Button>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => onDeleteAutoConfession?.(id)}
              className="text-red-600 border-red-200 hover:bg-red-50"
            >
              Delete
            </Button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="secondary" className="text-xs">
            {category}
          </Badge>
          {isDaily && (
            <Badge variant="outline" className="text-xs text-purple-600 border-purple-200">
              <Sparkles className="w-3 h-3 mr-1" />
              Daily
            </Badge>
          )}
          {isDemon && (
            <Badge variant="outline" className="text-xs text-orange-600 border-orange-200">
              🕯️ Demon Hours
            </Badge>
          )}
          {hasPoop && (
            <span className="text-sm">💩</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            {formatTimeAgo(timestamp)}
          </span>
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0 hover:bg-muted"
            onClick={() => onFlag?.(id)}
          >
            <Flag className="h-3 w-3" />
          </Button>
        </div>
      </div>

      {/* Voice Player */}
      {hasVoice && (
        <VoicePlayer 
          duration={voiceDuration} 
          voiceEffect={voiceEffect}
        />
      )}

      {/* Content */}
      {content && (
        <div className="text-sm leading-relaxed">
          {content}
        </div>
      )}

      {/* Voting */}
      <div className="flex items-center gap-4 pt-2">
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className={`h-8 px-2 ${isLiked ? 'text-green-600 hover:text-green-700' : 'hover:text-green-600'}`}
            onClick={() => onVote?.(id, 'like')}
          >
            <Heart className={`h-4 w-4 mr-1 ${isLiked ? 'fill-current' : ''}`} />
            {likes}
          </Button>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className={`h-8 px-2 ${isDisliked ? 'text-red-600 hover:text-red-700' : 'hover:text-red-600'}`}
            onClick={() => onVote?.(id, 'dislike')}
          >
            <HeartCrack className={`h-4 w-4 mr-1 ${isDisliked ? 'fill-current' : ''}`} />
            {dislikes}
          </Button>
        </div>
      </div>
    </Card>
  );
}