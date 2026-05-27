import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTime } from '../hooks/useTime';

interface AppHeaderProps {
  onSearchPress?: () => void;
  onFilterPress?: () => void;
  onArchivePress?: () => void;
  className?: string;
}

export default function AppHeader({ 
  onSearchPress, 
  onFilterPress, 
  onArchivePress,
  className 
}: AppHeaderProps) {
  const { isDemonActive } = useTime();

  return (
    <SafeAreaView 
      className={`${isDemonActive ? 'bg-black/50' : 'bg-bg'} border-b border-stroke`}
      edges={['top']}
    >
      <View className="flex-row items-center justify-between px-4 py-3">
        {/* Logo */}
        <Text className={`text-2xl font-bold ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
          confess
        </Text>

        {/* Right Icons */}
        <View className="flex-row items-center space-x-4">
          {/* Search */}
          <TouchableOpacity
            onPress={onSearchPress}
            className="touch-target justify-center items-center"
          >
            <Ionicons 
              name="search-outline" 
              size={24} 
              color={isDemonActive ? '#E5E7EB' : '#6B7280'} 
            />
          </TouchableOpacity>

          {/* Filter */}
          <TouchableOpacity
            onPress={onFilterPress}
            className="touch-target justify-center items-center"
          >
            <Ionicons 
              name="filter-outline" 
              size={24} 
              color={isDemonActive ? '#E5E7EB' : '#6B7280'} 
            />
          </TouchableOpacity>

          {/* Archive */}
          <TouchableOpacity
            onPress={onArchivePress}
            className="touch-target justify-center items-center"
          >
            <Ionicons 
              name="archive-outline" 
              size={24} 
              color={isDemonActive ? '#E5E7EB' : '#6B7280'} 
            />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
