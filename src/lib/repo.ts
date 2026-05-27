// Repository adapter for confession operations
// This is a mock implementation - in production, this would interface with your actual database

import { Confession, User, PostMode, ArchiveData, VoteDirection, LEGACY_CATEGORY_MAP } from './types';
import { validateConfession } from './moderation';
import { isDemonActive, onDemonPostSuccess } from './demon';
import { onDailyPostSuccess, onNormalPostSuccess, canPostNormal, canPostDaily } from './daily';
import { formatLocalDate, getUserTimezone } from './date';
import { getAutoConfession } from './autoconfession';
import { updatePoopStreakOnKeep, resetPoopStreakIfMissed } from './poop';
import { trackDemonAutoConfession, trackPoopStreakIncrement, trackConfessionSubmit, trackVote, trackReport } from './analytics';

// Mock user data - in production, this would come from your database
const mockUser: User = {
  id: 'user-1',
  alias: 'Anonymous',
  timezone: 'America/New_York',
  dailyOptIn: true,
  dailyWindow: '22-24',
  streak: 0,
  credits: 0,
  normalPostsToday: 0,
  demonOptIn: true,
  poopStreak: 0,
  showPoopBadge: false
};

// Mock confessions data
const mockConfessions: Confession[] = [
  {
    id: 'conf-1',
    text: 'I confess that I love staying up late reading confessions like these.',
    createdAt: new Date().toISOString(),
    category: 'Random',
    votes: { up: 5, down: 2 },
    isDaily: false,
    isDemonHour: false,
    reports: 0,
    ownerId: 'user-1'
  },
  {
    id: 'conf-2',
    text: 'I confess that I pretended to be sick to skip work and binge-watch Netflix all day.',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    category: 'Work',
    votes: { up: 12, down: 3 },
    isDaily: false,
    isDemonHour: false,
    reports: 0,
    ownerId: 'user-2'
  },
  {
    id: 'conf-3',
    text: 'I confess that I have a secret playlist of songs I only listen to when I\'m alone.',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    category: 'Random',
    votes: { up: 8, down: 1 },
    isDaily: false,
    isDemonHour: false,
    reports: 0,
    ownerId: 'user-3'
  },
  {
    id: 'conf-4',
    text: 'I confess that I ate my roommate\'s leftovers and blamed it on the cat.',
    createdAt: new Date(Date.now() - 10800000).toISOString(),
    category: 'Roommates',
    votes: { up: 15, down: 2 },
    isDaily: false,
    isDemonHour: false,
    reports: 0,
    ownerId: 'user-4'
  },
  {
    id: 'conf-5',
    text: 'I confess that I pooped my pants.',
    createdAt: new Date(Date.now() - 14400000).toISOString(),
    category: 'Random',
    votes: { up: 3, down: 7 },
    isDaily: false,
    isDemonHour: false,
    reports: 0,
    ownerId: 'user-1',
    __autoConfession: true
  }
];

/**
 * Get feed of confessions, optionally filtered by category
 */
export async function getFeed(category?: string): Promise<Confession[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  let filteredConfessions = mockConfessions;
  
  if (category && category !== 'All') {
    filteredConfessions = mockConfessions.filter(conf => conf.category === category);
  }
  
  // Sort by creation date (newest first)
  return filteredConfessions.sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

/**
 * Submit a new confession
 */
export async function submitConfession(payload: {
  text: string;
  category: string;
  tags?: { event?: string; place?: string };
  mode: PostMode;
}): Promise<Confession> {
  const now = new Date();
  const timezone = getUserTimezone();
  
  // Validate confession text
  const validation = validateConfession(payload.text);
  
  // Check posting permissions and handle auto-confession
  let finalText = payload.text.trim();
  let isAutoConfession = false;
  
  if (payload.mode === 'demon') {
    if (!isDemonActive(now, timezone)) {
      throw new Error('Demon Hours are only active from 3-4 AM local time');
    }
    
    // During Demon Hours, if validation fails, replace with auto-confession
    if (!validation.isValid) {
      finalText = getAutoConfession();
      isAutoConfession = true;
      
      // Track the auto-confession event
      await trackDemonAutoConfession(
        mockUser.id, 
        formatLocalDate(now, timezone), 
        validation.category || 'unknown'
      );
    }
  } else {
    // Outside Demon Hours, enforce normal validation
    if (!validation.isValid) {
      throw new Error(validation.error || 'Invalid confession');
    }
    
    if (payload.mode === 'daily') {
      if (!canPostDaily(mockUser, now, timezone)) {
        throw new Error('Daily confession already posted today');
      }
    } else { // normal mode
      if (!canPostNormal(mockUser, now, timezone)) {
        throw new Error('Daily limit reached. Complete your daily confession to unlock more posts.');
      }
    }
  }
  
  // Create new confession
  const newConfession: Confession = {
    id: `conf-${Date.now()}`,
    text: finalText,
    createdAt: now.toISOString(),
    category: payload.category,
    tags: payload.tags,
    votes: { up: 0, down: 0 },
    reports: 0,
    ownerId: mockUser.id,
    __autoConfession: isAutoConfession,
    ...(payload.mode === 'daily' && {
      isDaily: true,
      dailyDateISO: formatLocalDate(now, timezone)
    }),
    ...(payload.mode === 'demon' && {
      isDemonHour: true,
      demonDateISO: formatLocalDate(now, timezone)
    })
  };
  
  // Add to mock data
  mockConfessions.unshift(newConfession);
  
  // Update user state based on mode
  if (payload.mode === 'demon') {
    const { user } = onDemonPostSuccess(mockUser, now, timezone);
    Object.assign(mockUser, user);
  } else if (payload.mode === 'daily') {
    const { user } = onDailyPostSuccess(mockUser, now, timezone);
    Object.assign(mockUser, user);
  } else {
    const { user } = onNormalPostSuccess(mockUser, now, timezone);
    Object.assign(mockUser, user);
  }
  
  // Track the submission
  await trackConfessionSubmit(
    mockUser.id,
    payload.mode,
    payload.category,
    isAutoConfession
  );
  
  return newConfession;
}

/**
 * Vote on a confession
 */
export async function vote(id: string, direction: VoteDirection): Promise<Confession> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const confession = mockConfessions.find(c => c.id === id);
  if (!confession) {
    throw new Error('Confession not found');
  }
  
  // Update vote counts
  const updatedConfession = {
    ...confession,
    votes: {
      up: confession.votes.up + (direction === 'up' ? 1 : 0),
      down: confession.votes.down + (direction === 'down' ? 1 : 0)
    },
    hasVoted: direction
  };
  
  // Update in mock data
  const index = mockConfessions.findIndex(c => c.id === id);
  if (index !== -1) {
    mockConfessions[index] = updatedConfession;
  }
  
  // Track the vote
  await trackVote(mockUser.id, id, direction, confession.category);
  
  return updatedConfession;
}

