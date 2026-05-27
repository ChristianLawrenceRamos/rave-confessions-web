import React from 'react';
import { Home, Calendar, Sparkles, User, Flame } from 'lucide-react';

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isDemonHours?: boolean;
}

export function BottomNavigation({ activeTab, onTabChange, isDemonHours = false }: BottomNavigationProps) {
  const tabs = [
    { id: 'daily', label: 'Daily', icon: Sparkles },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'home', label: 'Home', icon: Home },
    { id: 'demon', label: 'Demon', icon: Flame },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t border-border z-40">
      <div className="max-w-md mx-auto px-4 py-2">
        <div className="flex items-center justify-around">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const isDemon = tab.id === 'demon';
            const isHome = tab.id === 'home';
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
                  isActive 
                    ? 'text-primary' 
                    : 'text-muted-foreground hover:text-foreground'
                } ${isHome ? 'scale-110' : ''}`}
              >
                <div className={`relative ${isDemon && isDemonHours ? 'animate-pulse' : ''}`}>
                  {isDemon && isDemonHours ? (
                    <span className="text-xl">🕯️</span>
                  ) : (
                    <Icon className={`${isHome ? 'h-6 w-6' : 'h-5 w-5'}`} />
                  )}
                  {isDemon && isDemonHours && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-orange-500 rounded-full" />
                  )}
                </div>
                <span className="text-xs">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
