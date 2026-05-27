'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/primitives/Button';
import { useConfig } from '@/contexts/ConfigContext';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const pathname = usePathname();
  const { config } = useConfig();

  const navItems = [
    { href: '/', label: config?.TAB_LABELS.swing || 'Swing', icon: '⚖️' },
    { href: '/plur', label: config?.TAB_LABELS.right || 'PLUR', icon: '💚' },
    { href: '/notso', label: config?.TAB_LABELS.left || 'Not-So', icon: '🔴' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-ink">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="text-2xl">🎭</div>
              <span className="text-xl font-bold gradient-text">Rave Confessions</span>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                    isActive(item.href)
                      ? 'bg-plurPinkTransparent text-plurPink'
                      : 'text-textSecondary hover:text-textPrimary hover:bg-surfaceHover'
                  )}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>

            {/* Right side - Login/Profile */}
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                Login
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden border-t border-border">
            <nav className="flex space-x-1 py-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors flex-1 justify-center',
                    isActive(item.href)
                      ? 'bg-plurPinkTransparent text-plurPink'
                      : 'text-textSecondary hover:text-textPrimary hover:bg-surfaceHover'
                  )}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-surface">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <div className="text-xl">🎭</div>
              <span className="text-sm text-textSecondary">
                © 2024 Rave Confessions. Anonymous & PLUR.
              </span>
            </div>
            <div className="flex space-x-6 text-sm text-textTertiary">
              <Link href="/about" className="hover:text-textPrimary transition-colors">
                About
              </Link>
              <Link href="/privacy" className="hover:text-textPrimary transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-textPrimary transition-colors">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
