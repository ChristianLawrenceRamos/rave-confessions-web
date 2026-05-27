import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PreConfession } from '../types';
import { useTime } from '../hooks/useTime';

interface PreConfessionCardProps {
  preConfession: PreConfession;
  onPress?: () => void;
  onDelete?: () => void;
  className?: string;
}

export default function PreConfessionCard({ 
  preConfession, 
  onPress, 
  onDelete,
  className 
}: PreConfessionCardProps) {
  const { isDemonActive } = useTime();

  const formatScheduledDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return 'Today';
    } else if (diffDays === 1) {
      return 'Tomorrow';
    } else if (diffDays > 1) {
      return `In ${diffDays} days`;
    } else {
      return 'Overdue';
    }
  };

  const getStatusColor = () => {
    const date = new Date(preConfession.scheduledFor);
    const now = new Date();
    
    if (date < now) {
      return '#DC2626'; // Red for overdue
    } else if (date.toDateString() === now.toDateString()) {
      return '#F59E0B'; // Orange for today
    } else {
      return '#16A34A'; // Green for future
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      className={`p-4 border rounded-xl mb-2 ${className || ''} ${
        isDemonActive ? 'bg-white/5 border-white/10' : 'bg-surface border-stroke'
      }`}
    >
      <View className="flex-row items-start justify-between">
        <View className="flex-1">
          <View className="flex-row items-center space-x-2 mb-2">
            <Ionicons name="time-outline" size={16} color={getStatusColor()} />
            <Text className={`text-sm font-medium ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
              Scheduled for {formatScheduledDate(preConfession.scheduledFor)}
            </Text>
          </View>
          
          <Text className={`text-sm ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'} mb-2`}>
            {preConfession.text}
          </Text>
          
          <View className="flex-row items-center space-x-2">
            <View className={`px-2 py-1 rounded-full ${
              isDemonActive ? 'bg-white/10' : 'bg-brand/10'
            }`}>
              <Text className={`text-xs font-medium ${
                isDemonActive ? 'text-white' : 'text-brand'
              }`}>
                {preConfession.category}
              </Text>
            </View>
            
            <Text className={`text-xs ${isDemonActive ? 'text-text-tertiary' : 'text-text-tertiary'}`}>
              {new Date(preConfession.createdAt).toLocaleDateString()}
            </Text>
          </View>
        </View>
        
        {onDelete && (
          <TouchableOpacity
            onPress={onDelete}
            className="p-1"
          >
            <Ionicons 
              name="trash-outline" 
              size={16} 
              color={isDemonActive ? '#9CA3AF' : '#6B7280'} 
            />
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
}
