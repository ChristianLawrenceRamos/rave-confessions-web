import React, { useState, useEffect } from 'react';
import { View, Text, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTime } from '../hooks/useTime';
import { getTimeUntilDemonHours, getTimeUntilDemonEnds, formatDemonTime } from '../lib/demon';

export default function DemonBanner() {
  const { isDemonActive } = useTime();
  const [timeUntilDemon, setTimeUntilDemon] = useState({ hours: 0, minutes: 0 });
  const [timeUntilEnd, setTimeUntilEnd] = useState({ minutes: 0, seconds: 0 });
  const [candleFlicker] = useState(new Animated.Value(1));

  useEffect(() => {
    const updateTime = () => {
      if (isDemonActive) {
        setTimeUntilEnd(getTimeUntilDemonEnds());
      } else {
        setTimeUntilDemon(getTimeUntilDemonHours());
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [isDemonActive]);

  // Candle flicker animation
  useEffect(() => {
    if (isDemonActive) {
      const flicker = Animated.loop(
        Animated.sequence([
          Animated.timing(candleFlicker, {
            toValue: 0.8,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(candleFlicker, {
            toValue: 1.2,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(candleFlicker, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
        ])
      );
      flicker.start();
      return () => flicker.stop();
    }
  }, [isDemonActive, candleFlicker]);

  const getStatusText = () => {
    if (isDemonActive) {
      return `Unlimited confessions until 4:00 AM • ${timeUntilEnd.minutes}m ${timeUntilEnd.seconds}s left`;
    } else {
      return `Demon Hours return in ${formatDemonTime(timeUntilDemon.hours, timeUntilDemon.minutes)}`;
    }
  };

  return (
    <View className="p-4 bg-black/30 border border-white/10 rounded-xl">
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center space-x-2">
          <Animated.View style={{ opacity: candleFlicker }}>
            <Ionicons name="moon" size={20} color="#8B5CF6" />
          </Animated.View>
          <Text className="text-lg font-semibold text-white">
            Demon Hours
          </Text>
        </View>
        
        <View className="flex-row items-center space-x-1">
          <Text className="text-sm text-text-tertiary">🕯️</Text>
          <Text className="text-sm text-text-tertiary">Unlimited</Text>
        </View>
      </View>

      <Text className="text-sm text-text-tertiary mb-2">
        {getStatusText()}
      </Text>

      {isDemonActive && (
        <View className="flex-row items-center space-x-2">
          <View className="flex-1 h-1 bg-white/20 rounded-full">
            <View 
              className="h-1 bg-brand rounded-full"
              style={{ 
                width: `${Math.max(0, (60 - timeUntilEnd.minutes) / 60 * 100)}%` 
              }}
            />
          </View>
          <Text className="text-xs text-text-tertiary">
            {timeUntilEnd.minutes}m
          </Text>
        </View>
      )}

      {!isDemonActive && (
        <Text className="text-xs text-text-tertiary">
          Post unlimited confessions from 3:00 - 4:00 AM local time
        </Text>
      )}
    </View>
  );
}
