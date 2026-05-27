import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

// Import components
import CategoryChips from './CategoryChips';
import VenueScopeToggle from './VenueScopeToggle';

// Import hooks
import { useTime } from '../hooks/useTime';

// Import types
import { Category } from '../types';

interface FilterModalProps {
  isVisible: boolean;
  onClose: () => void;
  onApplyFilters?: (filters: any) => void;
}

export default function FilterModal({ isVisible, onClose, onApplyFilters }: FilterModalProps) {
  const { isDemonActive } = useTime();
  
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [venueScope, setVenueScope] = useState<'inside' | 'outside'>('inside');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'popular'>('newest');
  const [dateRange, setDateRange] = useState<'all' | 'today' | 'week' | 'month'>('all');

  const handleApply = () => {
    const filters = {
      category: selectedCategory,
      scope: venueScope,
      sortBy,
      dateRange,
    };
    
    onApplyFilters?.(filters);
    onClose();
  };

  const handleReset = () => {
    setSelectedCategory('All');
    setVenueScope('inside');
    setSortBy('newest');
    setDateRange('all');
  };

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView className={`flex-1 ${isDemonActive ? 'demon-theme' : 'bg-bg'}`}>
        {/* Header */}
        <View className="flex-row items-center justify-between p-4 border-b border-stroke">
          <TouchableOpacity onPress={onClose}>
            <Text className={`text-base ${isDemonActive ? 'text-white' : 'text-brand'}`}>
              Cancel
            </Text>
          </TouchableOpacity>
          
          <Text className={`text-lg font-semibold ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
            Filter Confessions
          </Text>
          
          <TouchableOpacity onPress={handleReset}>
            <Text className={`text-base ${isDemonActive ? 'text-white' : 'text-brand'}`}>
              Reset
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView className="flex-1 p-4">
          {/* Category Filter */}
          <View className="mb-6">
            <Text className={`text-base font-medium mb-3 ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
              Category
            </Text>
            <CategoryChips
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </View>

          {/* Venue Scope */}
          <View className="mb-6">
            <Text className={`text-base font-medium mb-3 ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
              Scope
            </Text>
            <VenueScopeToggle
              scope={venueScope}
              onScopeChange={setVenueScope}
            />
          </View>

          {/* Sort By */}
          <View className="mb-6">
            <Text className={`text-base font-medium mb-3 ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
              Sort By
            </Text>
            <View className="space-y-2">
              {[
                { value: 'newest', label: 'Newest First' },
                { value: 'oldest', label: 'Oldest First' },
                { value: 'popular', label: 'Most Popular' },
              ].map((option) => (
                <TouchableOpacity
                  key={option.value}
                  onPress={() => setSortBy(option.value as any)}
                  className={`flex-row items-center justify-between p-3 border rounded-xl ${
                    sortBy === option.value
                      ? 'border-brand bg-brand/10'
                      : isDemonActive
                      ? 'border-white/10 bg-white/5'
                      : 'border-stroke bg-surface'
                  }`}
                >
                  <Text 
                    className={`text-base ${
                      sortBy === option.value
                        ? 'text-brand font-medium'
                        : isDemonActive
                        ? 'text-text-tertiary'
                        : 'text-text-primary'
                    }`}
                  >
                    {option.label}
                  </Text>
                  {sortBy === option.value && (
                    <Ionicons name="checkmark" size={20} color="#6D28D9" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Date Range */}
          <View className="mb-6">
            <Text className={`text-base font-medium mb-3 ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
              Date Range
            </Text>
            <View className="space-y-2">
              {[
                { value: 'all', label: 'All Time' },
                { value: 'today', label: 'Today' },
                { value: 'week', label: 'This Week' },
                { value: 'month', label: 'This Month' },
              ].map((option) => (
                <TouchableOpacity
                  key={option.value}
                  onPress={() => setDateRange(option.value as any)}
                  className={`flex-row items-center justify-between p-3 border rounded-xl ${
                    dateRange === option.value
                      ? 'border-brand bg-brand/10'
                      : isDemonActive
                      ? 'border-white/10 bg-white/5'
                      : 'border-stroke bg-surface'
                  }`}
                >
                  <Text 
                    className={`text-base ${
                      dateRange === option.value
                        ? 'text-brand font-medium'
                        : isDemonActive
                        ? 'text-text-tertiary'
                        : 'text-text-primary'
                    }`}
                  >
                    {option.label}
                  </Text>
                  {dateRange === option.value && (
                    <Ionicons name="checkmark" size={20} color="#6D28D9" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Apply Button */}
          <TouchableOpacity
            onPress={handleApply}
            className={`py-4 rounded-xl items-center ${
              isDemonActive ? 'bg-brand/20' : 'bg-brand'
            }`}
          >
            <Text className="text-white text-lg font-medium">Apply Filters</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}
