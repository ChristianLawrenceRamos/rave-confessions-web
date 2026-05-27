import React, { useState } from 'react';
import { View, ScrollView, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

// Import components
import AppHeader from '../AppHeader';
import DailyBanner from '../DailyBanner';
import CategoryChips from '../CategoryChips';
import SwipeableConfessionCard from '../SwipeableConfessionCard';

// Import hooks
import { useConfessions } from '../../hooks/useConfessions';
import { useStreaks } from '../../hooks/useStreaks';
import { useTime } from '../../hooks/useTime';

// Import types
import { Category } from '../../types';

export default function DailyPage() {
  const { confessions, vote, report, loading } = useConfessions();
  const { dailyStreak, credits, hasPostedToday } = useStreaks();
  const { isDemonActive } = useTime();
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  // Filter for daily confessions
  const dailyConfessions = confessions.filter(confession => confession.isDaily);
  const filteredConfessions = dailyConfessions.filter(confession => 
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
    <SafeAreaView className={`flex-1 ${isDemonActive ? 'demon-theme' : 'bg-bg'}`}>
      <AppHeader />
      
      <View className="flex-1">
        {/* Daily Banner */}
        <View className="px-4 py-2">
          <DailyBanner 
            streak={dailyStreak}
            credits={credits}
            hasPostedToday={hasPostedToday}
          />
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
              <Text className={`text-lg ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
                Loading daily confessions...
              </Text>
            </View>
          ) : filteredConfessions.length === 0 ? (
            <View className="flex-1 justify-center items-center">
              <Ionicons 
                name="flame-outline" 
                size={64} 
                color={isDemonActive ? '#9CA3AF' : '#6B7280'} 
              />
              <Text className={`text-lg mt-4 text-center ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
                No daily confessions yet
              </Text>
              <Text className={`text-sm mt-2 text-center ${isDemonActive ? 'text-text-tertiary' : 'text-text-tertiary'}`}>
                Complete your daily confession to start your streak!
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
              <Text className={`text-lg ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
                No more daily confessions
              </Text>
              <Text className={`text-sm mt-2 text-center ${isDemonActive ? 'text-text-tertiary' : 'text-text-tertiary'}`}>
                Check back tomorrow for new daily confessions
              </Text>
            </View>
          )}
        </View>

        {/* Card Counter */}
        {filteredConfessions.length > 0 && (
          <View className="px-4 py-2">
            <Text className={`text-sm text-center ${isDemonActive ? 'text-text-tertiary' : 'text-text-tertiary'}`}>
              {currentCardIndex + 1} of {filteredConfessions.length}
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
