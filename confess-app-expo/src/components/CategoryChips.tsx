import React from 'react';
import { ScrollView, TouchableOpacity, Text, View } from 'react-native';
import { Category } from '../types';
import { useTime } from '../hooks/useTime';

interface CategoryChipsProps {
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
  className?: string;
}

const CATEGORIES: Category[] = [
  "All",
  "Raves & Concerts",
  "College & Campus",
  "Work",
  "Relationships",
  "Family",
  "Roommates",
  "Overthinking",
  "Mental Health",
  "Gaming & Sports",
  "Travel",
  "Food",
  "Nightlife",
  "Random"
];

export default function CategoryChips({ 
  selectedCategory, 
  onCategoryChange, 
  className 
}: CategoryChipsProps) {
  const { isDemonActive } = useTime();

  return (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false}
      className={`${className || ''}`}
      contentContainerStyle={{ paddingHorizontal: 4 }}
    >
      <View className="flex-row space-x-2">
        {CATEGORIES.map((category) => {
          const isSelected = category === selectedCategory;
          
          return (
            <TouchableOpacity
              key={category}
              onPress={() => onCategoryChange(category)}
              className={`px-4 py-2 rounded-full border transition-colors ${
                isSelected
                  ? 'bg-brand/10 border-brand'
                  : isDemonActive
                  ? 'border-white/20 bg-white/5'
                  : 'border-stroke bg-surface'
              }`}
            >
              <Text 
                className={`text-sm font-medium ${
                  isSelected
                    ? 'text-brand'
                    : isDemonActive
                    ? 'text-text-tertiary'
                    : 'text-text-secondary'
                }`}
              >
                {category}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}
