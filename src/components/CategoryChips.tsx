'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/primitives/Button';
import { CATEGORIES, Category } from '@/lib/types';

interface CategoryChipsProps {
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
  className?: string;
}

export function CategoryChips({ selectedCategory, onCategoryChange, className }: CategoryChipsProps) {
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {CATEGORIES.map((category) => (
        <Button
          key={category}
          variant={selectedCategory === category ? 'default' : 'outline'}
          size="sm"
          onClick={() => onCategoryChange(category)}
          className={cn(
            'rounded-full px-4 py-2 text-sm font-medium transition-all duration-200',
            selectedCategory === category
              ? 'bg-pink-500 text-white shadow-md'
              : 'bg-white/5 text-gray-300 border-gray-600 hover:bg-white/10 hover:text-white hover:border-gray-500'
          )}
        >
          {category}
        </Button>
      ))}
    </div>
  );
}

// Component for horizontal scrolling on mobile
export function CategoryChipsScrollable({ selectedCategory, onCategoryChange, className }: CategoryChipsProps) {
  return (
    <div className={cn('overflow-x-auto pb-2', className)}>
      <div className="flex gap-2 min-w-max px-1">
        {CATEGORIES.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'default' : 'outline'}
            size="sm"
            onClick={() => onCategoryChange(category)}
            className={cn(
              'rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 whitespace-nowrap',
              selectedCategory === category
                ? 'bg-pink-500 text-white shadow-md'
                : 'bg-white/5 text-gray-300 border-gray-600 hover:bg-white/10 hover:text-white hover:border-gray-500'
            )}
          >
            {category}
          </Button>
        ))}
      </div>
    </div>
  );
}

// Compact version for smaller spaces
export function CategoryChipsCompact({ selectedCategory, onCategoryChange, className }: CategoryChipsProps) {
  return (
    <div className={cn('flex flex-wrap gap-1', className)}>
      {CATEGORIES.map((category) => (
        <Button
          key={category}
          variant={selectedCategory === category ? 'default' : 'outline'}
          size="sm"
          onClick={() => onCategoryChange(category)}
          className={cn(
            'rounded-full px-3 py-1 text-xs font-medium transition-all duration-200',
            selectedCategory === category
              ? 'bg-pink-500 text-white shadow-md'
              : 'bg-white/5 text-gray-300 border-gray-600 hover:bg-white/10 hover:text-white hover:border-gray-500'
          )}
        >
          {category}
        </Button>
      ))}
    </div>
  );
}
