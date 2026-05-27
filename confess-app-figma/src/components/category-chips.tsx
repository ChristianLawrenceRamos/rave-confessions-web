import React from 'react';
import { ScrollArea } from './ui/scroll-area';
import { Button } from './ui/button';

interface CategoryChipsProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryChips({ categories, activeCategory, onCategoryChange }: CategoryChipsProps) {
  return (
    <div className="border-b border-border px-4 py-3">
      <ScrollArea>
        <div className="flex gap-2 pb-1">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              size="sm"
              className={`rounded-full whitespace-nowrap flex-shrink-0 ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-transparent border-border hover:bg-muted'
              }`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}