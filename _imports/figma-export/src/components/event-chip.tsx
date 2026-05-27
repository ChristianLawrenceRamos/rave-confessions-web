import React from 'react';
import { Calendar, MapPin, Navigation } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface EventChipProps {
  name: string;
  date: string;
  venue: string;
  distance?: string;
  onClick?: () => void;
}

export function EventChip({ name, date, venue, distance, onClick }: EventChipProps) {
  return (
    <Card 
      className="p-3 hover:bg-muted/50 transition-colors cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <h4 className="mb-1">{name}</h4>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {date}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {venue}
            </span>
          </div>
        </div>
        {distance && (
          <Badge variant="secondary" className="text-xs">
            <Navigation className="h-3 w-3 mr-1" />
            {distance}
          </Badge>
        )}
      </div>
    </Card>
  );
}
