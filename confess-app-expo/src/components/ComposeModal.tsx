import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

// Import components
import VoiceRecorder from './VoiceRecorder';
import CategoryChips from './CategoryChips';
import VenueScopeToggle from './VenueScopeToggle';
import { Button } from './ui/button';

// Import hooks
import { useStreaks } from '../hooks/useStreaks';
import { useTime } from '../hooks/useTime';

// Import types
import { ComposeModalProps, Category, PostConfessionData } from '../types';

export default function ComposeModal({ 
  isVisible, 
  onClose, 
  mode, 
  onSubmit 
}: ComposeModalProps) {
  const { canPostNormal, useCredit, incrementDailyOnPost } = useStreaks();
  const { isDemonActive } = useTime();
  
  const [text, setText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('Random');
  const [venueScope, setVenueScope] = useState<'inside' | 'outside'>('inside');
  const [audioUri, setAudioUri] = useState<string | null>(null);
  const [audioEffect, setAudioEffect] = useState<'none' | 'pitch_up' | 'reverb' | 'echo'>('none');
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const canPost = () => {
    if (mode === 'demon') {
      return isDemonActive; // Unlimited during demon hours
    } else if (mode === 'daily') {
      return true; // Daily posts are always allowed
    } else {
      return canPostNormal; // Normal posts have limits
    }
  };

  const handleSubmit = async () => {
    if (!text.trim()) {
      Alert.alert('Error', 'Please enter a confession');
      return;
    }

    if (!canPost()) {
      Alert.alert('Error', 'You have reached your posting limit for today');
      return;
    }

    setIsSubmitting(true);

    try {
      const data: PostConfessionData = {
        text: text.trim(),
        category: selectedCategory,
        mode,
        scope: venueScope,
        audioUri: audioUri || undefined,
        audioEffect,
      };

      await onSubmit(data);

      // Update streaks
      if (mode === 'daily') {
        incrementDailyOnPost();
      } else if (mode === 'normal') {
        useCredit();
      }

      // Reset form
      setText('');
      setSelectedCategory('Random');
      setVenueScope('inside');
      setAudioUri(null);
      setAudioEffect('none');
      
      onClose();
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to submit confession');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setText('');
    setSelectedCategory('Random');
    setVenueScope('inside');
    setAudioUri(null);
    setAudioEffect('none');
    onClose();
  };

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleClose}
    >
      <SafeAreaView className={`flex-1 ${isDemonActive ? 'demon-theme' : 'bg-bg'}`}>
        {/* Header */}
        <View className="flex-row items-center justify-between p-4 border-b border-stroke">
          <TouchableOpacity onPress={handleClose}>
            <Text className={`text-base ${isDemonActive ? 'text-white' : 'text-brand'}`}>
              Cancel
            </Text>
          </TouchableOpacity>
          
          <Text className={`text-lg font-semibold ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
            {getTitle()}
          </Text>
          
          <Button
            onPress={handleSubmit}
            disabled={!canPost() || isSubmitting}
            size="sm"
            className="px-4"
          >
            Post
          </Button>
        </View>

        <ScrollView className="flex-1 p-4">
          {/* Category Selection */}
          <View className="mb-4">
            <Text className={`text-base font-medium mb-2 ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
              Category
            </Text>
            <CategoryChips
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </View>

          {/* Venue Scope */}
          <View className="mb-4">
            <Text className={`text-base font-medium mb-2 ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
              Scope
            </Text>
            <VenueScopeToggle
              scope={venueScope}
              onScopeChange={setVenueScope}
            />
          </View>

          {/* Text Input */}
          <View className="mb-4">
            <Text className={`text-base font-medium mb-2 ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
              Your Confession
            </Text>
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder={getPlaceholder()}
              placeholderTextColor={isDemonActive ? '#9CA3AF' : '#9CA3AF'}
              multiline
              numberOfLines={6}
              maxLength={500}
              className={`p-4 border border-stroke rounded-xl text-base ${
                isDemonActive 
                  ? 'bg-white/5 border-white/10 text-white' 
                  : 'bg-surface text-text-primary'
              }`}
              textAlignVertical="top"
            />
            <Text className={`text-xs mt-1 text-right ${isDemonActive ? 'text-text-tertiary' : 'text-text-tertiary'}`}>
              {text.length}/500
            </Text>
          </View>

          {/* Voice Recording */}
          <View className="mb-4">
            <Text className={`text-base font-medium mb-2 ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
              Add Voice (Optional)
            </Text>
            <VoiceRecorder
              onRecorded={setAudioUri}
              onError={(error) => Alert.alert('Recording Error', error)}
            />
          </View>

          {/* Audio Effects */}
          {audioUri && (
            <View className="mb-4">
              <Text className={`text-base font-medium mb-2 ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
                Audio Effect
              </Text>
              <View className="flex-row flex-wrap space-x-2">
                {['none', 'pitch_up', 'reverb', 'echo'].map((effect) => (
                  <TouchableOpacity
                    key={effect}
                    onPress={() => setAudioEffect(effect as any)}
                    className={`px-3 py-2 rounded-lg border ${
                      audioEffect === effect
                        ? 'bg-brand border-brand'
                        : isDemonActive
                        ? 'border-white/20 bg-white/5'
                        : 'border-stroke bg-surface'
                    }`}
                  >
                    <Text 
                      className={`text-sm ${
                        audioEffect === effect
                          ? 'text-white'
                          : isDemonActive
                          ? 'text-text-tertiary'
                          : 'text-text-secondary'
                      }`}
                    >
                      {effect === 'none' ? 'Normal' : effect.replace('_', ' ')}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Posting Info */}
          <View className={`p-3 rounded-lg ${isDemonActive ? 'bg-white/5' : 'bg-stroke/50'}`}>
            <Text className={`text-sm ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
              {mode === 'demon' 
                ? 'Unlimited posts during Demon Hours (3-4 AM)'
                : mode === 'daily'
                ? 'Daily confession grants +2 credits for today'
                : 'You have limited posts per day. Complete your daily confession for more credits.'
              }
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}
