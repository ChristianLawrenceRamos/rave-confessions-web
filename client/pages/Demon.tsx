import React, { useState } from 'react';
import { ConfessionCard } from '../components/confess/ConfessionCard';
import { useConfessions } from '../hooks/useConfessions';
import { useTime } from '../hooks/useTime';
import { useStreaks } from '../hooks/useStreaks';

export function Demon() {
  const { confessions, like, dislike, report, keepAutoConfession, deleteConfession } = useConfessions();
  const { demonStatus, getDemonCountdownText } = useTime();
  const { streaks } = useStreaks();
  const [viewMode, setViewMode] = useState<'cards' | 'list'>('cards');

  const demonConfessions = confessions.filter(conf => conf.isDemonHour);

  const handleKeepAutoConfession = async (id: string) => {
    await keepAutoConfession(id);
    alert('Kept. Poop streak +1 💩');
  };

  const handleDeleteConfession = async (id: string) => {
    await deleteConfession(id);
    alert('Deleted.');
  };

  return (
    <div className={`min-h-screen ${demonStatus.isActive ? 'demon-theme' : ''}`}>
      {/* Demon Banner */}
      <div className={`sticky top-0 z-40 border-b backdrop-blur-sm ${
        demonStatus.isActive 
          ? 'bg-red-900/50 border-red-800/50' 
          : 'bg-surface/95 border-stroke'
      }`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`text-2xl ${demonStatus.isActive ? 'candle-flicker' : ''}`}>
                🕯️
              </div>
              <div>
                <h2 className="text-lg font-semibold">
                  Demon Hours
                </h2>
                <p className="text-sm opacity-75">
                  {demonStatus.isActive ? 'Unlimited confessions, 3–4 a.m.' : 'The hour has ended. See you tonight.'}
                </p>
              </div>
            </div>
            
            {demonStatus.isActive && demonStatus.timeRemaining && (
              <div className="text-right">
                <div className="text-sm opacity-75 mb-1">Time remaining</div>
                <div className="text-lg font-mono font-semibold">
                  {getDemonCountdownText()}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* View Toggle */}
        <div className="flex justify-end mb-6">
          <div className={`flex rounded-lg p-1 ${
            demonStatus.isActive ? 'bg-red-900/30' : 'bg-stroke'
          }`}>
            <button
              onClick={() => setViewMode('cards')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'cards'
                  ? demonStatus.isActive 
                    ? 'bg-red-800/50 text-white shadow-sm'
                    : 'bg-surface text-text-primary shadow-sm'
                  : 'opacity-75 hover:opacity-100'
              }`}
            >
              Cards
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'list'
                  ? demonStatus.isActive 
                    ? 'bg-red-800/50 text-white shadow-sm'
                    : 'bg-surface text-text-primary shadow-sm'
                  : 'opacity-75 hover:opacity-100'
              }`}
            >
              List
            </button>
          </div>
        </div>

        {/* Demon Confessions */}
        <div className="space-y-4">
          {demonConfessions.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4 opacity-50">🕯️</div>
              <p className="text-lg mb-2">
                {demonStatus.isActive ? 'No demon confessions yet.' : 'Demon Hours are inactive.'}
              </p>
              <p className="opacity-75">
                {demonStatus.isActive 
                  ? 'Be the first to confess during these witching hours...'
                  : 'Return between 3-4 AM local time for unlimited confessions.'
                }
              </p>
            </div>
          ) : (
            demonConfessions.map((confession) => (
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
                className={demonStatus.isActive ? 'demon-theme' : ''}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
