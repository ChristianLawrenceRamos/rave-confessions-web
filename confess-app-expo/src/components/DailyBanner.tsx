import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import StreakPill from './StreakPill';
import { useTime } from '../hooks/useTime';

interface DailyBannerProps {
  streak: number;
  credits: number;
  hasPostedToday: boolean;
  onPostDaily?: () => void;
  className?: string;
}

export default function DailyBanner({ 
  streak, 
  credits, 
  hasPostedToday, 
  onPostDaily,
  className 
}: DailyBannerProps) {
  const { isDemonActive } = useTime();

  const getDailyPrompt = () => {
    const prompts = [
      "I confess… today I learned that…",
      "I confess… what surprised me today was…",
      "I confess… I'm grateful for…",
      "I confess… what I'm struggling with is…",
      "I confess… my biggest win today was…",
    ];
    
    const today = new Date().getDate();
    return prompts[today % prompts.length];
  };

  return (
    <View className={`p-4 border rounded-xl ${className || ''} ${
      isDemonActive 
        ? 'bg-white/5 border-white/10' 
        : 'bg-surface border-stroke'
    }`}>
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center space-x-2">
          <Ionicons 
            name="flame" 
            size={20} 
            color={isDemonActive ? '#F59E0B' : '#F59E0B'} 
          />
          <Text className={`text-lg font-semibold ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
            Daily Confession
          </Text>
        </View>
        
        <StreakPill type="daily" value={streak} />
      </View>

      <Text className={`text-sm mb-3 ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
        {getDailyPrompt()}
      </Text>

      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center space-x-4">
          <View className="flex-row items-center space-x-1">
            <Ionicons 
              name="checkmark-circle-outline" 
              size={16} 
              color={hasPostedToday ? '#16A34A' : '#9CA3AF'} 
            />
            <Text className={`text-sm ${hasPostedToday ? 'text-success' : isDemonActive ? 'text-text-tertiary' : 'text-text-tertiary'}`}>
              {hasPostedToday ? 'Completed' : 'Due today'}
            </Text>
          </View>

          <View className="flex-row items-center space-x-1">
            <Ionicons 
              name="flash-outline" 
              size={16} 
              color={isDemonActive ? '#F59E0B' : '#F59E0B'} 
            />
            <Text className={`text-sm ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
              {credits} credits
            </Text>
          </View>
        </View>

        {!hasPostedToday && (
          <TouchableOpacity
            onPress={onPostDaily}
            className={`px-4 py-2 rounded-lg ${
              isDemonActive ? 'bg-brand/20' : 'bg-brand'
            }`}
          >
            <Text className="text-white text-sm font-medium">Confess Now</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
