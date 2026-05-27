// Core Data Types for Confess App

export interface User {
  id: string;
  alias?: string;
  timezone?: string;
  // Daily system
  dailyOptIn: boolean;
  dailyWindow?: "18-20" | "20-22" | "22-24";
  streak?: number;
  lastDailyAt?: string;
  credits: number;
  normalPostsToday: number;
  // Demon Hours
  demonOptIn?: boolean;
  lastDemonAt?: string;
  demonStreak?: number;
  // Auto-confession / Poop streak
  poopStreak?: number;
  lastPoopAt?: string;
  showPoopBadge?: boolean;
  // Profile
  avatarUrl?: string;
  preferredScope: 'inside' | 'outside';
  showDailyStreak: boolean;
  showPoopStreak: boolean;
  poopBadgePublic: boolean;
}

export interface Confession {
  id: string;
  text: string;
  createdAt: string;
  category: Category;
  tags?: { event?: string; place?: string };
  votes: { up: number; down: number };
  hasVoted?: "up" | "down" | null;
  // Daily
  isDaily?: boolean;
  dailyDateISO?: string;
  // Demon Hour
  isDemonHour?: boolean;
  demonDateISO?: string;
  // Ownership + moderation audit
  ownerId?: string;
  reports?: number;
  __autoConfession?: boolean;
  // Voice features
  audioUrl?: string;
  audioEffect?: 'none' | 'reverb' | 'pitch_up' | 'echo';
  // Scope
  scope: 'inside' | 'outside';
}

export type Category = 
  | "All"
  | "Raves & Concerts"
  | "College & Campus"
  | "Work"
  | "Relationships"
  | "Family"
  | "Roommates"
  | "Overthinking"
  | "Mental Health"
  | "Gaming & Sports"
  | "Travel"
  | "Food"
  | "Nightlife"
  | "Random";

export interface Vote {
  confessionId: string;
  userId: string;
  dir: 'up' | 'down';
  createdAt: string;
}

export interface Report {
  id: number;
  confessionId: string;
  reporterId: string;
  reason?: string;
  createdAt: string;
}

export interface Streak {
  userId: string;
  dailyStreak: number;
  lastDaily?: string;
  poopStreak: number;
  lastPoop?: string;
}

export interface Event {
  id: string;
  name: string;
  venue?: string;
  city?: string;
  startDate: string;
  endDate?: string;
  createdAt: string;
  distance?: number;
}

export interface PreConfession {
  id: string;
  userId: string;
  text: string;
  category: Category;
  scheduledFor: string;
  eventId?: string;
  createdAt: string;
}

// Navigation Types
export type RootTabParamList = {
  Daily: undefined;
  Calendar: undefined;
  Home: undefined;
  Demon: undefined;
  Profile: undefined;
};

export type StackParamList = {
  Main: undefined;
  Compose: { mode: 'normal' | 'daily' | 'demon' };
  Search: undefined;
  Filter: undefined;
  Archive: undefined;
  DayView: { date: string };
  EventDetail: { eventId: string };
};

// Component Props Types
export interface ConfessionCardProps {
  confession: Confession;
  onVote: (id: string, direction: 'up' | 'down') => void;
  onReport: (id: string) => void;
  onKeepAutoConfession?: (id: string) => void;
  onDeleteAutoConfession?: (id: string) => void;
  isAuthor?: boolean;
  className?: string;
}

export interface SwipeableConfessionCardProps {
  confession: Confession;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  onDoubleTap: () => void;
  onVote: (id: string, direction: 'up' | 'down') => void;
  onReport: (id: string) => void;
  isActive: boolean;
  className?: string;
}

export interface ComposeModalProps {
  isVisible: boolean;
  onClose: () => void;
  mode: 'normal' | 'daily' | 'demon';
  onSubmit: (data: PostConfessionData) => Promise<void>;
}

export interface VoiceRecorderProps {
  onRecorded: (uri: string) => void;
  onError?: (error: string) => void;
  className?: string;
}

export interface VoicePlayerProps {
  uri: string;
  effect?: 'none' | 'pitch_up' | 'reverb' | 'echo';
  className?: string;
}

export interface PostConfessionData {
  text: string;
  category: Category;
  mode: 'normal' | 'daily' | 'demon';
  tags?: { event?: string; place?: string };
  audioUri?: string;
  audioEffect?: 'none' | 'pitch_up' | 'reverb' | 'echo';
  scope: 'inside' | 'outside';
}

// Hook Types
export interface UseConfessionsReturn {
  confessions: Confession[];
  loading: boolean;
  error: string | null;
  fetchConfessions: (category?: Category, scope?: 'inside' | 'outside') => Promise<void>;
  vote: (id: string, direction: 'up' | 'down') => Promise<void>;
  report: (id: string) => Promise<void>;
  addConfession: (data: PostConfessionData) => Promise<void>;
  keepAutoConfession: (id: string) => Promise<void>;
  deleteConfession: (id: string) => Promise<void>;
}

export interface UseStreaksReturn {
  dailyStreak: number;
  poopStreak: number;
  hasPostedToday: boolean;
  credits: number;
  incrementDailyOnPost: () => void;
  updatePoopStreakOnKeep: () => void;
  resetAtMidnight: () => void;
}

export interface UseTimeReturn {
  isDemonActive: boolean;
  timeUntilNextHour: { hours: number; minutes: number };
  currentHour: number;
  timezone: string;
}

// Theme Types
export interface Theme {
  colors: {
    primary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    success: string;
    danger: string;
    warning: string;
  };
  isDark: boolean;
}

// Audio Types
export interface AudioRecording {
  uri: string;
  duration: number;
  size: number;
}

export interface VoiceEffect {
  id: string;
  name: string;
  description: string;
  icon: string;
}

// Calendar Types
export interface CalendarDay {
  date: string;
  confessions: Confession[];
  hasEvents: boolean;
  events: Event[];
}

export interface MonthData {
  year: number;
  month: number;
  days: CalendarDay[];
}

// Search and Filter Types
export interface SearchFilters {
  query?: string;
  category?: Category;
  scope?: 'inside' | 'outside';
  sortBy?: 'newest' | 'oldest' | 'popular';
  dateRange?: {
    start: string;
    end: string;
  };
}

export interface SearchResult {
  confessions: Confession[];
  total: number;
  hasMore: boolean;
}
