import React, { useState } from 'react';
import { X, Plus, Mic, Volume2 } from 'lucide-react';
import { CategoryChips } from './CategoryChips';
import { VoiceRecorder } from './VoiceRecorder';
import { VoicePlayer } from './VoicePlayer';
import { validateConfession } from '../../lib/moderation';
import { getAutoConfession, getAutoConfessionToast } from '../../lib/autoconfession';
import { shouldAutoConfess } from '../../lib/demon';
import { useTime } from '../../hooks/useTime';
import { uploadAudio } from '../../lib/uploadAudio';
import { supabase } from '../../lib/supabase';
import type { Category, PostConfessionData } from '../../hooks/useConfessions';

interface ComposeSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: PostConfessionData) => Promise<void>;
  mode: 'normal' | 'daily' | 'demon';
  className?: string;
}

export function ComposeSheet({ isOpen, onClose, onSubmit, mode, className }: ComposeSheetProps) {
  const [text, setText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('Random');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [selectedEffect, setSelectedEffect] = useState<'none' | 'pitch_up' | 'reverb' | 'echo'>('none');
  const { timezone } = useTime();

  const getPlaceholder = () => {
    switch (mode) {
      case 'daily':
        return "I confess… today I learned that…";
      case 'demon':
        return "I confess… what kept me awake tonight is…";
      default:
        return "I confess…";
    }
  };

  const getTitle = () => {
    switch (mode) {
      case 'daily':
        return "Daily Confession";
      case 'demon':
        return "Demon Hours Confession";
      default:
        return "New Confession";
    }
  };

  const handleAudioRecorded = (uri: string) => {
    setAudioUrl(uri);
    // Convert the blob URL to a Blob for upload
    fetch(uri)
      .then(res => res.blob())
      .then(blob => setAudioBlob(blob))
      .catch(err => console.error('Error converting audio:', err));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isSubmitting) return;

    setIsSubmitting(true);
    setError(null);

    try {
      // Get current user
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError || !user) {
        throw new Error('Please sign in to post confessions');
      }

      // Call moderation edge function
      const moderationResponse = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/moderate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`
        },
        body: JSON.stringify({
          text: text.trim(),
          mode,
          user_id: user.id
        })
      });

      const moderationResult = await moderationResponse.json();
      
      if (!moderationResponse.ok) {
        setError(moderationResult.error || 'Content blocked');
        return;
      }

      let finalText = moderationResult.text;
      let isAutoConfession = moderationResult.auto_confession;

      // Upload audio if present
      let audioUploadUrl = null;
      if (audioBlob) {
        try {
          const uploadResult = await uploadAudio(audioBlob, user.id);
          audioUploadUrl = uploadResult.url;
        } catch (uploadError) {
          console.error('Audio upload failed:', uploadError);
          setError('Failed to upload audio. Please try again.');
          return;
        }
      }

      // Create confession in database
      const confessionData = {
        user_id: user.id,
        text: finalText,
        category: selectedCategory,
        is_daily: mode === 'daily',
        is_demon: mode === 'demon',
        scope: 'inside' as const,
        audio_url: audioUploadUrl,
        audio_effect: selectedEffect,
        auto_confession: isAutoConfession
      };

      const { data: confession, error: insertError } = await supabase
        .from('confessions')
        .insert(confessionData)
        .select()
        .single();

      if (insertError) {
        throw new Error(`Failed to save confession: ${insertError.message}`);
      }

      // Update streaks if needed
      if (mode === 'daily') {
        // Update daily streak
        await supabase
          .from('streaks')
          .upsert({
            user_id: user.id,
            daily_streak: 1, // This should be calculated based on existing streak
            last_daily: new Date().toISOString().split('T')[0]
          });
      }

      // Show success message
      if (isAutoConfession) {
        alert(getAutoConfessionToast());
      } else {
        alert('Confession posted successfully!');
      }

      // Reset form
      setText('');
      setSelectedCategory('Random');
      setAudioUrl(null);
      setAudioBlob(null);
      setSelectedEffect('none');
      onClose();

      // Trigger refresh of confessions list
      window.dispatchEvent(new CustomEvent('confessionsUpdated'));

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit confession');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 z-50 ${className || ''}`}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Sheet */}
      <div className="absolute bottom-0 left-0 right-0 bg-surface rounded-t-2xl shadow-2xl animate-slide-up">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-text-primary">{getTitle()}</h2>
            <button
              onClick={onClose}
              className="touch-target text-text-secondary hover:text-text-primary transition-colors"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Category Selection */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-3">
                Category
              </label>
              <CategoryChips
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />
            </div>

            {/* Text Input */}
            <div>
              <label htmlFor="confession-text" className="block text-sm font-medium text-text-primary mb-3">
                Your confession
              </label>
              <textarea
                id="confession-text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={getPlaceholder()}
                className="w-full min-h-[120px] p-4 border border-stroke rounded-xl bg-surface text-text-primary placeholder-text-tertiary resize-none focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
                maxLength={1000}
                required
              />
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs text-text-tertiary">
                  {text.length}/1000 characters
                </span>
                {error && (
                  <span className="text-xs text-danger">{error}</span>
                )}
              </div>
            </div>

            {/* Voice Recording */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-3">
                Add voice (optional)
              </label>
              
              {!audioUrl ? (
                <VoiceRecorder onRecorded={handleAudioRecorded} />
              ) : (
                <div className="space-y-3">
                  <VoicePlayer uri={audioUrl} effect={selectedEffect} />
                  
                  {/* Audio Effect Selection */}
                  <div>
                    <label className="block text-xs font-medium text-text-secondary mb-2">
                      Audio Effect
                    </label>
                    <div className="flex gap-2">
                      {['none', 'pitch_up', 'reverb', 'echo'].map((effect) => (
                        <button
                          key={effect}
                          type="button"
                          onClick={() => setSelectedEffect(effect as any)}
                          className={`px-3 py-1 text-xs rounded-lg border transition-colors ${
                            selectedEffect === effect
                              ? 'bg-brand text-white border-brand'
                              : 'bg-surface border-stroke text-text-secondary hover:bg-stroke/50'
                          }`}
                        >
                          {effect === 'none' ? 'Normal' : effect.replace('_', ' ')}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <button
                    type="button"
                    onClick={() => {
                      setAudioUrl(null);
                      setAudioBlob(null);
                      setSelectedEffect('none');
                    }}
                    className="text-xs text-text-tertiary hover:text-text-primary transition-colors"
                  >
                    Remove audio
                  </button>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || text.trim().length < 3}
              className="w-full touch-target bg-brand text-white py-3 px-4 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-brand/90"
            >
              {isSubmitting ? 'Posting...' : 'Post Confession'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
