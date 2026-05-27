import React, { useState } from 'react';
import { View, ScrollView, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

// Import components
import AppHeader from '../AppHeader';
import DemonBanner from '../DemonBanner';
import CategoryChips from '../CategoryChips';
import SwipeableConfessionCard from '../SwipeableConfessionCard';

// Import hooks
import { useConfessions } from '../../hooks/useConfessions';
import { useTime } from '../../hooks/useTime';

// Import types
import { Category } from '../../types';

export default function DemonPage() {
  const { confessions, vote, report, loading } = useConfessions();
  const { isDemonActive } = useTime();
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  // Filter for demon hour confessions
  const demonConfessions = confessions.filter(confession => confession.isDemonHour);
  const filteredConfessions = demonConfessions.filter(confession => 
    selectedCategory === 'All' || confession.category === selectedCategory
  );

  const currentConfession = filteredConfessions[currentCardIndex];

  const handleSwipeLeft = () => {
    if (currentCardIndex < filteredConfessions.length - 1) {
      setCurrentCardIndex(prev => prev + 1);
    }
  };

  const handleSwipeRight = () => {
    if (currentCardIndex < filteredConfessions.length - 1) {
      setCurrentCardIndex(prev => prev + 1);
    }
  };

  const handleDoubleTap = () => {
    if (currentConfession) {
      vote(currentConfession.id, 'up');
    }
  };

  const handleVote = (id: string, direction: 'up' | 'down') => {
    vote(id, direction);
  };

  const handleReport = (id: string) => {
    report(id);
  };

  return (
    <SafeAreaView className={`flex-1 demon-theme`}>
      <AppHeader />
      
      <View className="flex-1">
        {/* Demon Banner */}
        <View className="px-4 py-2">
          <DemonBanner />
        </View>

        {/* Category Filter */}
        <View className="px-4 py-2">
          <CategoryChips
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </View>

        {/* Main Content */}
        <View className="flex-1 px-4">
          {loading ? (
            <View className="flex-1 justify-center items-center">
              <Text className="text-lg text-text-tertiary">
                Loading demon confessions...
              </Text>
            </View>
          ) : filteredConfessions.length === 0 ? (
            <View className="flex-1 justify-center items-center">
              <Ionicons 
                name="moon-outline" 
                size={64} 
                color="#9CA3AF" 
              />
              <Text className="text-lg mt-4 text-center text-text-tertiary">
                {isDemonActive ? 'No demon confessions yet' : 'Demon Hours are closed'}
              </Text>
              <Text className="text-sm mt-2 text-center text-text-tertiary">
                {isDemonActive 
                  ? 'Be the first to confess during Demon Hours!' 
                  : 'Come back at 3-4 AM for unlimited confessions'
                }
              </Text>
            </View>
          ) : currentConfession ? (
            <SwipeableConfessionCard
              confession={currentConfession}
              onSwipeLeft={handleSwipeLeft}
              onSwipeRight={handleSwipeRight}
              onDoubleTap={handleDoubleTap}
              onVote={handleVote}
              onReport={handleReport}
              isActive={true}
            />
          ) : (
            <View className="flex-1 justify-center items-center">
              <Text className="text-lg text-text-tertiary">
                No more demon confessions
              </Text>
              <Text className="text-sm mt-2 text-center text-text-tertiary">
                Check back during the next Demon Hours
              </Text>
            </View>
          )}
        </View>

        {/* Card Counter */}
        {filteredConfessions.length > 0 && (
          <View className="px-4 py-2">
            <Text className="text-sm text-center text-text-tertiary">
              {currentCardIndex + 1} of {filteredConfessions.length}
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
