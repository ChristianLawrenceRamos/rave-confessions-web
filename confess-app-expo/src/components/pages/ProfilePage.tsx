import React from 'react';
import { View, ScrollView, Text, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

// Import components
import AppHeader from '../AppHeader';
import StreakPill from '../StreakPill';
import { Card, CardContent, CardHeader } from '../ui/card';

// Import hooks
import { useStreaks } from '../hooks/useStreaks';
import { useTime } from '../hooks/useTime';

// Import types
import { User } from '../types';

export default function ProfilePage() {
  const { dailyStreak, poopStreak, credits } = useStreaks();
  const { isDemonActive } = useTime();

  // Mock user data
  const user: User = {
    id: 'current-user',
    alias: 'Anonymous',
    timezone: 'America/Los_Angeles',
    dailyOptIn: true,
    dailyWindow: '20-22',
    streak: dailyStreak,
    credits,
    normalPostsToday: 0,
    demonOptIn: true,
    showDailyStreak: true,
    showPoopStreak: false,
    poopBadgePublic: false,
    preferredScope: 'inside',
  };

  const stats = [
    { label: 'Daily Streak', value: dailyStreak, emoji: '🔥' },
    { label: 'Poop Streak', value: poopStreak, emoji: '💩' },
    { label: 'Credits Today', value: credits, emoji: '⚡' },
    { label: 'Total Confessions', value: 42, emoji: '💬' },
  ];

  const settings = [
    { label: 'Daily Reminders', value: user.dailyOptIn, type: 'switch' },
    { label: 'Demon Hours Notifications', value: user.demonOptIn, type: 'switch' },
    { label: 'Show Daily Streak', value: user.showDailyStreak, type: 'switch' },
    { label: 'Show Poop Badge', value: user.poopBadgePublic, type: 'switch' },
  ];

  return (
    <SafeAreaView className={`flex-1 ${isDemonActive ? 'demon-theme' : 'bg-bg'}`}>
      <AppHeader />
      
      <ScrollView className="flex-1">
        {/* Profile Header */}
        <View className="p-4">
          <Card className={`${isDemonActive ? 'bg-white/5 border-white/10' : 'bg-surface border-stroke'}`}>
            <CardHeader>
              <View className="items-center">
                <View className="w-20 h-20 bg-brand rounded-full items-center justify-center mb-3">
                  <Ionicons name="person" size={32} color="white" />
                </View>
                <Text className={`text-xl font-semibold ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
                  {user.alias}
                </Text>
                <Text className={`text-sm ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
                  Anonymous Confessor
                </Text>
              </View>
            </CardHeader>
          </Card>
        </View>

        {/* Stats */}
        <View className="px-4 pb-4">
          <Text className={`text-lg font-semibold mb-3 ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
            Your Stats
          </Text>
          
          <View className="flex-row flex-wrap justify-between">
            {stats.map((stat, index) => (
              <Card key={index} className={`w-[48%] mb-3 ${isDemonActive ? 'bg-white/5 border-white/10' : 'bg-surface border-stroke'}`}>
                <CardContent className="items-center py-4">
                  <Text className="text-2xl mb-1">{stat.emoji}</Text>
                  <Text className={`text-2xl font-bold ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
                    {stat.value}
                  </Text>
                  <Text className={`text-xs text-center ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
                    {stat.label}
                  </Text>
                </CardContent>
              </Card>
            ))}
          </View>
        </View>

        {/* Settings */}
        <View className="px-4 pb-4">
          <Text className={`text-lg font-semibold mb-3 ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
            Settings
          </Text>
          
          <Card className={`${isDemonActive ? 'bg-white/5 border-white/10' : 'bg-surface border-stroke'}`}>
            <CardContent>
              {settings.map((setting, index) => (
                <View key={index} className="flex-row items-center justify-between py-3 border-b border-stroke last:border-b-0">
                  <Text className={`text-base ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
                    {setting.label}
                  </Text>
                  <Switch
                    value={setting.value}
                    trackColor={{ false: '#E5E7EB', true: '#6D28D9' }}
                    thumbColor={setting.value ? '#FFFFFF' : '#FFFFFF'}
                  />
                </View>
              ))}
            </CardContent>
          </Card>
        </View>

        {/* Preferences */}
        <View className="px-4 pb-4">
          <Text className={`text-lg font-semibold mb-3 ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
            Preferences
          </Text>
          
          <Card className={`${isDemonActive ? 'bg-white/5 border-white/10' : 'bg-surface border-stroke'}`}>
            <CardContent>
              <View className="flex-row items-center justify-between py-3 border-b border-stroke">
                <Text className={`text-base ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
                  Default Scope
                </Text>
                <Text className={`text-sm ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
                  {user.preferredScope === 'inside' ? 'Inside Venue' : 'Outside Venue'}
                </Text>
              </View>
              
              <View className="flex-row items-center justify-between py-3 border-b border-stroke">
                <Text className={`text-base ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
                  Daily Reminder Time
                </Text>
                <Text className={`text-sm ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
                  {user.dailyWindow || 'Not set'}
                </Text>
              </View>
              
              <View className="flex-row items-center justify-between py-3">
                <Text className={`text-base ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
                  Timezone
                </Text>
                <Text className={`text-sm ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
                  {user.timezone}
                </Text>
              </View>
            </CardContent>
          </Card>
        </View>

        {/* Actions */}
        <View className="px-4 pb-8">
          <TouchableOpacity className="py-3 items-center">
            <Text className="text-danger text-base font-medium">
              Delete Account
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
