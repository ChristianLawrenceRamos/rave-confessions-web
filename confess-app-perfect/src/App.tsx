import React, { useState, useEffect, Suspense } from 'react';
import { Plus, RotateCcw, List, LayoutGrid } from 'lucide-react';
import { AppHeader } from './components/app-header';
import { BottomNavigation } from './components/bottom-navigation';
import { VenueScopeToggle } from './components/venue-scope-toggle';
import { CategoryChips } from './components/category-chips';
import { SwipeableConfessionCard } from './components/swipeable-confession-card';
import { ConfessionCard } from './components/confession-card';
import { ComposeModal } from './components/compose-modal';
import { SearchModal } from './components/search-modal';
import { FilterModal, FilterOptions } from './components/filter-modal';
import { CalendarPage } from './components/pages/calendar-page';
import { DailyPage } from './components/pages/daily-page';
import { DemonPage } from './components/pages/demon-page';
import { ProfilePage } from './components/pages/profile-page';
import { ArchivePage } from './components/pages/archive-page';
import { Button } from './components/ui/button';
import { Tabs, TabsList, TabsTrigger } from './components/ui/tabs';
import { toast } from 'sonner';
// Lazy load Toaster to avoid useTheme hook issues
const Toaster = React.lazy(() => import('./components/ui/sonner').then(m => ({ default: m.Toaster })));

// Confession type
interface Confession {
  id: string;
  content: string;
  category: string;
  timestamp: string;
  likes: number;
  dislikes: number;
  isDaily: boolean;
  isDemon: boolean;
  hasPoop: boolean;
  isAutoModerated: boolean;
  hasVoice?: boolean;
  voiceEffect?: 'none' | 'reverb' | 'pitch-up' | 'echo';
  voiceDuration?: number;
}

// Mock data for confessions
const mockConfessions: Confession[] = [
  {
    id: '1',
    content: "I've been to 30+ raves this year but still can't tell the difference between techno and house. I just vibe and pretend to know.",
    category: 'Raves & Concerts',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    likes: 142,
    dislikes: 23,
    isDaily: false,
    isDemon: false,
    hasPoop: true,
    isAutoModerated: false,
    hasVoice: true,
    voiceEffect: 'reverb',
    voiceDuration: 25
  },
  {
    id: '2',
    content: "I left a festival headliner set early to take a nap in my car. Best sleep of my life. No regrets.",
    category: 'Raves & Concerts',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    likes: 89,
    dislikes: 12,
    isDaily: false,
    isDemon: false,
    hasPoop: false,
    isAutoModerated: false
  },
  {
    id: '3',
    content: "I've been using the same festival wristband from 2 years ago. Cut it off carefully and re-wear it every time. My little trophy.",
    category: 'Raves & Concerts',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    likes: 234,
    dislikes: 45,
    isDaily: false,
    isDemon: false,
    hasPoop: false,
    isAutoModerated: false,
    hasVoice: true,
    voiceEffect: 'pitch-up',
    voiceDuration: 18
  },
  {
    id: '4',
    content: "I told my roommate I was going to bed early but I'm actually eating ice cream and watching reality TV at 2 AM. This is my third bowl.",
    category: 'Roommates',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    likes: 67,
    dislikes: 156,
    isDaily: false,
    isDemon: false,
    hasPoop: false,
    isAutoModerated: false
  }
];

