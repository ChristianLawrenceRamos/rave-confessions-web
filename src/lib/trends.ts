// 3-Dimensional Data Layer for adaptive theming and analytics

export type ZodiacSign = 
  | 'Aries' | 'Taurus' | 'Gemini' | 'Cancer' 
  | 'Leo' | 'Virgo' | 'Libra' | 'Scorpio' 
  | 'Sagittarius' | 'Capricorn' | 'Aquarius' | 'Pisces';

export type ThemeVariant = 'default' | 'warm' | 'cool' | 'bold' | 'reflective' | 'mystical';

export interface MoodMetrics {
  sentiment: number; // -1 to 1
  engagement: number; // 0 to 1 (upvotes vs total votes)
  intensity: number; // 0 to 1 (based on text length and keywords)
}

export interface TrendData {
  time: {
    date: string;
    hour: number;
    dayOfWeek: number;
    season: 'spring' | 'summer' | 'fall' | 'winter';
  };
  zodiac: {
    sign: ZodiacSign;
    element: 'fire' | 'earth' | 'air' | 'water';
    modality: 'cardinal' | 'fixed' | 'mutable';
  };
  mood: MoodMetrics;
}

export interface AdaptiveTheme {
  variant: ThemeVariant;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  moodPrompt: string;
}

// Zodiac sign data
const ZODIAC_DATA: Record<ZodiacSign, { startMonth: number; startDay: number; element: string; modality: string }> = {
  Aries: { startMonth: 3, startDay: 21, element: 'fire', modality: 'cardinal' },
  Taurus: { startMonth: 4, startDay: 20, element: 'earth', modality: 'fixed' },
  Gemini: { startMonth: 5, startDay: 21, element: 'air', modality: 'mutable' },
  Cancer: { startMonth: 6, startDay: 21, element: 'water', modality: 'cardinal' },
  Leo: { startMonth: 7, startDay: 23, element: 'fire', modality: 'fixed' },
  Virgo: { startMonth: 8, startDay: 23, element: 'earth', modality: 'mutable' },
  Libra: { startMonth: 9, startDay: 23, element: 'air', modality: 'cardinal' },
  Scorpio: { startMonth: 10, startDay: 23, element: 'water', modality: 'fixed' },
  Sagittarius: { startMonth: 11, startDay: 22, element: 'fire', modality: 'mutable' },
  Capricorn: { startMonth: 12, startDay: 22, element: 'earth', modality: 'cardinal' },
  Aquarius: { startMonth: 1, startDay: 20, element: 'air', modality: 'fixed' },
  Pisces: { startMonth: 2, startDay: 19, element: 'water', modality: 'mutable' }
};

/**
 * Get current zodiac sign based on date
 */
export function getCurrentZodiac(date: Date = new Date()): ZodiacSign {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  
  // Handle year boundary (Capricorn and Aquarius)
  if (month === 12 && day >= 22) return 'Capricorn';
  if (month === 1 && day < 20) return 'Capricorn';
  
  // Check each sign
  for (const [sign, data] of Object.entries(ZODIAC_DATA)) {
    if (month === data.startMonth) {
      if (day >= data.startDay) {
        return sign as ZodiacSign;
      }
    } else if (month === data.startMonth + 1 || (data.startMonth === 12 && month === 1)) {
      // Check if we're in the next month but before the next sign starts
      const nextSignIndex = Object.keys(ZODIAC_DATA).indexOf(sign) + 1;
      const nextSign = Object.keys(ZODIAC_DATA)[nextSignIndex] || Object.keys(ZODIAC_DATA)[0];
      const nextSignData = ZODIAC_DATA[nextSign as ZodiacSign];
      
      if (month === 1 && nextSignData.startMonth === 1 && day < nextSignData.startDay) {
        return sign as ZodiacSign;
      } else if (month !== 1 && day < nextSignData.startDay) {
        return sign as ZodiacSign;
      }
    }
  }
  
  // Default fallback
  return 'Aries';
}

