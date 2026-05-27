'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/primitives/Button';
import { Badge } from '@/components/primitives/Badge';
import { isDemonActive, getDemonStatus, demonTheme } from '@/lib/demon';
import { getUserTimezone } from '@/lib/date';

interface AppHeaderProps {
  className?: string;
}

export function AppHeader({ className }: AppHeaderProps) {
  const pathname = usePathname();
  const [demonStatus, setDemonStatus] = useState(getDemonStatus(getUserTimezone()));
  const [timeRemaining, setTimeRemaining] = useState<string>('');

  // Update demon status every second
  useEffect(() => {
    const interval = setInterval(() => {
      const status = getDemonStatus(getUserTimezone());
      setDemonStatus(status);
      
      if (status.isActive && status.timeRemaining) {
        const minutes = Math.floor(status.timeRemaining / 60000);
        const seconds = Math.floor((status.timeRemaining % 60000) / 1000);
        setTimeRemaining(`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
      } else {
        setTimeRemaining('');
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const handleDemonChipClick = () => {
    if (demonStatus.isActive) {
      // Navigate to demon feed
      window.location.href = '/demon';
    } else {
      // Show info modal
      alert('Demon Hours return at 3 a.m. local time.');
    }
  };

  const theme = demonTheme(demonStatus.isActive);

  return (
    <header 
      className={cn(
        'sticky top-0 z-50 w-full border-b bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/60 transition-all duration-300',
        demonStatus.isActive && 'border-white/10',
        className
      )}
      style={demonStatus.isActive ? { background: theme.bg } : undefined}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-2 transition-all duration-300"
            style={{ color: theme.text }}
          >
            <div className="text-2xl relative">
              🎭
              {demonStatus.isActive && (
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              )}
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Confess
            </span>
          </Link>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1">
            <Link
              href="/"
              className={cn(
                'flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                isActive('/')
                  ? 'bg-pink-500/10 text-pink-500'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
              )}
            >
              <span>All</span>
            </Link>
            
            <Link
              href="/daily"
              className={cn(
                'flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                isActive('/daily')
                  ? 'bg-pink-500/10 text-pink-500'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
              )}
            >
              <span>Daily</span>
            </Link>

            {/* Demon Hours Chip */}
            <button
              onClick={handleDemonChipClick}
              className={cn(
                'flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300',
                demonStatus.isActive
                  ? 'bg-red-500/20 text-red-400 border border-red-500/30 shadow-lg shadow-red-500/10'
                  : 'text-gray-500 hover:text-gray-300 hover:bg-gray-800/50 opacity-60'
              )}
            >
              <span>🕯️</span>
              <span>Demon Hours</span>
              {demonStatus.isActive && timeRemaining && (
                <Badge variant="outline" className="text-xs bg-red-500/20 text-red-400 border-red-500/30">
                  {timeRemaining}
                </Badge>
              )}
            </button>
          </nav>

          {/* Right side - Calendar and User */}
          <div className="flex items-center space-x-4">
            {/* Calendar Icon */}
            <Link href="/archive">
              <Button 
                variant="outline" 
                size="sm"
                className="p-2"
                style={demonStatus.isActive ? { borderColor: 'rgba(255,255,255,0.2)', color: theme.text } : undefined}
              >
                📅
              </Button>
            </Link>
            
            {/* User Menu */}
            <Button 
              variant="outline" 
              size="sm"
              style={demonStatus.isActive ? { borderColor: 'rgba(255,255,255,0.2)', color: theme.text } : undefined}
            >
              Profile
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-gray-700/50">
          <nav className="flex space-x-1 py-2">
            <Link
              href="/"
              className={cn(
                'flex items-center justify-center px-3 py-2 rounded-lg text-sm font-medium transition-colors flex-1',
                isActive('/')
                  ? 'bg-pink-500/10 text-pink-500'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
              )}
            >
              All
            </Link>
            
            <Link
              href="/daily"
              className={cn(
                'flex items-center justify-center px-3 py-2 rounded-lg text-sm font-medium transition-colors flex-1',
                isActive('/daily')
                  ? 'bg-pink-500/10 text-pink-500'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
              )}
            >
              Daily
            </Link>

            <button
              onClick={handleDemonChipClick}
              className={cn(
                'flex items-center justify-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex-1',
                demonStatus.isActive
                  ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                  : 'text-gray-500 hover:text-gray-300 hover:bg-gray-800/50 opacity-60'
              )}
            >
              🕯️
              {demonStatus.isActive && timeRemaining && (
                <span className="ml-1 text-xs">({timeRemaining})</span>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
