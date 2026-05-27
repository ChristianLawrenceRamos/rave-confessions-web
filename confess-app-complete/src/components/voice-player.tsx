import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface VoicePlayerProps {
  audioUrl?: string;
  duration?: number;
  voiceEffect?: 'none' | 'reverb' | 'pitch-up' | 'echo';
  className?: string;
}

export function VoicePlayer({ 
  audioUrl, 
  duration = 30, 
  voiceEffect = 'none',
  className = '' 
}: VoicePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [animationFrame, setAnimationFrame] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.1;
        });
        setAnimationFrame(prev => (prev + 1) % 20);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, duration]);

  const togglePlay = () => {
    if (!isPlaying && currentTime >= duration) {
      setCurrentTime(0);
    }
    setIsPlaying(!isPlaying);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (currentTime / duration) * 100;

  // Generate waveform bars
  const bars = Array.from({ length: 40 }, (_, i) => {
    const baseHeight = 20 + Math.sin(i * 0.5) * 15;
    const animatedHeight = isPlaying && i === animationFrame ? baseHeight * 1.5 : baseHeight;
    return animatedHeight;
  });

  return (
    <div className={`flex items-center gap-3 p-3 bg-muted rounded-lg ${className}`}>
      {/* Play/Pause Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={togglePlay}
        className="h-10 w-10 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        {isPlaying ? (
          <Pause className="h-4 w-4" fill="currentColor" />
        ) : (
          <Play className="h-4 w-4 ml-0.5" fill="currentColor" />
        )}
      </Button>

      {/* Waveform Visualization */}
      <div className="flex-1 flex items-center gap-0.5 h-10 relative">
        {bars.map((height, i) => (
          <div
            key={i}
            className="flex-1 bg-primary/40 rounded-full transition-all duration-100"
            style={{
              height: `${height}%`,
              opacity: (i / 40) * 100 <= progress ? 1 : 0.3,
            }}
          />
        ))}
      </div>

      {/* Time Display */}
      <div className="flex items-center gap-2">
        {voiceEffect !== 'none' && (
          <Badge variant="secondary" className="text-xs">
            {voiceEffect === 'pitch-up' ? '🎵' : voiceEffect === 'reverb' ? '🎚️' : '🔊'}
          </Badge>
        )}
        <span className="text-xs text-muted-foreground tabular-nums min-w-[35px]">
          {formatTime(currentTime)}
        </span>
      </div>
    </div>
  );
}
