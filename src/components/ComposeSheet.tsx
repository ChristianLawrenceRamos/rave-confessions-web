'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader } from '@/components/primitives/Card';
import { Button } from '@/components/primitives/Button';
import { TextArea } from '@/components/primitives/TextArea';
import { CategoryChipsCompact } from '@/components/CategoryChips';
import { Category, PostMode } from '@/lib/types';
import { isDemonActive, getDemonPrompt } from '@/lib/demon';
import { getDailyPrompt } from '@/lib/daily';
import { getUserTimezone } from '@/lib/date';
import { validateConfession } from '@/lib/moderation';

interface ComposeSheetProps {
  isOpen: boolean;
  onClose: () => void;
  mode: PostMode;
  onSubmit: (payload: { text: string; category: string; tags?: { event?: string; place?: string }; mode: PostMode }) => Promise<void>;
  className?: string;
}

export function ComposeSheet({ isOpen, onClose, mode, onSubmit, className }: ComposeSheetProps) {
  const [text, setText] = useState('');
  const [category, setCategory] = useState<Category>('All');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [timezone] = useState(getUserTimezone());

  // Reset form when mode changes
  useEffect(() => {
    setText('');
    setCategory('All');
    setError(null);
  }, [mode, isOpen]);

  // Get placeholder text based on mode
  const getPlaceholder = () => {
    switch (mode) {
      case 'demon':
        return getDemonPrompt();
      case 'daily':
        return getDailyPrompt({ 
          id: 'temp', 
          dailyOptIn: true, 
          credits: 0, 
          normalPostsToday: 0, 
          streak: 0 
        } as any);
      default:
        return 'What\'s on your mind? Share your confession...';
    }
  };

  // Check if demon hours are active
  const demonActive = mode === 'demon' && isDemonActive(new Date(), timezone);

  const handleSubmit = async () => {
    // Validate text
    const validation = validateConfession(text);
    if (!validation.isValid) {
      setError(validation.error || 'Invalid confession');
      return;
    }

    // Check demon hours
    if (mode === 'demon' && !demonActive) {
      setError('Demon Hours are only active from 3-4 AM local time.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await onSubmit({
        text: text.trim(),
        category,
        mode
      });
      
      // Close sheet on success
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit confession');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getModeInfo = () => {
    switch (mode) {
      case 'demon':
        return {
          title: 'Demon Hours',
          icon: '🕯️',
          description: demonActive 
            ? 'Unlimited confessions during the witching hour (3-4 AM)'
            : 'Demon Hours return at 3 AM local time',
          canSubmit: demonActive
        };
      case 'daily':
        return {
          title: 'Daily Confession',
          icon: '✨',
          description: 'Share your daily reflection and unlock 2 extra confessions',
          canSubmit: true
        };
      default:
        return {
          title: 'Share Confession',
          icon: '💭',
          description: 'Share what\'s on your mind with the community',
          canSubmit: true
        };
    }
  };

  const modeInfo = getModeInfo();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <Card className={cn('w-full max-w-2xl max-h-[90vh] overflow-hidden', className)}>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{modeInfo.icon}</span>
              <div>
                <h2 className="text-xl font-semibold">{modeInfo.title}</h2>
                <p className="text-sm text-gray-400">{modeInfo.description}</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={onClose}
              disabled={isSubmitting}
            >
              ✕
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-6 overflow-y-auto">
          {/* Category Selection */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-300">Category</label>
            <CategoryChipsCompact
              selectedCategory={category}
              onCategoryChange={setCategory}
            />
          </div>

          {/* Text Input */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-300">Confession</label>
            <TextArea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={getPlaceholder()}
              className="min-h-[120px] resize-none"
              disabled={isSubmitting}
            />
            <div className="flex justify-between text-xs text-gray-400">
              <span>{text.length}/1000 characters</span>
              {error && <span className="text-red-400">{error}</span>}
            </div>
          </div>

          {/* Mode-specific info */}
          {mode === 'daily' && (
            <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <p className="text-sm text-blue-400">
                ✨ Complete your daily confession to unlock 2 extra confessions today!
              </p>
            </div>
          )}

          {mode === 'demon' && !demonActive && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
              <p className="text-sm text-red-400">
                🕯️ Demon Hours are only active from 3-4 AM local time.
              </p>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex space-x-3 pt-4">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!text.trim() || !modeInfo.canSubmit || isSubmitting}
              loading={isSubmitting}
              className="flex-1 bg-pink-500 hover:bg-pink-600 text-white"
            >
              {isSubmitting ? 'Posting...' : 'Post Confession'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
