import React, { useState } from 'react';
import { AppHeader } from '../components/confess/AppHeader';
import { BottomTabs } from '../components/confess/BottomTabs';
import { Fab } from '../components/confess/Fab';
import { ComposeSheet } from '../components/confess/ComposeSheet';
import { useTime } from '../hooks/useTime';
import { useConfessions } from '../hooks/useConfessions';

interface AppLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function AppLayout({ children, activeTab, onTabChange }: AppLayoutProps) {
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [composeMode, setComposeMode] = useState<'normal' | 'daily' | 'demon'>('normal');
  const { demonStatus } = useTime();
  const { addConfession } = useConfessions();

  const handleFabClick = () => {
    // Determine compose mode based on current tab
    let mode: 'normal' | 'daily' | 'demon' = 'normal';
    
    switch (activeTab) {
      case '/daily':
        mode = 'daily';
        break;
      case '/demon':
        if (demonStatus.isActive) {
          mode = 'demon';
        } else {
          // Show toast that demon hours are not active
          alert('Demon Hours are only active from 3-4 AM local time.');
          return;
        }
        break;
      default:
        mode = 'normal';
    }
    
    setComposeMode(mode);
    setIsComposeOpen(true);
  };

  const handleComposeSubmit = async (data: any) => {
    try {
      await addConfession(data);
      setIsComposeOpen(false);
    } catch (error) {
      console.error('Failed to submit confession:', error);
      throw error;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <AppHeader />
      
      {/* Main Content */}
      <main className="pb-20 pt-4">
        {children}
      </main>
      
      {/* Bottom Tabs */}
      <BottomTabs activeTab={activeTab} onTabChange={onTabChange} />
      
      {/* FAB */}
      <Fab onClick={handleFabClick} />
      
      {/* Compose Sheet */}
      <ComposeSheet
        isOpen={isComposeOpen}
        onClose={() => setIsComposeOpen(false)}
        onSubmit={handleComposeSubmit}
        mode={composeMode}
      />
    </div>
  );
}
