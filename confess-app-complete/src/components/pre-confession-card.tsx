import React from 'react';
import { Clock, Bell } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface PreConfessionCardProps {
  eventName: string;
  eventDate: string;
  isScheduled?: boolean;
  onSchedule?: () => void;
}

export function PreConfessionCard({ 
  eventName, 
  eventDate, 
  isScheduled = false,
  onSchedule 
}: PreConfessionCardProps) {
  return (
    <Card className="p-4 border-dashed border-2 border-purple-200 bg-purple-50/50">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
          <Clock className="h-5 w-5 text-purple-600" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-purple-900">Pre-Confess</h4>
            {isScheduled && (
              <Badge variant="outline" className="text-xs text-purple-600 border-purple-300">
                <Bell className="h-3 w-3 mr-1" />
                Scheduled
              </Badge>
            )}
          </div>
          <p className="text-sm text-purple-700 mb-2">
            {eventName} • {eventDate}
          </p>
          <p className="text-xs text-purple-600 mb-3">
            Share your vibe or intention before the event
          </p>
          {!isScheduled ? (
            <Button 
              onClick={onSchedule}
              size="sm"
              variant="outline"
              className="border-purple-300 text-purple-700 hover:bg-purple-100"
            >
              Schedule Pre-Confession
            </Button>
          ) : (
            <p className="text-xs text-purple-600">
              You'll be reminded to confess after the event
            </p>
          )}
        </div>
      </div>
    </Card>
  );
}
