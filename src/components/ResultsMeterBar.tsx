'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { useConfig } from '@/contexts/ConfigContext';

export interface ResultsMeterBarProps {
  votesA: number; // Not-So votes
  votesB: number; // PLUR votes
  totalVotes: number;
  className?: string;
  showPercentages?: boolean;
  showTotal?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function ResultsMeterBar({
  votesA,
  votesB,
  totalVotes,
  className,
  showPercentages = true,
  showTotal = true,
  size = 'md',
}: ResultsMeterBarProps) {
  const { config } = useConfig()
  
  const votesAPercentage = totalVotes > 0 ? (votesA / totalVotes) * 100 : 0;
  const votesBPercentage = totalVotes > 0 ? (votesB / totalVotes) * 100 : 0;
  const markerPosition = totalVotes > 0 ? (votesB / totalVotes) * 100 : 50;

  const sizeClasses = {
    sm: 'h-3',
    md: 'h-4',
    lg: 'h-6',
  };

  const markerSizeClasses = {
    sm: 'w-1 h-4',
    md: 'w-1.5 h-6',
    lg: 'w-2 h-8',
  };

  return (
    <div className={cn('w-full space-y-2', className)}>
      {/* Results Bar */}
      <div className="relative">
        <div
          className={cn(
            'w-full rounded-full overflow-hidden relative',
            sizeClasses[size]
          )}
          style={{
            background: config ? `linear-gradient(to right, ${config.COLOR_LEFT} 0%, #000000 50%, ${config.COLOR_RIGHT} 100%)` : 'linear-gradient(to right, #ef4444 0%, #000000 50%, #ff0080 100%)',
          }}
        >
          {/* Marker */}
          {totalVotes > 0 && (
            <div
              className={cn(
                'absolute top-0 bg-white rounded-full shadow-lg transform -translate-x-1/2 z-10',
                markerSizeClasses[size]
              )}
              style={{ left: `${markerPosition}%` }}
              aria-hidden="true"
            />
          )}
        </div>
        
        {/* Marker tooltip */}
        {totalVotes > 0 && (
          <div
            className="absolute top-0 transform -translate-x-1/2 -translate-y-full mb-1 opacity-0 hover:opacity-100 transition-opacity pointer-events-none z-20"
            style={{ left: `${markerPosition}%` }}
          >
            <div className="bg-gray-800 border border-gray-700 rounded-lg px-2 py-1 text-xs text-white whitespace-nowrap shadow-lg">
              {config?.AXIS_LABEL_RIGHT || 'PLUR'}: {votesBPercentage.toFixed(1)}% • {config?.AXIS_LABEL_LEFT || 'Not-So'}: {votesAPercentage.toFixed(1)}%
            </div>
          </div>
        )}
      </div>

      {/* Labels and Stats */}
      <div className="flex justify-between items-center text-sm">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <span className="text-lg">{config?.AXIS_EMOJI_LEFT || '😈'}</span>
            <span className="text-gray-300">{config?.AXIS_LABEL_LEFT || 'Not-So'}</span>
            {showPercentages && (
              <span className="text-gray-500">
                {votesAPercentage.toFixed(0)}%
              </span>
            )}
          </div>
        </div>

        {showTotal && (
          <div className="text-gray-500 text-xs">
            {totalVotes} votes
          </div>
        )}

        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <span className="text-lg">{config?.AXIS_EMOJI_RIGHT || '💖'}</span>
            <span className="text-gray-300">{config?.AXIS_LABEL_RIGHT || 'PLUR'}</span>
            {showPercentages && (
              <span className="text-gray-500">
                {votesBPercentage.toFixed(0)}%
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
