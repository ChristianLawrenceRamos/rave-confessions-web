import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Event } from '../types';
import { useTime } from '../hooks/useTime';

interface EventChipProps {
  event: Event;
  onPress?: () => void;
  className?: string;
}

export default function EventChip({ event, onPress, className }: EventChipProps) {
  const { isDemonActive } = useTime();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getEventStatus = () => {
    const now = new Date();
    const startDate = new Date(event.startDate);
    const endDate = event.endDate ? new Date(event.endDate) : startDate;
    
    if (now < startDate) {
      return { status: 'upcoming', color: '#F59E0B', icon: 'time' };
    } else if (now >= startDate && now <= endDate) {
      return { status: 'live', color: '#16A34A', icon: 'radio' };
    } else {
      return { status: 'ended', color: '#6B7280', icon: 'checkmark-circle' };
    }
  };

  const { status, color, icon } = getEventStatus();

  return (
    <TouchableOpacity
      onPress={onPress}
      className={`p-4 border rounded-xl mb-2 ${className || ''} ${
        isDemonActive ? 'bg-white/5 border-white/10' : 'bg-surface border-stroke'
      }`}
    >
      <View className="flex-row items-start justify-between">
        <View className="flex-1">
          <View className="flex-row items-center space-x-2 mb-1">
            <Text className={`text-base font-semibold ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
              {event.name}
            </Text>
            <View className="flex-row items-center space-x-1">
              <Ionicons name={icon as any} size={14} color={color} />
              <Text className="text-xs" style={{ color }}>
                {status.toUpperCase()}
              </Text>
            </View>
          </View>
          
          <Text className={`text-sm ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
            {event.venue}
          </Text>
          
          <Text className={`text-sm ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
            {event.city}
          </Text>
          
          <Text className={`text-sm ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
            {formatDate(event.startDate)}
            {event.endDate && event.endDate !== event.startDate && (
              ` - ${formatDate(event.endDate)}`
            )}
          </Text>
        </View>
        
        {event.distance && (
          <View className="items-end">
            <Text className={`text-xs ${isDemonActive ? 'text-text-tertiary' : 'text-text-tertiary'}`}>
              {event.distance.toFixed(1)} mi
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}
