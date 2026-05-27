import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';

interface VoicePlayerProps {
  uri: string;
  effect?: 'none' | 'pitch_up' | 'reverb' | 'echo';
  className?: string;
}

export function VoicePlayer({ uri, effect = 'none', className }: VoicePlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlayPause = async () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch (error) {
        console.error('Error playing audio:', error);
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleEnded = () => {
    setPlaying(false);
    setCurrentTime(0);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const getEffectLabel = () => {
    switch (effect) {
      case 'pitch_up': return 'Pitch Up';
      case 'reverb': return 'Reverb';
      case 'echo': return 'Echo';
      default: return 'Normal';
    }
  };

  return (
    <div className={`space-y-2 ${className || ''}`}>
      <div className="flex items-center justify-between p-3 bg-surface border border-stroke rounded-xl">
        <div className="flex items-center gap-3">
          <button
            onClick={togglePlayPause}
            className="touch-target flex items-center justify-center w-8 h-8 rounded-full bg-brand text-white hover:bg-brand/90 transition-colors"
          >
            {playing ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4 ml-0.5" />
            )}
          </button>
          
          <div className="flex items-center gap-2">
            <Volume2 className="h-4 w-4 text-text-secondary" />
            <span className="text-sm text-text-secondary">{getEffectLabel()}</span>
          </div>
        </div>

        <div className="text-xs text-text-tertiary">
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-stroke rounded-full h-1">
        <div
          className="bg-brand h-1 rounded-full transition-all duration-100"
          style={{
            width: duration > 0 ? `${(currentTime / duration) * 100}%` : '0%'
          }}
        />
      </div>

      <audio
        ref={audioRef}
        src={uri}
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        // Apply pitch effect via CSS if supported, or we could use Web Audio API
        style={{
          filter: effect === 'pitch_up' ? 'contrast(1.2) saturate(1.1)' : 'none'
        }}
      />
    </div>
  );
}