const categories = [
  'Raves & Concerts',
  'Relationships',
  'Work',
  'School',
  'Family',
  'Roommates',
  'Overthinking',
  'Mental Health',
  'Gaming & Sports',
  'Travel',
  'Food',
  'Nightlife',
  'Random'
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [venueScope, setVenueScope] = useState<'inside' | 'outside'>('inside');
  const [activeCategory, setActiveCategory] = useState('Raves & Concerts');
  const [viewMode, setViewMode] = useState<'cards' | 'list'>('cards');
  const [confessions, setConfessions] = useState(mockConfessions);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [isDemonHours, setIsDemonHours] = useState(false);
  const [userVotes, setUserVotes] = useState<Record<string, 'like' | 'dislike'>>({});
  const [swipedCards, setSwipedCards] = useState<Set<string>>(new Set());
  const [showArchive, setShowArchive] = useState(false);
  
  // Search and Filter state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({
    sortBy: 'newest',
    scope: 'inside',
    categories: [],
    dateRange: 'all'
  });

  // Check if it's demon hours (3-4 AM)
  useEffect(() => {
    const checkDemonHours = () => {
      const now = new Date();
      const hour = now.getHours();
      setIsDemonHours(hour >= 3 && hour < 4);
    };

    checkDemonHours();
    const interval = setInterval(checkDemonHours, 60000);

    return () => clearInterval(interval);
  }, []);

  // Filter confessions based on venue scope, category, search, and filters
  const filteredConfessions = confessions.filter(confession => {
    // Don't show swiped cards
    if (swipedCards.has(confession.id)) return false;
    
    // Search filter
    if (searchQuery && !confession.content.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !confession.category.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    
    // Apply filters
    // Scope filter
    if (filters.scope === 'inside' && confession.category !== 'Raves & Concerts') return false;
    if (filters.scope === 'outside' && confession.category === 'Raves & Concerts') return false;
    
    // Category filter
    if (filters.categories.length > 0 && !filters.categories.includes(confession.category)) return false;
    
    // Date range filter
    const confessionDate = new Date(confession.timestamp);
    const now = new Date();
    const daysDiff = Math.floor((now.getTime() - confessionDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (filters.dateRange === 'today' && daysDiff > 0) return false;
    if (filters.dateRange === 'week' && daysDiff > 7) return false;
    if (filters.dateRange === 'month' && daysDiff > 30) return false;
    
    // Venue scope filter (for home page)
    if (venueScope === 'inside') {
      return confession.category === 'Raves & Concerts';
    } else {
      return confession.category === activeCategory;
    }
  }).sort((a, b) => {
    // Sort by filter
    if (filters.sortBy === 'newest') {
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    } else if (filters.sortBy === 'popular') {
      return b.likes - a.likes;
    } else if (filters.sortBy === 'most-reacted') {
      return (b.likes + b.dislikes) - (a.likes + a.dislikes);
    }
    return 0;
  });

  const handleSwipe = (confessionId: string, direction: 'like' | 'dislike') => {
    setSwipedCards(prev => new Set([...prev, confessionId]));
    setUserVotes(prev => ({ ...prev, [confessionId]: direction }));
    
    setConfessions(prev => prev.map(confession => {
      if (confession.id !== confessionId) return confession;
      
      const newLikes = direction === 'like' ? confession.likes + 1 : confession.likes;
      const newDislikes = direction === 'dislike' ? confession.dislikes + 1 : confession.dislikes;
      
      return { ...confession, likes: newLikes, dislikes: newDislikes };
    }));
  };

  const handleVote = (confessionId: string, voteType: 'like' | 'dislike') => {
    const currentVote = userVotes[confessionId];
    
    const newVotes = { ...userVotes };
    if (currentVote === voteType) {
      delete newVotes[confessionId];
    } else {
      newVotes[confessionId] = voteType;
    }
    setUserVotes(newVotes);

    setConfessions(prev => prev.map(confession => {
      if (confession.id !== confessionId) return confession;

      let newLikes = confession.likes;
      let newDislikes = confession.dislikes;

      if (currentVote === 'like') newLikes--;
      if (currentVote === 'dislike') newDislikes--;

      if (currentVote !== voteType) {
        if (voteType === 'like') newLikes++;
        if (voteType === 'dislike') newDislikes++;
      }

      return { ...confession, likes: newLikes, dislikes: newDislikes };
    }));
  };

  const handleResetStack = () => {
    setSwipedCards(new Set());
  };

  const handleSubmitConfession = (
    content: string, 
    category: string, 
    hasVoice?: boolean, 
    voiceEffect?: 'none' | 'reverb' | 'pitch-up' | 'echo',
    voiceDuration?: number
  ) => {
    const newConfession: Confession = {
      id: Date.now().toString(),
      content,
      category,
      timestamp: new Date().toISOString(),
      likes: 0,
      dislikes: 0,
      isDaily: false,
      isDemon: isDemonHours,
      hasPoop: Math.random() > 0.7,
      isAutoModerated: false,
      hasVoice,
      voiceEffect,
      voiceDuration
    };

    setConfessions(prev => [newConfession, ...prev]);
    
    // Show success toast
    if (hasVoice) {
      toast.success('Voice confession posted! 🎤', {
        description: 'Your confession with voice has been shared anonymously.'
      });
    } else {
      toast.success('Confession posted!', {
        description: 'Your confession has been shared anonymously.'
      });
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query) {
      toast.info(`Searching for: "${query}"`, {
        description: 'Results will update automatically'
      });
    }
  };

  const handleApplyFilters = (newFilters: FilterOptions) => {
    setFilters(newFilters);
    toast.success('Filters applied', {
      description: 'Feed updated with your preferences'
    });
  };

  const handleKeepAutoConfession = (id: string) => {
    setConfessions(prev => prev.map(confession => 
      confession.id === id ? { ...confession, isAutoModerated: false } : confession
    ));
    toast.success('Kept! Poop streak +1 💩', {
      description: 'Your auto-confession has been saved.'
    });
  };

  const handleDeleteAutoConfession = (id: string) => {
    setConfessions(prev => prev.filter(confession => confession.id !== id));
    toast.info('Auto-confession deleted', {
      description: 'The confession has been removed.'
    });
  };

  // Archive view
  if (showArchive) {
  return (
      <div className="min-h-screen bg-background">
        <AppHeader 
          onSearchClick={() => setIsSearchOpen(true)}
          onFilterClick={() => setIsFilterOpen(true)}
          onArchiveClick={() => setShowArchive(false)}
        />
        <ArchivePage />
        <BottomNavigation 
          activeTab={activeTab} 
          onTabChange={setActiveTab}
          isDemonHours={isDemonHours}
        />
        
        {/* Search Modal */}
        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onSearch={handleSearch}
        />
        
        {/* Filter Modal */}
        <FilterModal
          isOpen={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
          onApplyFilters={handleApplyFilters}
          currentFilters={filters}
        />
      </div>
    );
  }

  // Render page content based on active tab
  const renderPageContent = () => {
    switch (activeTab) {
      case 'daily':
        return <DailyPage />;
      
      case 'calendar':
        return <CalendarPage />;
      
      case 'demon':
        return <DemonPage isDemonHours={isDemonHours} />;
      
      case 'profile':
        return <ProfilePage />;
      
      case 'home':
      default:
        return (
          <>
            {/* Venue Scope Toggle */}
            <VenueScopeToggle 
              activeScope={venueScope}
              onScopeChange={setVenueScope}
            />

            {/* Category Chips - Only show when Outside */}
            {venueScope === 'outside' && (
              <CategoryChips
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
              />
            )}

            {/* View Mode Toggle */}
            <div className="px-4 py-2 flex items-center justify-between border-b border-border">
              <p className="text-sm text-muted-foreground">
                {venueScope === 'inside' ? 'Raves & Concerts' : activeCategory}
              </p>
              <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
                <Button
                  variant={viewMode === 'cards' ? 'secondary' : 'ghost'}
                  size="sm"
                  className="h-7 px-2"
                  onClick={() => setViewMode('cards')}
                >
                  <LayoutGrid className="h-3 w-3" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                  size="sm"
                  className="h-7 px-2"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-3 w-3" />
                </Button>
              </div>
      </div>

            {/* Confessions Feed */}
            <div className="px-4 py-4">
              {filteredConfessions.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">
                    {swipedCards.size > 0 ? "You've seen all confessions!" : 'No confessions found.'}
                  </p>
                  {swipedCards.size > 0 && (
                    <Button onClick={handleResetStack} variant="outline" size="sm">
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Reset Stack
                    </Button>
                  )}
                </div>
              ) : viewMode === 'cards' ? (
                <div className="relative h-[500px]">
                  {filteredConfessions.slice(0, 3).map((confession, index) => (
                    <div
                      key={confession.id}
                      className="absolute top-0 left-0 right-0"
                      style={{
                        zIndex: 3 - index,
                        transform: `translateY(${index * 8}px) scale(${1 - index * 0.05})`,
                        opacity: 1 - index * 0.2,
                      }}
                    >
                      {index === 0 ? (
                        <SwipeableConfessionCard
                          {...confession}
                          onSwipe={handleSwipe}
                          onKeepAutoConfession={handleKeepAutoConfession}
                          onDeleteAutoConfession={handleDeleteAutoConfession}
                        />
                      ) : (
                        <div className="w-full pointer-events-none">
                          <div className="p-4 space-y-3 rounded-lg border bg-card">
                            <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                              <p className="text-sm">Next confession...</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                  
                  <div className="absolute -bottom-8 left-0 right-0 text-center">
                    <span className="text-xs text-muted-foreground">
                      {filteredConfessions.length} confession{filteredConfessions.length !== 1 ? 's' : ''} remaining
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredConfessions.map((confession) => (
                    <ConfessionCard
                      key={confession.id}
                      {...confession}
                      isLiked={userVotes[confession.id] === 'like'}
                      isDisliked={userVotes[confession.id] === 'dislike'}
                      onVote={handleVote}
                      onKeepAutoConfession={handleKeepAutoConfession}
                      onDeleteAutoConfession={handleDeleteAutoConfession}
                    />
                  ))}
                </div>
              )}
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader 
        onSearchClick={() => setIsSearchOpen(true)}
        onFilterClick={() => setIsFilterOpen(true)}
        onArchiveClick={() => setShowArchive(true)}
      />
      
      <main className="max-w-md mx-auto pb-20">
        {renderPageContent()}
      </main>

      {/* Floating Action Button - Only on home, daily, and demon tabs */}
      {['home', 'daily', 'demon'].includes(activeTab) && (
        <Button
          onClick={() => setIsComposeOpen(true)}
          className="fixed bottom-20 right-4 h-14 w-14 rounded-full shadow-lg z-30"
          size="lg"
        >
          <Plus className="h-6 w-6" />
        </Button>
      )}

      {/* Bottom Navigation */}
      <BottomNavigation 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        isDemonHours={isDemonHours}
      />

      {/* Compose Modal */}
      <ComposeModal
        isOpen={isComposeOpen}
        onClose={() => setIsComposeOpen(false)}
        onSubmit={handleSubmitConfession}
        categories={venueScope === 'inside' ? ['Raves & Concerts'] : categories}
        venueScope={venueScope}
      />
      
      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSearch={handleSearch}
      />
      
      {/* Filter Modal */}
      <FilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApplyFilters={handleApplyFilters}
        currentFilters={filters}
      />
      
      {/* Toast Notifications */}
      <Suspense fallback={null}>
        <Toaster />
      </Suspense>
    </div>
  );
}
