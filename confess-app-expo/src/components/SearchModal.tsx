import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

// Import components
import CategoryChips from './CategoryChips';

// Import hooks
import { useConfessions } from '../hooks/useConfessions';
import { useTime } from '../hooks/useTime';

// Import types
import { Category } from '../types';

interface SearchModalProps {
  isVisible: boolean;
  onClose: () => void;
}

export default function SearchModal({ isVisible, onClose }: SearchModalProps) {
  const { confessions, fetchConfessions } = useConfessions();
  const { isDemonActive } = useTime();
  
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchResults, setSearchResults] = useState(confessions);

  const handleSearch = () => {
    if (!query.trim()) {
      setSearchResults(confessions);
      return;
    }

    const results = confessions.filter(confession => 
      confession.text.toLowerCase().includes(query.toLowerCase()) &&
      (selectedCategory === 'All' || confession.category === selectedCategory)
    );

    setSearchResults(results);
  };

  const handleClose = () => {
    setQuery('');
    setSelectedCategory('All');
    setSearchResults(confessions);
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
            <Ionicons 
              name="close" 
              size={24} 
              color={isDemonActive ? '#E5E7EB' : '#6B7280'} 
            />
          </TouchableOpacity>
          
          <Text className={`text-lg font-semibold ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
            Search Confessions
          </Text>
          
          <View className="w-6" />
        </View>

        {/* Search Input */}
        <View className="p-4">
          <View className={`flex-row items-center border rounded-xl px-3 ${
            isDemonActive ? 'bg-white/5 border-white/10' : 'bg-surface border-stroke'
          }`}>
            <Ionicons 
              name="search" 
              size={20} 
              color={isDemonActive ? '#9CA3AF' : '#6B7280'} 
            />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search confessions..."
              placeholderTextColor={isDemonActive ? '#9CA3AF' : '#9CA3AF'}
              className={`flex-1 py-3 px-3 text-base ${
                isDemonActive ? 'text-white' : 'text-text-primary'
              }`}
              onSubmitEditing={handleSearch}
            />
            {query.length > 0 && (
              <TouchableOpacity onPress={() => setQuery('')}>
                <Ionicons 
                  name="close-circle" 
                  size={20} 
                  color={isDemonActive ? '#9CA3AF' : '#6B7280'} 
                />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Category Filter */}
        <View className="px-4 pb-4">
          <CategoryChips
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </View>

        {/* Search Button */}
        <View className="px-4 pb-4">
          <TouchableOpacity
            onPress={handleSearch}
            className={`py-3 rounded-xl items-center ${
              isDemonActive ? 'bg-brand/20' : 'bg-brand'
            }`}
          >
            <Text className="text-white font-medium">Search</Text>
          </TouchableOpacity>
        </View>

        {/* Results */}
        <ScrollView className="flex-1 px-4">
          {searchResults.length === 0 ? (
            <View className="items-center py-8">
              <Ionicons 
                name="search-outline" 
                size={48} 
                color={isDemonActive ? '#9CA3AF' : '#6B7280'} 
              />
              <Text className={`text-base mt-4 ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
                No confessions found
              </Text>
              <Text className={`text-sm mt-2 text-center ${isDemonActive ? 'text-text-tertiary' : 'text-text-tertiary'}`}>
                Try different keywords or categories
              </Text>
            </View>
          ) : (
            <View className="space-y-3">
              <Text className={`text-sm ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
                {searchResults.length} confession{searchResults.length !== 1 ? 's' : ''} found
              </Text>
              
              {searchResults.map((confession) => (
                <View 
                  key={confession.id}
                  className={`p-4 border rounded-xl ${
                    isDemonActive ? 'bg-white/5 border-white/10' : 'bg-surface border-stroke'
                  }`}
                >
                  <View className="flex-row items-center justify-between mb-2">
                    <Text className={`text-xs font-medium px-2 py-1 rounded-full ${
                      isDemonActive ? 'bg-white/10 text-white' : 'bg-brand/10 text-brand'
                    }`}>
                      {confession.category}
                    </Text>
                    <Text className={`text-xs ${isDemonActive ? 'text-text-tertiary' : 'text-text-tertiary'}`}>
                      {new Date(confession.createdAt).toLocaleDateString()}
                    </Text>
                  </View>
                  
                  <Text 
                    className={`text-sm leading-5 ${
                      isDemonActive ? 'text-text-tertiary' : 'text-text-primary'
                    }`}
                    numberOfLines={3}
                  >
                    {confession.text}
                  </Text>
                  
                  <View className="flex-row items-center justify-between mt-2">
                    <View className="flex-row items-center space-x-3">
                      <View className="flex-row items-center space-x-1">
                        <Ionicons name="heart" size={14} color="#EF4444" />
                        <Text className={`text-xs ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
                          {confession.votes.up}
                        </Text>
                      </View>
                      <View className="flex-row items-center space-x-1">
                        <Ionicons name="heart-dislike" size={14} color="#6B7280" />
                        <Text className={`text-xs ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
                          {confession.votes.down}
                        </Text>
                      </View>
                    </View>
                    <Text className={`text-xs ${isDemonActive ? 'text-text-tertiary' : 'text-text-tertiary'}`}>
                      {confession.scope === 'inside' ? '📍 Venue' : '🌍 Outside'}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}
