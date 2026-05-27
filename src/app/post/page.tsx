'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Layout } from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/primitives/Card';
import { Button } from '@/components/primitives/Button';
import { TextArea } from '@/components/primitives/TextArea';

export default function PostPage() {
  const router = useRouter();
  const [confession, setConfession] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const maxLength = 1000;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!confession.trim()) {
      setError('Please write your confession before submitting.');
      return;
    }

    if (confession.length > maxLength) {
      setError('Confession is too long. Please keep it under 1000 characters.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // In real app, make API call here
      // const response = await fetch('/api/confessions', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ text: confession.trim() }),
      // });
      
      // if (!response.ok) {
      //   throw new Error('Failed to submit confession');
      // }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Success - redirect to home page
      router.push('/?submitted=true');
    } catch (err) {
      setError('Failed to submit your confession. Please try again.');
      console.error('Submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="text-4xl mb-4">🎭</div>
          <h1 className="text-3xl font-bold gradient-text">
            Share Your Confession
          </h1>
          <p className="text-textSecondary">
            Tell us about your rave experience. Be honest, be anonymous, be PLUR.
          </p>
        </div>

        {/* Guidelines */}
        <Card variant="outlined" className="border-plurPink/30 bg-plurPinkTransparent">
          <CardContent className="p-4">
            <h3 className="font-semibold text-plurPink mb-2">Community Guidelines</h3>
            <ul className="text-sm text-textSecondary space-y-1">
              <li>• Keep it anonymous - no names, handles, or personal info</li>
              <li>• Share real experiences from raves, festivals, or events</li>
              <li>• Be honest about what happened</li>
              <li>• Remember: Peace, Love, Unity, Respect</li>
            </ul>
          </CardContent>
        </Card>

        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle>Your Rave Confession</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <TextArea
                label="Confession"
                placeholder="Share your rave experience... What happened? How did it make you feel? What did you learn?"
                value={confession}
                onChange={(e) => setConfession(e.target.value)}
                maxLength={maxLength}
                showCounter={true}
                error={error}
                helperText="Be honest and authentic. The community will vote on whether your confession is PLUR or Not-So-PLUR."
                className="min-h-[200px]"
              />

              <div className="flex space-x-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  disabled={isSubmitting}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="plur"
                  disabled={isSubmitting || !confession.trim()}
                  loading={isSubmitting}
                  className="flex-1"
                >
                  Submit Confession
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Privacy Note */}
        <Card variant="outlined">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <span className="text-lg">🔒</span>
              <div className="text-sm text-textSecondary">
                <p className="font-medium text-textPrimary mb-1">Your privacy is protected</p>
                <p>
                  All confessions are completely anonymous. We don&apos;t store any personal information 
                  with your submission. Your confession will be shared publicly but your identity 
                  will never be revealed.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
