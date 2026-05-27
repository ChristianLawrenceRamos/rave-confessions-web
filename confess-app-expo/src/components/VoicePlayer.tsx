import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Audio } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import { VoicePlayerProps } from '../types';
import { useTime } from '../hooks/useTime';

export default function VoicePlayer({ uri, effect = 'none', className }: VoicePlayerProps) {
  const { isDemonActive } = useTime();
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState<number>(0);
  const [position, setPosition] = useState<number>(0);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const statusUpdateInterval = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
      if (statusUpdateInterval.current) {
        clearInterval(statusUpdateInterval.current);
      }
    };
  }, [sound]);

  const loadSound = async () => {
    try {
      if (sound) {
        await sound.unloadAsync();
      }

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri },
        { shouldPlay: false }
      );

      setSound(newSound);

      // Get duration
      const status = await newSound.getStatusAsync();
      if (status.isLoaded) {
        setDuration(status.durationMillis || 0);
      }

      // Set up status updates
      statusUpdateInterval.current = setInterval(async () => {
        const status = await newSound.getStatusAsync();
        if (status.isLoaded) {
          setPosition(status.positionMillis || 0);
        }
      }, 100);

    } catch (error) {
      console.error('Error loading sound:', error);
    }
  };

  const togglePlayPause = async () => {
    if (!sound) {
      await loadSound();
      return;
    }

    try {
      const status = await sound.getStatusAsync();
      if (status.isLoaded) {
        if (playing) {
          await sound.pauseAsync();
          setPlaying(false);
        } else {
          await sound.playAsync();
          setPlaying(true);
        }
      }
    } catch (error) {
      console.error('Error toggling play/pause:', error);
    }
  };

  const getEffectLabel = () => {
    switch (effect) {
      case 'pitch_up': return 'Pitch Up';
      case 'reverb': return 'Reverb';
      case 'echo': return 'Echo';
      default: return 'Normal';
    }
  };

  const formatTime = (milliseconds: number) => {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const progressPercentage = duration > 0 ? (position / duration) * 100 : 0;

  return (
    <View className={`space-y-2 ${className || ''}`}>
      <View className={`flex-row items-center justify-between p-3 border rounded-xl ${
        isDemonActive ? 'bg-white/5 border-white/10' : 'bg-surface border-stroke'
      }`}>
        <View className="flex-row items-center space-x-3">
          {/* Play/Pause Button */}
          <TouchableOpacity
            onPress={togglePlayPause}
            className={`w-8 h-8 rounded-full justify-center items-center ${
              isDemonActive ? 'bg-brand/20' : 'bg-brand'
            }`}
          >
            <Ionicons 
              name={playing ? 'pause' : 'play'} 
              size={16} 
              color="white" 
              style={{ marginLeft: playing ? 0 : 1 }}
            />
          </TouchableOpacity>
          
          {/* Effect Label */}
          <View className="flex-row items-center space-x-2">
            <Ionicons 
              name="volume-high-outline" 
              size={16} 
              color={isDemonActive ? '#9CA3AF' : '#6B7280'} 
            />
            <Text className={`text-sm ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
              {getEffectLabel()}
            </Text>
          </View>
        </View>

        {/* Time Display */}
        <Text className={`text-xs ${isDemonActive ? 'text-text-tertiary' : 'text-text-tertiary'}`}>
          {formatTime(position)} / {formatTime(duration)}
        </Text>
      </View>

      {/* Progress Bar */}
      <View className={`w-full h-1 rounded-full ${
        isDemonActive ? 'bg-white/20' : 'bg-stroke'
      }`}>
        <View
          className="bg-brand h-1 rounded-full transition-all duration-100"
          style={{ width: `${progressPercentage}%` }}
        />
      </View>
    </View>
  );
}
