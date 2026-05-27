import React from 'react';
import { ConfessionCard } from '../components/confess/ConfessionCard';
import { useConfessions } from '../hooks/useConfessions';
import { useStreaks } from '../hooks/useStreaks';

export function Daily() {
  const { confessions, like, dislike, report, keepAutoConfession, deleteConfession } = useConfessions();
  const { streaks, hasPostedToday } = useStreaks();

  const dailyConfessions = confessions.filter(conf => conf.isDaily);

  const handleKeepAutoConfession = async (id: string) => {
    await keepAutoConfession(id);
    alert('Kept. Poop streak +1 💩');
  };

  const handleDeleteConfession = async (id: string) => {
    await deleteConfession(id);
    alert('Deleted.');
  };

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Daily Banner */}
      <div className="bg-gradient-to-r from-brand/10 to-brand/5 border border-brand/20 rounded-2xl p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-text-primary mb-2">
              Today's Daily Confession
            </h2>
            <p className="text-text-secondary mb-3">
              Share what you learned or experienced today.
            </p>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-text-secondary">Daily streak:</span>
                <span className="flex items-center space-x-1 bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-sm font-medium">
                  🔥 {streaks.dailyStreak}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-text-secondary">Credits:</span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-medium">
                  {streaks.credits} available
                </span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-text-secondary mb-1">Status</div>
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${
              hasPostedToday() 
                ? 'bg-green-100 text-green-800' 
                : 'bg-orange-100 text-orange-800'
            }`}>
              {hasPostedToday() ? '✅ Completed' : '⏰ Due today'}
            </div>
          </div>
        </div>
      </div>

      {/* Daily Confessions */}
      <div className="space-y-4">
        {dailyConfessions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-text-secondary mb-4">No daily confessions yet.</p>
            <p className="text-sm text-text-tertiary">
              Complete your daily confession to unlock 2 extra posts today!
            </p>
          </div>
        ) : (
          dailyConfessions.map((confession) => (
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
