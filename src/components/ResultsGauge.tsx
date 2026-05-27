'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface ResultsGaugeProps {
  votesPlur: number;
  votesNotSo: number;
  totalVotes: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function ResultsGauge({
  votesPlur,
  votesNotSo,
  totalVotes,
  className,
  size = 'md',
}: ResultsGaugeProps) {
  const plurPercentage = totalVotes > 0 ? (votesPlur / totalVotes) * 100 : 0;
  const notSoPercentage = totalVotes > 0 ? (votesNotSo / totalVotes) * 100 : 0;
  
  // Convert percentage to degrees (0-180 for semicircle)
  // 0% Not-So = 0°, 50/50 = 90°, 100% PLUR = 180°
  const plurDegrees = (plurPercentage / 100) * 180;
  const notSoDegrees = (notSoPercentage / 100) * 180;

  const sizeClasses = {
    sm: { size: 120, stroke: 8, fontSize: 'text-xs' },
    md: { size: 160, stroke: 12, fontSize: 'text-sm' },
    lg: { size: 200, stroke: 16, fontSize: 'text-base' },
  };

  const { size: gaugeSize, stroke, fontSize } = sizeClasses[size];
  const radius = (gaugeSize - stroke) / 2;
  const circumference = radius * Math.PI;

  // Calculate stroke dash for PLUR arc (right half)
  const plurStrokeDash = (plurDegrees / 180) * circumference;
  
  // Calculate stroke dash for Not-So arc (left half)
  const notSoStrokeDash = (notSoDegrees / 180) * circumference;

  return (
    <div className={cn('flex flex-col items-center space-y-4', className)}>
      {/* Gauge SVG */}
      <div className="relative">
        <svg
          width={gaugeSize}
          height={gaugeSize / 2 + 20}
          className="overflow-visible"
          aria-hidden="true"
        >
          {/* Background arc */}
          <path
            d={`M ${stroke / 2} ${gaugeSize / 2} A ${radius} ${radius} 0 0 1 ${gaugeSize - stroke / 2} ${gaugeSize / 2}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={stroke}
            className="text-border"
          />
          
          {/* Not-So arc (left side) */}
          {notSoPercentage > 0 && (
            <path
              d={`M ${gaugeSize / 2} ${gaugeSize / 2} A ${radius} ${radius} 0 0 0 ${gaugeSize / 2 - radius} ${gaugeSize / 2}`}
              fill="none"
              stroke="#ef4444"
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={`${notSoStrokeDash} ${circumference}`}
              strokeDashoffset={0}
              className="transition-all duration-500 ease-out"
            />
          )}
          
          {/* PLUR arc (right side) */}
          {plurPercentage > 0 && (
            <path
              d={`M ${gaugeSize / 2} ${gaugeSize / 2} A ${radius} ${radius} 0 0 1 ${gaugeSize / 2 + radius} ${gaugeSize / 2}`}
              fill="none"
              stroke="#ff0080"
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={`${plurStrokeDash} ${circumference}`}
              strokeDashoffset={0}
              className="transition-all duration-500 ease-out"
            />
          )}
          
          {/* Center dot */}
          <circle
            cx={gaugeSize / 2}
            cy={gaugeSize / 2}
            r={stroke / 2}
            fill="currentColor"
            className="text-textPrimary"
          />
        </svg>
        
        {/* Center text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className={cn('font-bold text-textPrimary', fontSize)}>
              {totalVotes}
            </div>
            <div className="text-xs text-textTertiary">votes</div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex justify-between w-full max-w-xs">
        <div className="flex flex-col items-center space-y-1">
          <div className="w-3 h-3 rounded-full bg-notSoRed" />
          <div className={cn('text-textSecondary font-medium', fontSize)}>
            {notSoPercentage.toFixed(0)}%
          </div>
          <div className="text-xs text-textTertiary">Not-So</div>
        </div>
        
        <div className="flex flex-col items-center space-y-1">
          <div className="w-3 h-3 rounded-full bg-plurPink" />
          <div className={cn('text-textSecondary font-medium', fontSize)}>
            {plurPercentage.toFixed(0)}%
          </div>
          <div className="text-xs text-textTertiary">PLUR</div>
        </div>
      </div>
    </div>
  );
}
