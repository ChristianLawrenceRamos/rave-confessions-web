import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface StreakPillProps {
  type: 'daily' | 'poop';
  value: number;
  className?: string;
}

export default function StreakPill({ type, value, className }: StreakPillProps) {
  const getIcon = () => {
    if (type === 'daily') {
      return 'flame';
    } else {
      return 'water'; // Poop icon alternative
    }
  };

  const getColor = () => {
    if (type === 'daily') {
      return '#F59E0B'; // Orange for fire
    } else {
      return '#F59E0B'; // Brown for poop
    }
  };

  const getEmoji = () => {
    if (type === 'daily') {
      return '🔥';
    } else {
      return '💩';
    }
  };

  return (
    <View className={`flex-row items-center px-3 py-1 rounded-full bg-brand/10 ${className || ''}`}>
      <Text className="text-sm mr-1">{getEmoji()}</Text>
      <Text className="text-sm font-semibold text-brand">{value}</Text>
    </View>
  );
}
