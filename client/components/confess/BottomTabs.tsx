import React from 'react';
import { Home, Calendar, User } from 'lucide-react';
import { useTime } from '../../hooks/useTime';

interface BottomTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  className?: string;
}

export function BottomTabs({ activeTab, onTabChange, className }: BottomTabsProps) {
  const { demonStatus } = useTime();

  const tabs = [
    { id: '/', label: 'Home', icon: Home },
    { id: '/daily', label: 'Daily', icon: Calendar },
    { id: '/demon', label: 'Demon', icon: () => <span className="text-lg">🕯️</span> },
    { id: '/archive', label: 'Archive', icon: Calendar },
    { id: '/profile', label: 'Profile', icon: User }
  ];

  return (
    <div className={`bottom-tabs ${className || ''}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-around py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const isDemonTab = tab.id === '/demon';
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col items-center justify-center py-2 px-3 min-h-[44px] transition-all duration-200 ${
                  isActive 
                    ? 'text-brand' 
                    : isDemonTab && demonStatus.isActive
                    ? 'text-orange-400'
                    : 'text-text-secondary'
                }`}
                aria-label={tab.label}
                aria-current={isActive ? 'page' : undefined}
              >
                <div className={`transition-transform duration-200 ${
                  isActive ? 'scale-110' : ''
                }`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium mt-1">{tab.label}</span>
                {isDemonTab && demonStatus.isActive && (
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
