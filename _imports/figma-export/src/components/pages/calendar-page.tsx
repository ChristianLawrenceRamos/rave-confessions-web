import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/tabs';
import { Card } from '../ui/card';
import { EventChip } from '../event-chip';
import { PreConfessionCard } from '../pre-confession-card';
import { Badge } from '../ui/badge';

const mockEvents = [
  { id: '1', name: 'Techno Night @ Warehouse', date: 'Fri, Oct 11', venue: 'The Warehouse', distance: '2.3 mi' },
  { id: '2', name: 'Bass Festival 2025', date: 'Sat, Oct 12', venue: 'City Arena', distance: '5.1 mi' },
  { id: '3', name: 'Sunset Beach Rave', date: 'Sun, Oct 13', venue: 'Ocean Beach', distance: '8.7 mi' },
];

export function CalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  
  const monthYear = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  
  // Generate calendar days
  const getDaysInMonth = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    
    return days;
  };
  
  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };
  
  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };
  
  const isToday = (day: number | null) => {
    if (!day) return false;
    const today = new Date();
    return today.getDate() === day && 
           today.getMonth() === currentMonth.getMonth() && 
           today.getFullYear() === currentMonth.getFullYear();
  };
  
  const hasConfessions = (day: number | null) => {
    // Mock data - some days have confessions
    if (!day) return false;
    return [5, 8, 10, 15, 18, 22].includes(day);
  };

  return (
    <div className="space-y-4 pb-20">
      <Tabs defaultValue="confessions" className="w-full">
        <div className="px-4 pt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="confessions">My Confessions</TabsTrigger>
            <TabsTrigger value="events">Events Nearby</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="confessions" className="px-4 space-y-4">
          {/* Month Navigation */}
          <Card className="p-4">
            <div className="flex items-center justify-between mb-4">
              <Button variant="ghost" size="sm" onClick={prevMonth}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <h3>{monthYear}</h3>
              <Button variant="ghost" size="sm" onClick={nextMonth}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            
            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                <div key={i} className="text-center text-xs text-muted-foreground py-2">
                  {day}
                </div>
              ))}
              
              {getDaysInMonth().map((day, i) => (
                <button
                  key={i}
                  onClick={() => day && setSelectedDate(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day))}
                  disabled={!day}
                  className={`
                    aspect-square flex flex-col items-center justify-center rounded-lg text-sm relative
                    ${!day ? 'invisible' : ''}
                    ${isToday(day) ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}
                    ${hasConfessions(day) ? 'font-medium' : ''}
                  `}
                >
                  {day}
                  {hasConfessions(day) && (
                    <span className="absolute bottom-1 w-1 h-1 bg-purple-600 rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </Card>
          
          {selectedDate && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3>
                  {selectedDate.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </h3>
                <Badge variant="secondary">3 confessions</Badge>
              </div>
              <p className="text-sm text-muted-foreground text-center py-8">
                Select a date with a dot to view confessions
              </p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="events" className="px-4 space-y-3">
          <div className="mb-4">
            <h3 className="mb-1">Upcoming Raves & Concerts</h3>
            <p className="text-sm text-muted-foreground">Near you</p>
          </div>
          
          {mockEvents.map((event) => (
            <EventChip
              key={event.id}
              name={event.name}
              date={event.date}
              venue={event.venue}
              distance={event.distance}
            />
          ))}
          
          <div className="pt-4">
            <h4 className="mb-3">Pre-Confess</h4>
            <PreConfessionCard
              eventName="Techno Night @ Warehouse"
              eventDate="Fri, Oct 11"
              onSchedule={() => {}}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
