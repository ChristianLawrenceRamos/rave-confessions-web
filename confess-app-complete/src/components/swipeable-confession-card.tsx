import React, { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'motion/react';
import { Heart, HeartCrack, Flag, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { VoicePlayer } from './voice-player';

interface SwipeableConfessionCardProps {
  id: string;
  content: string;
  category: string;
  timestamp: string;
  likes: number;
  dislikes: number;
  isDaily?: boolean;
  isDemon?: boolean;
  hasPoop?: boolean;
  isAutoModerated?: boolean;
  hasVoice?: boolean;
  voiceEffect?: 'none' | 'reverb' | 'pitch-up' | 'echo';
  voiceDuration?: number;
  onSwipe?: (id: string, direction: 'like' | 'dislike') => void;
  onKeepAutoConfession?: (id: string) => void;
  onDeleteAutoConfession?: (id: string) => void;
  onFlag?: (id: string) => void;
}

export function SwipeableConfessionCard({
  id,
  content,
  category,
  timestamp,
  likes,
  dislikes,
  isDaily = false,
  isDemon = false,
  hasPoop = false,
  isAutoModerated = false,
  hasVoice = false,
  voiceEffect = 'none',
  voiceDuration = 0,
  onSwipe,
  onKeepAutoConfession,
  onDeleteAutoConfession,
  onFlag
}: SwipeableConfessionCardProps) {
  const [exitX, setExitX] = useState(0);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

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

  const handleDragEnd = (event: any, info: any) => {
    const threshold = 100;
    
    if (Math.abs(info.offset.x) > threshold) {
      const direction = info.offset.x > 0 ? 'like' : 'dislike';
      setExitX(info.offset.x > 0 ? 500 : -500);
      // Delay callback to allow exit animation
      setTimeout(() => {
        onSwipe?.(id, direction);
      }, 200);
    }
  };

  // Get the current drag position for overlay effects
  const dragX = useTransform(x, [-200, 0, 200], [0, 0.5, 1]);
  const likeOpacity = useTransform(dragX, [0.5, 1], [0, 1]);
  const dislikeOpacity = useTransform(dragX, [0, 0.5], [1, 0]);

  return (
    <motion.div
      style={{ x, rotate, opacity }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      animate={{ x: exitX }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="w-full cursor-grab active:cursor-grabbing"
    >
      <Card className={`p-4 space-y-3 relative overflow-hidden ${isDemon ? 'bg-card border-purple-500/20' : 'bg-card'}`}>
        {/* Swipe indicators */}
        <motion.div 
          style={{ opacity: likeOpacity }}
          className="absolute inset-0 bg-green-500/10 border-4 border-green-500 rounded-lg flex items-center justify-center pointer-events-none"
        >
          <div className="bg-green-500 text-white px-6 py-3 rounded-full rotate-[-20deg]">
            <Heart className="h-12 w-12 fill-current" />
          </div>
        </motion.div>
        
        <motion.div 
          style={{ opacity: dislikeOpacity }}
          className="absolute inset-0 bg-red-500/10 border-4 border-red-500 rounded-lg flex items-center justify-center pointer-events-none"
        >
          <div className="bg-red-500 text-white px-6 py-3 rounded-full rotate-[20deg]">
            <HeartCrack className="h-12 w-12 fill-current" />
          </div>
        </motion.div>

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
          <div className="text-sm leading-relaxed min-h-[100px]">
            {content}
          </div>
        )}

        {/* Vote counts */}
        <div className="flex items-center justify-center gap-8 pt-2">
          <div className="flex items-center gap-1 text-green-600">
            <Heart className="h-4 w-4" />
            <span className="text-sm">{likes}</span>
          </div>
          <div className="flex items-center gap-1 text-red-600">
            <HeartCrack className="h-4 w-4" />
            <span className="text-sm">{dislikes}</span>
          </div>
        </div>

        {/* Swipe instruction */}
        <div className="text-center text-xs text-muted-foreground pt-2 border-t border-border">
          👈 Swipe left for 💔 • Swipe right for ❤️ 👉
        </div>
      </Card>
    </motion.div>
  );
}