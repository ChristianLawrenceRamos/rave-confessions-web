import React, { useState } from 'react';
import { View, ScrollView, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Calendar } from 'react-native-calendars';

// Import components
import AppHeader from '../AppHeader';
import EventChip from '../EventChip';
import PreConfessionCard from '../PreConfessionCard';

// Import hooks
import { useTime } from '../hooks/useTime';

// Import types
import { Event, PreConfession } from '../types';

export default function CalendarPage() {
  const { isDemonActive } = useTime();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Mock events data
  const events: Event[] = [
    {
      id: '1',
      name: 'EDC Las Vegas',
      venue: 'Las Vegas Motor Speedway',
      city: 'Las Vegas, NV',
      startDate: '2024-05-17',
      endDate: '2024-05-19',
      createdAt: new Date().toISOString(),
      distance: 15.2,
    },
    {
      id: '2',
      name: 'Ultra Music Festival',
      venue: 'Bayfront Park',
      city: 'Miami, FL',
      startDate: '2024-03-22',
      endDate: '2024-03-24',
      createdAt: new Date().toISOString(),
      distance: 8.5,
    },
  ];

  // Mock pre-confessions data
  const preConfessions: PreConfession[] = [
    {
      id: '1',
      userId: 'user1',
      text: 'I confess… I\'m so excited for this event!',
      category: 'Raves & Concerts',
      scheduledFor: '2024-05-17',
      eventId: '1',
      createdAt: new Date().toISOString(),
    },
  ];

  // Filter events for selected date
  const selectedDateEvents = events.filter(event => {
    const startDate = new Date(event.startDate);
    const endDate = event.endDate ? new Date(event.endDate) : startDate;
    const selected = new Date(selectedDate);
    
    return selected >= startDate && selected <= endDate;
  });

  // Filter pre-confessions for selected date
  const selectedDatePreConfessions = preConfessions.filter(preConfession => 
    preConfession.scheduledFor === selectedDate
  );

  const getMarkedDates = () => {
    const marked: any = {};
    
    // Mark dates with events
    events.forEach(event => {
      const startDate = new Date(event.startDate);
      const endDate = event.endDate ? new Date(event.endDate) : startDate;
      
      let currentDate = new Date(startDate);
      while (currentDate <= endDate) {
        const dateString = currentDate.toISOString().split('T')[0];
        marked[dateString] = {
          marked: true,
          dotColor: '#6D28D9',
        };
        currentDate.setDate(currentDate.getDate() + 1);
      }
    });

    // Mark selected date
    marked[selectedDate] = {
      selected: true,
      selectedColor: '#6D28D9',
    };

    return marked;
  };

  return (
    <SafeAreaView className={`flex-1 ${isDemonActive ? 'demon-theme' : 'bg-bg'}`}>
      <AppHeader />
      
      <ScrollView className="flex-1">
        {/* Calendar */}
        <View className="p-4">
          <Calendar
            current={selectedDate}
            onDayPress={(day) => setSelectedDate(day.dateString)}
            markedDates={getMarkedDates()}
            theme={{
              backgroundColor: isDemonActive ? '#0B0217' : '#FFFFFF',
              calendarBackground: isDemonActive ? '#0B0217' : '#FFFFFF',
              textSectionTitleColor: isDemonActive ? '#E5E7EB' : '#111827',
              selectedDayBackgroundColor: '#6D28D9',
              selectedDayTextColor: '#FFFFFF',
              todayTextColor: '#6D28D9',
              dayTextColor: isDemonActive ? '#E5E7EB' : '#111827',
              textDisabledColor: isDemonActive ? '#9CA3AF' : '#D1D5DB',
              dotColor: '#6D28D9',
              selectedDotColor: '#FFFFFF',
              arrowColor: '#6D28D9',
              monthTextColor: isDemonActive ? '#E5E7EB' : '#111827',
              indicatorColor: '#6D28D9',
              textDayFontWeight: '500',
              textMonthFontWeight: '600',
              textDayHeaderFontWeight: '600',
            }}
          />
        </View>

        {/* Selected Date Info */}
        <View className="px-4 pb-4">
          <Text className={`text-lg font-semibold mb-3 ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
            {new Date(selectedDate).toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </Text>

          {/* Events */}
          {selectedDateEvents.length > 0 && (
            <View className="mb-4">
              <Text className={`text-base font-medium mb-2 ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
                Events
              </Text>
              {selectedDateEvents.map(event => (
                <EventChip key={event.id} event={event} />
              ))}
            </View>
          )}

          {/* Pre-Confessions */}
          {selectedDatePreConfessions.length > 0 && (
            <View className="mb-4">
              <Text className={`text-base font-medium mb-2 ${isDemonActive ? 'text-white' : 'text-text-primary'}`}>
                Scheduled Confessions
              </Text>
              {selectedDatePreConfessions.map(preConfession => (
                <PreConfessionCard key={preConfession.id} preConfession={preConfession} />
              ))}
            </View>
          )}

          {/* Empty State */}
          {selectedDateEvents.length === 0 && selectedDatePreConfessions.length === 0 && (
            <View className="items-center py-8">
              <Ionicons 
                name="calendar-outline" 
                size={48} 
                color={isDemonActive ? '#9CA3AF' : '#6B7280'} 
              />
              <Text className={`text-base mt-2 ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
                No events or confessions
              </Text>
              <Text className={`text-sm mt-1 text-center ${isDemonActive ? 'text-text-tertiary' : 'text-text-tertiary'}`}>
                Schedule a confession for this date
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