/**
 * Get theme variant for zodiac sign
 */
export function getThemeForZodiac(sign: ZodiacSign): AdaptiveTheme {
  const data = ZODIAC_DATA[sign];
  
  switch (sign) {
    case 'Aries':
    case 'Leo':
    case 'Sagittarius': // Fire signs
      return {
        variant: 'bold',
        primaryColor: '#DC2626', // Red
        secondaryColor: '#FEF3C7', // Amber
        accentColor: '#F59E0B', // Orange
        moodPrompt: 'What bold truth are you ready to share today?'
      };
      
    case 'Taurus':
    case 'Virgo':
    case 'Capricorn': // Earth signs
      return {
        variant: 'warm',
        primaryColor: '#059669', // Green
        secondaryColor: '#FEF3C7', // Amber
        accentColor: '#D97706', // Brown
        moodPrompt: 'What grounded wisdom can you offer today?'
      };
      
    case 'Gemini':
    case 'Libra':
    case 'Aquarius': // Air signs
      return {
        variant: 'cool',
        primaryColor: '#2563EB', // Blue
        secondaryColor: '#E0E7FF', // Light blue
        accentColor: '#7C3AED', // Purple
        moodPrompt: 'What intellectual insight are you processing?'
      };
      
    case 'Cancer':
    case 'Scorpio':
    case 'Pisces': // Water signs
      return {
        variant: 'reflective',
        primaryColor: '#7C3AED', // Purple
        secondaryColor: '#E0E7FF', // Light purple
        accentColor: '#2563EB', // Blue
        moodPrompt: 'What emotional truth is calling to you?'
      };
      
    default:
      return {
        variant: 'default',
        primaryColor: '#6D28D9',
        secondaryColor: '#F3F4F6',
        accentColor: '#EC4899',
        moodPrompt: 'What\'s on your mind today?'
      };
  }
}

/**
 * Compute mood trend for a day based on confessions
 */
export function computeMoodTrend(confessions: Array<{ text: string; votes: { up: number; down: number } }>): MoodMetrics {
  if (confessions.length === 0) {
    return { sentiment: 0, engagement: 0, intensity: 0 };
  }
  
  let totalSentiment = 0;
  let totalEngagement = 0;
  let totalIntensity = 0;
  
  confessions.forEach(confession => {
    // Simple sentiment analysis based on keywords
    const positiveWords = ['love', 'happy', 'joy', 'excited', 'amazing', 'wonderful', 'grateful', 'blessed'];
    const negativeWords = ['sad', 'angry', 'frustrated', 'disappointed', 'hurt', 'scared', 'worried', 'stressed'];
    
    const text = confession.text.toLowerCase();
    const positiveCount = positiveWords.filter(word => text.includes(word)).length;
    const negativeCount = negativeWords.filter(word => text.includes(word)).length;
    
    // Sentiment score (-1 to 1)
    const sentiment = (positiveCount - negativeCount) / Math.max(positiveCount + negativeCount, 1);
    totalSentiment += sentiment;
    
    // Engagement score (0 to 1)
    const totalVotes = confession.votes.up + confession.votes.down;
    const engagement = totalVotes > 0 ? confession.votes.up / totalVotes : 0.5;
    totalEngagement += engagement;
    
    // Intensity score (0 to 1) based on text length and emotional words
    const intensity = Math.min(confession.text.length / 500, 1) * 0.7 + 
                     ((positiveCount + negativeCount) / Math.max(confession.text.split(' ').length, 1)) * 0.3;
    totalIntensity += intensity;
  });
  
  return {
    sentiment: totalSentiment / confessions.length,
    engagement: totalEngagement / confessions.length,
    intensity: totalIntensity / confessions.length
  };
}

/**
 * Combine 3D data to generate adaptive theme and prompt
 */
