import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { useTime } from '../hooks/useTime';

interface VenueScopeToggleProps {
  scope: 'inside' | 'outside';
  onScopeChange: (scope: 'inside' | 'outside') => void;
  className?: string;
}

export default function VenueScopeToggle({ 
  scope, 
  onScopeChange, 
  className 
}: VenueScopeToggleProps) {
  const { isDemonActive } = useTime();

  return (
    <View className={`flex-row bg-surface rounded-xl p-1 ${className || ''} ${
      isDemonActive ? 'bg-white/10' : 'bg-stroke/50'
    }`}>
      <TouchableOpacity
        onPress={() => onScopeChange('inside')}
        className={`flex-1 py-2 px-4 rounded-lg ${
          scope === 'inside'
            ? isDemonActive
              ? 'bg-white/20'
              : 'bg-brand'
            : 'bg-transparent'
        }`}
      >
        <Text 
          className={`text-sm font-medium text-center ${
            scope === 'inside'
              ? isDemonActive
                ? 'text-white'
                : 'text-white'
              : isDemonActive
              ? 'text-text-tertiary'
              : 'text-text-secondary'
          }`}
        >
          Inside the Venue
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => onScopeChange('outside')}
        className={`flex-1 py-2 px-4 rounded-lg ${
          scope === 'outside'
            ? isDemonActive
              ? 'bg-white/20'
              : 'bg-brand'
            : 'bg-transparent'
        }`}
      >
        <Text 
          className={`text-sm font-medium text-center ${
            scope === 'outside'
              ? isDemonActive
                ? 'text-white'
                : 'text-white'
              : isDemonActive
              ? 'text-text-tertiary'
              : 'text-text-secondary'
          }`}
        >
          Outside the Venue
        </Text>
      </TouchableOpacity>
    </View>
  );
}
