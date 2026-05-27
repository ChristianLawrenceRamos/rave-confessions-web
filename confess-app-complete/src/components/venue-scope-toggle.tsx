import React from 'react';
import { Music, MapPin } from 'lucide-react';

interface VenueScopeToggleProps {
  activeScope: 'inside' | 'outside';
  onScopeChange: (scope: 'inside' | 'outside') => void;
}

export function VenueScopeToggle({ activeScope, onScopeChange }: VenueScopeToggleProps) {
  return (
    <div className="px-4 py-3 border-b border-border">
      <div className="flex gap-2">
        <button
          onClick={() => onScopeChange('inside')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all ${
            activeScope === 'inside'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
          }`}
        >
          <Music className="h-4 w-4" />
          <span>Inside the Venue</span>
        </button>
        <button
          onClick={() => onScopeChange('outside')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all ${
            activeScope === 'outside'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
          }`}
        >
          <MapPin className="h-4 w-4" />
          <span>Outside the Venue</span>
        </button>
      </div>
    </div>
  );
}