/**
 * Report a confession
 */
export async function report(id: string): Promise<void> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const confession = mockConfessions.find(c => c.id === id);
  if (!confession) {
    throw new Error('Confession not found');
  }
  
  // Increment report count
  confession.reports = (confession.reports || 0) + 1;
  
  // Track the report
  await trackReport(mockUser.id, id, confession.category);
}

/**
 * Keep an auto-confession (updates poop streak)
 */
export async function keepAutoConfession(id: string): Promise<void> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const confession = mockConfessions.find(c => c.id === id);
  if (!confession) {
    throw new Error('Confession not found');
  }
  
  if (!confession.__autoConfession) {
    throw new Error('Not an auto-confession');
  }
  
  if (confession.ownerId !== mockUser.id) {
    throw new Error('Not authorized to modify this confession');
  }
  
  // Update poop streak
  const now = new Date();
  const timezone = getUserTimezone();
  const { user } = updatePoopStreakOnKeep(mockUser, now, timezone);
  Object.assign(mockUser, user);
  
  // Track the poop streak increment
  await trackPoopStreakIncrement(
    mockUser.id,
    formatLocalDate(now, timezone),
    user.poopStreak || 0
  );
}

/**
 * Delete a confession
 */
export async function deleteConfession(id: string): Promise<void> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const confession = mockConfessions.find(c => c.id === id);
  if (!confession) {
    throw new Error('Confession not found');
  }
  
  if (confession.ownerId !== mockUser.id) {
    throw new Error('Not authorized to delete this confession');
  }
  
  // Remove from mock data
  const index = mockConfessions.findIndex(c => c.id === id);
  if (index !== -1) {
    mockConfessions.splice(index, 1);
  }
}

/**
 * Get archive data by month
 */
export async function getArchiveByMonth(year: number, month: number): Promise<ArchiveData> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0, 23, 59, 59);
  
  const monthConfessions = mockConfessions.filter(conf => {
    const confDate = new Date(conf.createdAt);
    return confDate >= startDate && confDate <= endDate;
  });
  
  // Group by date
  const archiveData: ArchiveData = {};
  monthConfessions.forEach(conf => {
    const dateKey = new Date(conf.createdAt).toISOString().split('T')[0];
    if (!archiveData[dateKey]) {
      archiveData[dateKey] = [];
    }
    archiveData[dateKey].push(conf);
  });
  
  return archiveData;
}

/**
 * Get today's daily confessions
 */
export async function getTodayDailyFeed(dateISO: string): Promise<Confession[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return mockConfessions.filter(conf => 
    conf.isDaily && conf.dailyDateISO === dateISO
  );
}

/**
 * Get demon hour confessions for a specific date
 */
export async function getDemonFeed(dateISO: string): Promise<Confession[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return mockConfessions.filter(conf => 
    conf.isDemonHour && conf.demonDateISO === dateISO
  );
}

/**
 * Get current user data
 */
export async function getCurrentUser(): Promise<User> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 50));
  
  return { ...mockUser };
}

/**
 * Update user preferences
 */
export async function updateUserPreferences(preferences: Partial<User>): Promise<User> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  Object.assign(mockUser, preferences);
  return { ...mockUser };
}

/**
 * Map legacy category values to new merged categories
 */
export function mapLegacyCategory(legacyCategory: string, tags?: { event?: string; place?: string }): string {
  // Handle special case for "Food & Nightlife"
  if (legacyCategory === 'Food & Nightlife') {
    if (tags?.place && ['bar', 'club', 'pub', 'nightclub'].includes(tags.place.toLowerCase())) {
      return 'Nightlife';
    }
    return 'Food';
  }
  
  // Map other legacy categories
  const mappedCategory = LEGACY_CATEGORY_MAP[legacyCategory];
  return mappedCategory || legacyCategory;
}

