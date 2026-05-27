import React, { useState } from 'react';
import { SlidersHorizontal, TrendingUp, Clock, Calendar as CalendarIcon } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyFilters: (filters: FilterOptions) => void;
  currentFilters: FilterOptions;
}

export interface FilterOptions {
  sortBy: 'newest' | 'popular' | 'most-reacted';
  scope: 'inside' | 'outside' | 'both';
  categories: string[];
  dateRange: 'today' | 'week' | 'month' | 'all';
}

const categories = [
  'Raves & Concerts',
  'Relationships',
  'Work',
  'School',
  'Family',
  'Roommates',
  'Overthinking',
  'Mental Health',
  'Gaming & Sports',
  'Travel',
  'Food',
  'Nightlife',
  'Random',
];

export function FilterModal({ isOpen, onClose, onApplyFilters, currentFilters }: FilterModalProps) {
  const [filters, setFilters] = useState<FilterOptions>(currentFilters);

  const handleApply = () => {
    onApplyFilters(filters);
    onClose();
  };

  const handleReset = () => {
    const defaultFilters: FilterOptions = {
      sortBy: 'newest',
      scope: 'inside',
      categories: [],
      dateRange: 'all',
    };
    setFilters(defaultFilters);
  };

  const toggleCategory = (category: string) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category],
    }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <SlidersHorizontal className="h-5 w-5" />
            Filters
          </DialogTitle>
        </DialogHeader>

        <div className="overflow-y-auto flex-1 space-y-6 py-4">
          {/* Sort By */}
          <div>
            <h4 className="mb-3 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              Sort By
            </h4>
            <Tabs
              value={filters.sortBy}
              onValueChange={(value: any) => setFilters({ ...filters, sortBy: value })}
            >
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="newest" className="text-xs">
                  <Clock className="h-3 w-3 mr-1" />
                  Newest
                </TabsTrigger>
                <TabsTrigger value="popular" className="text-xs">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Popular
                </TabsTrigger>
                <TabsTrigger value="most-reacted" className="text-xs">
                  ❤️
                  Reacted
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <Separator />

          {/* Venue Scope */}
          <div>
            <h4 className="mb-3">Venue Scope</h4>
            <div className="flex gap-2">
              <Badge
                variant={filters.scope === 'inside' ? 'default' : 'outline'}
                className="cursor-pointer px-4 py-2"
                onClick={() => setFilters({ ...filters, scope: 'inside' })}
              >
                Inside
              </Badge>
              <Badge
                variant={filters.scope === 'outside' ? 'default' : 'outline'}
                className="cursor-pointer px-4 py-2"
                onClick={() => setFilters({ ...filters, scope: 'outside' })}
              >
                Outside
              </Badge>
              <Badge
                variant={filters.scope === 'both' ? 'default' : 'outline'}
                className="cursor-pointer px-4 py-2"
                onClick={() => setFilters({ ...filters, scope: 'both' })}
              >
                Both
              </Badge>
            </div>
          </div>

          <Separator />

          {/* Date Range */}
          <div>
            <h4 className="mb-3 flex items-center gap-2">
              <CalendarIcon className="h-4 w-4 text-muted-foreground" />
              Date Range
            </h4>
            <div className="flex flex-wrap gap-2">
              {(['today', 'week', 'month', 'all'] as const).map((range) => (
                <Badge
                  key={range}
                  variant={filters.dateRange === range ? 'default' : 'outline'}
                  className="cursor-pointer px-4 py-2"
                  onClick={() => setFilters({ ...filters, dateRange: range })}
                >
                  {range === 'today' ? 'Today' : 
                   range === 'week' ? 'This Week' : 
                   range === 'month' ? 'This Month' : 'All Time'}
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          {/* Categories */}
          <div>
            <h4 className="mb-3">
              Categories
              {filters.categories.length > 0 && (
                <span className="ml-2 text-xs text-muted-foreground">
                  ({filters.categories.length} selected)
                </span>
              )}
            </h4>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={filters.categories.includes(category) ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => toggleCategory(category)}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter className="flex-row gap-2">
          <Button variant="outline" onClick={handleReset} className="flex-1">
            Reset
          </Button>
          <Button onClick={handleApply} className="flex-1">
            Apply Filters
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
