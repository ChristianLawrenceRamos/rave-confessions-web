import React from 'react';
import { useStreaks } from '../hooks/useStreaks';

export function Profile() {
  const { streaks, togglePoopBadge, updateSettings } = useStreaks();

  const handleDailyOptInChange = (value: boolean) => {
    updateSettings({ dailyOptIn: value });
  };

  const handleDemonOptInChange = (value: boolean) => {
    updateSettings({ demonOptIn: value });
  };

  const handlePoopBadgeToggle = () => {
    togglePoopBadge();
  };

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary mb-2">Profile</h1>
        <p className="text-text-secondary">Manage your confession settings and view your streaks.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {/* Daily Streak */}
        <div className="bg-surface border border-stroke rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary mb-1">Daily Streak</p>
              <p className="text-2xl font-bold text-text-primary">{streaks.dailyStreak}</p>
            </div>
            <div className="text-3xl">🔥</div>
          </div>
        </div>

        {/* Poop Streak */}
        <div className="bg-surface border border-stroke rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary mb-1">Poop Streak</p>
              <p className="text-2xl font-bold text-text-primary">{streaks.poopStreak}</p>
            </div>
            <div className="text-3xl">💩</div>
          </div>
        </div>

        {/* Available Posts */}
        <div className="bg-surface border border-stroke rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary mb-1">Posts Today</p>
              <p className="text-2xl font-bold text-text-primary">{streaks.credits}</p>
            </div>
            <div className="text-3xl">📝</div>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-text-primary">Settings</h2>

        {/* Daily Reminders */}
        <div className="bg-surface border border-stroke rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-medium text-text-primary">Daily Reminders</h3>
              <p className="text-sm text-text-secondary">Get reminded to post your daily confession</p>
            </div>
            <button
              onClick={() => handleDailyOptInChange(!streaks.dailyOptIn)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                streaks.dailyOptIn ? 'bg-brand' : 'bg-stroke'
              }`}
              aria-label="Toggle daily reminders"
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  streaks.dailyOptIn ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          
          {streaks.dailyOptIn && (
            <div className="space-y-2">
              <p className="text-sm text-text-secondary">Reminder window:</p>
              <div className="flex space-x-2">
                {['18-20', '20-22', '22-24'].map((window) => (
                  <button
                    key={window}
                    className="px-3 py-1 text-sm border border-stroke rounded-lg hover:bg-stroke/50 transition-colors"
                  >
                    {window}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Demon Hours */}
        <div className="bg-surface border border-stroke rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-text-primary">Demon Hours</h3>
              <p className="text-sm text-text-secondary">Opt-in to unlimited posting during 3-4 AM</p>
            </div>
            <button
              onClick={() => handleDemonOptInChange(!streaks.demonOptIn)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                streaks.demonOptIn ? 'bg-brand' : 'bg-stroke'
              }`}
              aria-label="Toggle demon hours"
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  streaks.demonOptIn ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Poop Badge */}
        <div className="bg-surface border border-stroke rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-text-primary">Show Poop Badge</h3>
              <p className="text-sm text-text-secondary">Display 💩 badge on your confessions</p>
            </div>
            <button
              onClick={handlePoopBadgeToggle}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                streaks.showPoopBadge ? 'bg-brand' : 'bg-stroke'
              }`}
              aria-label="Toggle poop badge"
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  streaks.showPoopBadge ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Account Info */}
      <div className="mt-8 bg-surface border border-stroke rounded-2xl p-6">
        <h3 className="font-medium text-text-primary mb-4">Account Information</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-text-secondary">User ID:</span>
            <span className="text-text-primary font-mono">user_1</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Timezone:</span>
            <span className="text-text-primary">Auto-detected</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Member since:</span>
            <span className="text-text-primary">Today</span>
          </div>
        </div>
      </div>
    </div>
  );
}