export function combine3D(
  time: { date: string; hour: number; dayOfWeek: number },
  zodiac: ZodiacSign,
  mood: MoodMetrics
): { themeVariant: ThemeVariant; dailyPromptSeed: string; adaptiveTheme: AdaptiveTheme } {
  const baseTheme = getThemeForZodiac(zodiac);
  
  // Adjust theme based on mood
  let themeVariant = baseTheme.variant;
  if (mood.sentiment > 0.3) {
    themeVariant = 'warm';
  } else if (mood.sentiment < -0.3) {
    themeVariant = 'reflective';
  } else if (mood.intensity > 0.7) {
    themeVariant = 'bold';
  }
  
  // Generate daily prompt seed based on zodiac and mood
  const prompts = {
    high_sentiment: [
      'What brought you joy today?',
      'What are you grateful for?',
      'What made you smile?',
      'What positive energy are you feeling?'
    ],
    low_sentiment: [
      'What challenge are you working through?',
      'What lesson are you learning?',
      'What growth opportunity do you see?',
      'What support do you need?'
    ],
    high_intensity: [
      'What powerful truth are you holding?',
      'What transformation are you experiencing?',
      'What bold step are you considering?',
      'What fire is burning inside you?'
    ],
    default: [
      'What\'s on your mind today?',
      'What thought is circling?',
      'What reflection calls to you?',
      'What truth wants to be shared?'
    ]
  };
  
  let promptCategory = 'default';
  if (mood.sentiment > 0.3) {
    promptCategory = 'high_sentiment';
  } else if (mood.sentiment < -0.3) {
    promptCategory = 'low_sentiment';
  } else if (mood.intensity > 0.7) {
    promptCategory = 'high_intensity';
  }
  
  const selectedPrompts = prompts[promptCategory as keyof typeof prompts];
  const promptIndex = Math.floor(Math.random() * selectedPrompts.length);
  const dailyPromptSeed = selectedPrompts[promptIndex];
  
  return {
    themeVariant,
    dailyPromptSeed,
    adaptiveTheme: {
      ...baseTheme,
      variant: themeVariant,
      moodPrompt: dailyPromptSeed
    }
  };
}

/**
 * Get constellation insights for a time period
 */
export function getConstellationInsights(
  startDate: Date,
  endDate: Date,
  confessions: Array<{ createdAt: string; votes: { up: number; down: number }; text: string }>
): {
  dominantSign: ZodiacSign;
  moodTrend: MoodMetrics;
  peakHours: number[];
  themeRecommendation: AdaptiveTheme;
} {
  // Group confessions by date and compute trends
  const dateGroups: Record<string, typeof confessions> = {};
  confessions.forEach(confession => {
    const date = new Date(confession.createdAt).toISOString().split('T')[0];
    if (!dateGroups[date]) {
      dateGroups[date] = [];
    }
    dateGroups[date].push(confession);
  });
  
  // Find dominant zodiac sign for the period
  const signCounts: Record<ZodiacSign, number> = {} as any;
  Object.keys(dateGroups).forEach(date => {
    const zodiac = getCurrentZodiac(new Date(date));
    signCounts[zodiac] = (signCounts[zodiac] || 0) + 1;
  });
  
  const dominantSign = Object.entries(signCounts).reduce((a, b) => 
    signCounts[a[0] as ZodiacSign] > signCounts[b[0] as ZodiacSign] ? a : b
  )[0] as ZodiacSign;
  
  // Compute overall mood trend
  const moodTrend = computeMoodTrend(confessions);
  
  // Find peak activity hours
  const hourCounts: Record<number, number> = {};
  confessions.forEach(confession => {
    const hour = new Date(confession.createdAt).getHours();
    hourCounts[hour] = (hourCounts[hour] || 0) + 1;
  });
  
  const peakHours = Object.entries(hourCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 3)
    .map(([hour]) => parseInt(hour));
  
  // Get theme recommendation
  const themeRecommendation = combine3D(
    { date: startDate.toISOString(), hour: 12, dayOfWeek: startDate.getDay() },
    dominantSign,
    moodTrend
  ).adaptiveTheme;
  
  return {
    dominantSign,
    moodTrend,
    peakHours,
    themeRecommendation
  };
}
