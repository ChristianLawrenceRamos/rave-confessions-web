import React, { useState } from 'react';
import { Search, Clock, TrendingUp, MapPin, Hash, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader } from './ui/dialog';
import { Input } from './ui/input';
import { Badge } from './ui/badge';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSearch: (query: string) => void;
}

const popularVenues = [
  'EDC Las Vegas',
  'Beyond Wonderland',
  'Coachella',
  'Ultra Music Festival',
  'Tomorrowland',
];

const trendingConfessions = [
  'Lost my friends at the mainstage...',
  'Pretending to know every song',
  'Spent rent money on festival tickets',
];

const categories = [
  'Raves & Concerts',
  'Relationships',
  'Work',
  'School',
  'Overthinking',
  'Mental Health',
];

export function SearchModal({ isOpen, onClose, onSearch }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'EDC Vegas confessions',
    'First rave anxiety',
  ]);

  const handleSearch = (query: string) => {
    if (query.trim()) {
      setRecentSearches(prev => [query, ...prev.slice(0, 4)]);
      onSearch(query);
      onClose();
    }
  };

  const handleQuickSearch = (query: string) => {
    setSearchQuery(query);
    handleSearch(query);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-0 gap-0 max-h-[90vh] overflow-hidden">
        <DialogHeader className="p-4 pb-3 border-b">
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search confessions, venues, categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
              className="border-0 focus-visible:ring-0 px-0"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="p-1 hover:bg-muted rounded-full"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </DialogHeader>

        <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div className="p-4 border-b">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm">Recent Searches</h4>
                <button
                  onClick={() => setRecentSearches([])}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  Clear
                </button>
              </div>
              <div className="space-y-2">
                {recentSearches.map((search, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuickSearch(search)}
                    className="flex items-center gap-2 w-full text-left p-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{search}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Popular Venues */}
          <div className="p-4 border-b">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <h4 className="text-sm">Popular Venues</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {popularVenues.map((venue) => (
                <Badge
                  key={venue}
                  variant="outline"
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                  onClick={() => handleQuickSearch(venue)}
                >
                  {venue}
                </Badge>
              ))}
            </div>
          </div>

          {/* Trending Confessions */}
          <div className="p-4 border-b">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              <h4 className="text-sm">Trending</h4>
            </div>
            <div className="space-y-2">
              {trendingConfessions.map((confession, i) => (
                <button
                  key={i}
                  onClick={() => handleQuickSearch(confession)}
                  className="flex items-start gap-2 w-full text-left p-2 rounded-lg hover:bg-muted transition-colors"
                >
                  <span className="text-primary">🔥</span>
                  <span className="text-sm line-clamp-1">{confession}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Hash className="h-4 w-4 text-muted-foreground" />
              <h4 className="text-sm">Categories</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant="secondary"
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                  onClick={() => handleQuickSearch(category)}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
