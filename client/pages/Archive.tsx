import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useConfessions } from '../hooks/useConfessions';

interface DayViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  date: Date;
  confessions: any[];
}

function DayViewModal({ isOpen, onClose, date, confessions }: DayViewModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute bottom-0 left-0 right-0 bg-surface rounded-t-2xl shadow-2xl animate-slide-up max-h-[80vh] overflow-hidden">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">
              {date.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </h3>
            <button
              onClick={onClose}
              className="touch-target text-text-secondary hover:text-text-primary transition-colors"
            >
              ✕
            </button>
          </div>
          
          <div className="space-y-4 max-h-[60vh] overflow-y-auto">
            {confessions.length === 0 ? (
              <p className="text-text-secondary text-center py-8">No confessions on this day.</p>
            ) : (
              confessions.map((confession) => (
                <div key={confession.id} className="p-4 border border-stroke rounded-xl">
                  <p className="text-text-primary mb-2">{confession.text}</p>
                  <div className="flex items-center justify-between text-sm text-text-secondary">
                    <span>{confession.category}</span>
                    <span>{confession.timestamp}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Archive() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [isDayModalOpen, setIsDayModalOpen] = useState(false);
  const { confessions } = useConfessions();

  const today = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Get first day of month and number of days
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();

  // Generate calendar days
  const calendarDays = [];
  
  // Empty cells for days before month starts
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(null);
  }
  
  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(new Date(year, month, day));
  }

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(newDate.getMonth() - 1);
      } else {
        newDate.setMonth(newDate.getMonth() + 1);
      }
      return newDate;
    });
  };

  const getConfessionsForDay = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return confessions.filter(conf => {
      const confDate = new Date(conf.createdAt).toISOString().split('T')[0];
      return confDate === dateStr;
    });
  };

  const handleDayClick = (date: Date) => {
    setSelectedDay(date);
    setIsDayModalOpen(true);
  };

  const isToday = (date: Date) => {
    return date.toDateString() === today.toDateString();
  };

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-text-primary">Archive</h1>
        <button
          onClick={() => navigateMonth('prev')}
          className="touch-target p-2 rounded-lg border border-stroke bg-surface hover:bg-stroke/50 transition-colors"
          aria-label="Previous month"
        >
          <ChevronLeft className="h-5 w-5 text-text-secondary" />
        </button>
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-text-primary">
          {monthNames[month]} {year}
        </h2>
        <button
          onClick={() => navigateMonth('next')}
          className="touch-target p-2 rounded-lg border border-stroke bg-surface hover:bg-stroke/50 transition-colors"
          aria-label="Next month"
        >
          <ChevronRight className="h-5 w-5 text-text-secondary" />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="bg-surface border border-stroke rounded-2xl p-6">
        {/* Day headers */}
        <div className="grid grid-cols-7 gap-2 mb-4">
          {dayNames.map(day => (
            <div key={day} className="text-center text-sm font-medium text-text-secondary py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-2">
          {calendarDays.map((date, index) => {
            if (!date) {
              return <div key={index} className="h-12" />;
            }

            const dayConfessions = getConfessionsForDay(date);
            const hasConfessions = dayConfessions.length > 0;

            return (
              <button
                key={date.toISOString()}
                onClick={() => handleDayClick(date)}
                className={`relative h-12 rounded-lg border transition-colors ${
                  isToday(date)
                    ? 'border-brand bg-brand/10 text-brand font-semibold'
                    : hasConfessions
                    ? 'border-stroke bg-surface hover:bg-stroke/50 text-text-primary'
                    : 'border-transparent hover:bg-stroke/30 text-text-secondary'
                }`}
                aria-label={`${date.getDate()}${hasConfessions ? `, ${dayConfessions.length} confessions` : ''}`}
              >
                <span className="text-sm">{date.getDate()}</span>
                {hasConfessions && (
                  <div className="absolute -top-1 -right-1 bg-brand text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    📝
                  </div>
                )}
                {hasConfessions && dayConfessions.length > 1 && (
                  <span className="absolute bottom-0 right-1 text-xs font-medium">
                    {dayConfessions.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Day View Modal */}
      <DayViewModal
        isOpen={isDayModalOpen}
        onClose={() => setIsDayModalOpen(false)}
        date={selectedDay || new Date()}
        confessions={selectedDay ? getConfessionsForDay(selectedDay) : []}
      />
    </div>
  );
}
