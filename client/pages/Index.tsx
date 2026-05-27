import React, { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { CategoryChips } from '../components/confess/CategoryChips';
import { ConfessionCard } from '../components/confess/ConfessionCard';
import { useConfessions } from '../hooks/useConfessions';
import { useStreaks } from '../hooks/useStreaks';
import type { Category } from '../components/confess/CategoryChips';

export function Index() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [viewMode, setViewMode] = useState<'cards' | 'list'>('cards');
  const { confessions, like, dislike, report, keepAutoConfession, deleteConfession } = useConfessions();
  const { streaks } = useStreaks();

  const filteredConfessions = confessions.filter(conf => 
    selectedCategory === 'All' || conf.category === selectedCategory
  );

  const handleKeepAutoConfession = async (id: string) => {
    await keepAutoConfession(id);
    // In a real app, this would trigger a toast
    alert('Kept. Poop streak +1 💩');
  };

  const handleDeleteConfession = async (id: string) => {
    await deleteConfession(id);
    // In a real app, this would trigger a toast
    alert('Deleted.');
  };

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Top Filters */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <button className="touch-target flex items-center space-x-2 px-4 py-2 rounded-lg border border-stroke bg-surface hover:bg-stroke/50 transition-colors">
            <Search className="h-4 w-4 text-text-secondary" />
            <span className="text-sm text-text-secondary">Search</span>
          </button>
          
          <button className="touch-target flex items-center space-x-2 px-4 py-2 rounded-lg border border-stroke bg-surface hover:bg-stroke/50 transition-colors">
            <SlidersHorizontal className="h-4 w-4 text-text-secondary" />
            <span className="text-sm text-text-secondary">Filter</span>
          </button>
        </div>

        {/* View Toggle */}
        <div className="flex bg-stroke rounded-lg p-1">
          <button
            onClick={() => setViewMode('cards')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'cards'
                ? 'bg-surface text-text-primary shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Cards
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'list'
                ? 'bg-surface text-text-primary shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            List
          </button>
        </div>
      </div>

      {/* Category Chips */}
      <div className="mb-6">
        <CategoryChips
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </div>

      {/* Confessions */}
      <div className="space-y-4">
        {filteredConfessions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-text-secondary">No confessions found.</p>
          </div>
        ) : (
          filteredConfessions.map((confession) => (
            <ConfessionCard
              key={confession.id}
              confession={confession}
              onLike={like}
              onDislike={dislike}
              onFlag={report}
              onKeepAutoConfession={handleKeepAutoConfession}
              onDeleteConfession={handleDeleteConfession}
              isAuthor={confession.ownerId === 'user_1'}
              showPoopBadge={streaks.showPoopBadge}
              poopStreak={streaks.poopStreak}
            />
          ))
        )}
      </div>
    </div>
  );
}
