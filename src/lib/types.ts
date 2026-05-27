// Core types for the Confess app

export type User = {
  id: string;
  alias?: string;
  timezone?: string;
  // Daily system
  dailyOptIn: boolean;
  dailyWindow?: "18-20" | "20-22" | "22-24";
  streak?: number;
  lastDailyAt?: string;   // ISO date
  credits: number;        // extra same-day normal posts
  normalPostsToday: number;
  // Demon Hours
  demonOptIn?: boolean;
  lastDemonAt?: string;   // ISO date
  demonStreak?: number;   // optional future use
  // Auto-confession / Poop streak
  poopStreak?: number;
  lastPoopAt?: string;
  showPoopBadge?: boolean;
};

export type Confession = {
  id: string;
  text: string;
  createdAt: string;
  category: string; // merged labels (see Section 3)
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
};

// Merged categories as specified in requirements
export const CATEGORIES = [
  "All",
  "Raves & Concerts",
  "College & Campus",
  "Work",
  "Relationships",
  "Family",
  "Roommates",
  "Overthinking",
  "Mental Health",
  "Gaming & Sports",
  "Travel",
  "Food",
  "Nightlife",
  "Random"
] as const;

export type Category = typeof CATEGORIES[number];

// Legacy category mapping for migration
export const LEGACY_CATEGORY_MAP: Record<string, Category> = {
  "Rave": "Raves & Concerts",
  "Concerts": "Raves & Concerts",
  "College": "College & Campus",
  "Campus Life": "College & Campus",
  "Gaming": "Gaming & Sports",
  "Sports": "Gaming & Sports",
  "Food & Nightlife": "Food", // Default to Food, can be overridden by tags
};

// Posting modes
export type PostMode = "normal" | "daily" | "demon";

// Feed types
export type FeedType = "all" | "daily" | "demon";

// Theme for demon hours
export type DemonTheme = {
  bg: string;
  text: string;
};

// Archive data structure
export type ArchiveData = Record<string, Confession[]>;

// API response types
export type ApiResponse<T> = {
  data?: T;
  error?: string;
  success: boolean;
};

// Vote direction
export type VoteDirection = "up" | "down";

// Daily window options
export type DailyWindow = "18-20" | "20-22" | "22-24";

// User preferences
export type UserPreferences = {
  timezone: string;
  dailyOptIn: boolean;
  dailyWindow?: DailyWindow;
  demonOptIn?: boolean;
};
