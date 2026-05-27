import React from 'react';

export type Category = 
  | "All"
  | "Raves & Concerts"
  | "College & Campus"
  | "Work"
  | "Relationships"
  | "Family"
  | "Roommates"
  | "Overthinking"
  | "Mental Health"
  | "Gaming & Sports"
  | "Travel"
  | "Food"
  | "Nightlife"
  | "Random";

const CATEGORIES: Category[] = [
  "All",
  "Raves & Concerts",
  "College & Campus",
  "Work",
  "Relationships",
  "Family",
  "Roommates",
  "Overthinking",
  "Mental Health",
  "Gaming & Sports",
  "Travel",
  "Food",
  "Nightlife",
  "Random"
];

interface CategoryChipsProps {
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
  className?: string;
}

export function CategoryChips({ selectedCategory, onCategoryChange, className }: CategoryChipsProps) {
  return (
    <div className={`flex flex-wrap gap-2 ${className || ''}`}>
      {CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`category-chip ${
            selectedCategory === category ? 'active' : ''
          }`}
          aria-pressed={selectedCategory === category}
          aria-label={`Filter by ${category}`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

interface CategoryChipsScrollableProps {
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
  className?: string;
}

export function CategoryChipsScrollable({ selectedCategory, onCategoryChange, className }: CategoryChipsScrollableProps) {
  return (
    <div className={`overflow-x-auto scrollbar-hide ${className || ''}`}>
      <div className="flex gap-2 pb-2 min-w-max">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`category-chip whitespace-nowrap ${
              selectedCategory === category ? 'active' : ''
            }`}
            aria-pressed={selectedCategory === category}
            aria-label={`Filter by ${category}`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
