import React from 'react';
import { Calendar, Search, SlidersHorizontal, User } from 'lucide-react';
import { useTime } from '../../hooks/useTime';

interface AppHeaderProps {
  className?: string;
}

export function AppHeader({ className }: AppHeaderProps) {
  const { demonStatus } = useTime();

  return (
    <header className={`sticky top-0 z-50 w-full border-b bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/60 transition-all duration-300 ${className || ''}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="text-2xl relative">🎭</div>
            <span className="text-xl font-bold gradient-text">confess</span>
          </div>

          {/* Right side icons */}
          <div className="flex items-center space-x-4">
            <button 
              className="touch-target rounded-md border border-stroke bg-surface hover:bg-stroke/50 transition-colors"
              aria-label="Calendar"
            >
              <Calendar className="h-5 w-5 text-text-secondary" />
            </button>
            
            <button 
              className="touch-target rounded-md border border-stroke bg-surface hover:bg-stroke/50 transition-colors"
              aria-label="Search"
            >
              <Search className="h-5 w-5 text-text-secondary" />
            </button>
            
            <button 
              className="touch-target rounded-md border border-stroke bg-surface hover:bg-stroke/50 transition-colors"
              aria-label="Filter"
            >
              <SlidersHorizontal className="h-5 w-5 text-text-secondary" />
            </button>
            
            <button 
              className="touch-target rounded-md border border-stroke bg-surface hover:bg-stroke/50 transition-colors"
              aria-label="Profile"
            >
              <User className="h-5 w-5 text-text-secondary" />
            </button>
          </div>
        </div>

        {/* Segmented Tabs */}
        <div className="border-t border-stroke/50 pb-4">
          <nav className="flex space-x-1 mt-4">
            <button className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-brand/10 text-brand">
              <span>All</span>
            </button>
            
            <button className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors text-text-secondary hover:text-text-primary hover:bg-surface">
              <span>Daily</span>
            </button>
            
            <button 
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                demonStatus.isActive 
                  ? 'text-text-primary bg-surface candle-flicker' 
                  : 'text-text-tertiary hover:text-text-secondary hover:bg-surface opacity-60'
              }`}
              disabled={!demonStatus.isActive}
              title={demonStatus.isActive ? 'Demon Hours Active' : 'Demon Hours inactive (3-4 AM local)'}
            >
              <span>🕯️</span>
              <span>Demon</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
