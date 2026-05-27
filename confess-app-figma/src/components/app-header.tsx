import React from 'react';
import { Search, Filter, Archive } from 'lucide-react';
import { Button } from './ui/button';

interface AppHeaderProps {
  onSearchClick?: () => void;
  onFilterClick?: () => void;
  onArchiveClick?: () => void;
}

export function AppHeader({ onSearchClick, onFilterClick, onArchiveClick }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-md mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg">🎭</span>
            <h1 className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              confess
            </h1>
          </div>
          <div className="flex items-center gap-1">
            <Button 
              variant="ghost" 
              size="sm"
              className="h-8 w-8 p-0"
              onClick={onSearchClick}
            >
              <Search className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="h-8 w-8 p-0"
              onClick={onFilterClick}
            >
              <Filter className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="h-8 w-8 p-0"
              onClick={onArchiveClick}
            >
              <Archive className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
