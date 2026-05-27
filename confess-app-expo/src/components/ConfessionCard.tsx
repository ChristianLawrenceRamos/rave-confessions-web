import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, CardContent } from './ui/card';
import VoicePlayer from './VoicePlayer';
import { ConfessionCardProps } from '../types';
import { useTime } from '../hooks/useTime';
import { formatRelativeTime } from '../lib/date';
import { getAutoConfessionMessage, getKeepMessage, getDeleteMessage, isWithinAutoConfessionTimeLimit } from '../lib/autoconfession';

export default function ConfessionCard({
  confession,
  onVote,
  onReport,
  onKeepAutoConfession,
  onDeleteAutoConfession,
  onDoubleTap,
  isAuthor = false,
  className
}: ConfessionCardProps & { onDoubleTap?: () => void }) {
  const { isDemonActive } = useTime();
  const [showAutoConfessionActions, setShowAutoConfessionActions] = useState(false);

  const handleVote = (direction: 'up' | 'down') => {
    onVote(confession.id, direction);
  };

  const handleReport = () => {
    Alert.alert(
      'Report Confession',
      'Are you sure you want to report this confession?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Report', style: 'destructive', onPress: () => onReport(confession.id) },
      ]
    );
  };

  const handleKeep = () => {
    if (onKeepAutoConfession) {
      onKeepAutoConfession(confession.id);
      setShowAutoConfessionActions(false);
    }
  };

  const handleDelete = () => {
    if (onDeleteAutoConfession) {
      onDeleteAutoConfession(confession.id);
      setShowAutoConfessionActions(false);
    }
  };

  const handleDoubleTap = () => {
    if (onDoubleTap) {
      onDoubleTap();
    }
  };

  const isAutoConfession = confession.__autoConfession;
  const canShowAutoConfessionActions = isAutoConfession && isAuthor && 
    isWithinAutoConfessionTimeLimit(confession.createdAt);

  const getCategoryColor = (category: string) => {
    const colors = {
      'Raves & Concerts': '#8B5CF6',
      'College & Campus': '#06B6D4',
      'Work': '#F59E0B',
      'Relationships': '#EC4899',
      'Family': '#10B981',
      'Roommates': '#F97316',
      'Overthinking': '#6366F1',
      'Mental Health': '#84CC16',
      'Gaming & Sports': '#EF4444',
      'Travel': '#14B8A6',
      'Food': '#F59E0B',
      'Nightlife': '#8B5CF6',
      'Random': '#6B7280',
    };
    return colors[category as keyof typeof colors] || '#6B7280';
  };

  return (
    <Card className={`${className || ''} ${isDemonActive ? 'bg-white/5 border-white/10' : 'bg-surface border-stroke'}`}>
      <CardContent>
        {/* Header */}
        <View className="flex-row items-center justify-between mb-4">
          <View className="flex-row items-center space-x-2">
            {/* Category Badge */}
            <View 
              className="px-3 py-1 rounded-full"
              style={{ backgroundColor: `${getCategoryColor(confession.category)}20` }}
            >
              <Text 
                className="text-xs font-medium"
                style={{ color: getCategoryColor(confession.category) }}
              >
                {confession.category}
              </Text>
            </View>

            {/* Demon Hours Badge */}
            {confession.isDemonHour && (
              <View className="px-2 py-1 rounded-full bg-brand/20">
                <Text className="text-xs font-medium text-brand">🕯️ Demon</Text>
              </View>
            )}

            {/* Poop Badge */}
            {confession.__autoConfession && (
              <View className="px-2 py-1 rounded-full bg-yellow-100">
                <Text className="text-xs font-medium text-yellow-800">💩</Text>
              </View>
            )}
          </View>

          <View className="flex-row items-center space-x-2">
            {/* Timestamp */}
            <Text className={`text-xs ${isDemonActive ? 'text-text-tertiary' : 'text-text-tertiary'}`}>
              {formatRelativeTime(confession.createdAt)}
            </Text>

            {/* Report Button */}
            <TouchableOpacity
              onPress={handleReport}
              className="touch-target justify-center items-center"
            >
              <Ionicons 
                name="flag-outline" 
                size={16} 
                color={isDemonActive ? '#9CA3AF' : '#9CA3AF'} 
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Confession Text */}
        <TouchableOpacity onPress={handleDoubleTap} activeOpacity={0.7}>
          <Text className={`text-base leading-6 mb-4 ${isDemonActive ? 'text-text-tertiary' : 'text-text-primary'}`}>
            {confession.text}
          </Text>
        </TouchableOpacity>

        {/* Voice Player */}
        {confession.audioUrl && (
          <View className="mb-4">
            <VoicePlayer 
              uri={confession.audioUrl} 
              effect={confession.audioEffect || 'none'} 
            />
          </View>
        )}

        {/* Auto-Confession Actions */}
        {canShowAutoConfessionActions && (
          <View className="mb-4 p-3 bg-white/70 border border-stroke rounded-xl">
            <Text className="text-sm text-text-secondary mb-3">
              {getAutoConfessionMessage()}
            </Text>
            <View className="flex-row space-x-2">
              <TouchableOpacity
                onPress={handleKeep}
                className="flex-1 py-2 px-4 bg-success rounded-lg"
              >
                <Text className="text-white text-sm font-medium text-center">Keep</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleDelete}
                className="flex-1 py-2 px-4 bg-danger rounded-lg"
              >
                <Text className="text-white text-sm font-medium text-center">Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Voting Buttons */}
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center space-x-4">
            {/* Heart (Like) */}
            <TouchableOpacity
              onPress={() => handleVote('up')}
              className={`flex-row items-center space-x-1 ${
                confession.hasVoted === 'up' ? 'opacity-100' : 'opacity-60'
              }`}
            >
              <Ionicons 
                name={confession.hasVoted === 'up' ? 'heart' : 'heart-outline'} 
                size={24} 
                color="#EF4444" 
              />
              <Text className={`text-sm font-medium ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
                {confession.votes.up}
              </Text>
            </TouchableOpacity>

            {/* Heart Crack (Dislike) */}
            <TouchableOpacity
              onPress={() => handleVote('down')}
              className={`flex-row items-center space-x-1 ${
                confession.hasVoted === 'down' ? 'opacity-100' : 'opacity-60'
              }`}
            >
              <Ionicons 
                name={confession.hasVoted === 'down' ? 'heart-dislike' : 'heart-dislike-outline'} 
                size={24} 
                color="#6B7280" 
              />
              <Text className={`text-sm font-medium ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
                {confession.votes.down}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Scope Indicator */}
          <Text className={`text-xs ${isDemonActive ? 'text-text-tertiary' : 'text-text-tertiary'}`}>
            {confession.scope === 'inside' ? '📍 Venue' : '🌍 Outside'}
          </Text>
        </View>
      </CardContent>
    </Card>
  );
}
