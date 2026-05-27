import React from 'react';
import { Sparkles } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

interface DailyBannerProps {
  question: string;
  onSubmit: () => void;
}

export function DailyBanner({ question, onSubmit }: DailyBannerProps) {
  return (
    <Card className="p-4 bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-purple-900 mb-1">Today's Daily</h3>
          <p className="text-sm text-purple-700 mb-3">{question}</p>
          <Button 
            onClick={onSubmit}
            size="sm"
            className="bg-purple-600 hover:bg-purple-700"
          >
            Answer & See Others
          </Button>
        </div>
      </div>
    </Card>
  );
}
