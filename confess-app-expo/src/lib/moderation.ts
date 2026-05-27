// Moderation and Content Validation for Confess App

export interface ModerationResult {
  ok: boolean;
  reason?: string;
  category?: "hate" | "harassment" | "pii" | "selfharm" | "spam" | "inappropriate";
}

// Banned words and patterns
const BANNED_PATTERNS = [
  // Hate speech
  /\b(slur1|slur2|hate|harass|threaten)\b/i,
  
  // Self-harm
  /\b(kill\s+myself|suicide|self\s*harm)\b/i,
  
  // Personal Information
  /\b(email|phone|address|ssn|credit\s*card|password)\b/i,
  /@(gmail|yahoo|hotmail|outlook)\.com/i,
  /https?:\/\//i,
  
  // Spam
  /\b(spam|scam|fake|click\s+here|buy\s+now|free\s+money|follow\s+me|subscribe)\b/i,
  
  // Inappropriate content
  /\b(sexual|explicit|nsfw)\b/i,
];

export function validateConfession(text: string): ModerationResult {
  // Check for empty or too short content
  if (!text || text.trim().length < 3) {
    return {
      ok: false,
      reason: "Confession must be at least 3 characters long",
      category: "inappropriate"
    };
  }
  
  // Check for too long content
  if (text.length > 500) {
    return {
      ok: false,
      reason: "Confession must be less than 500 characters",
      category: "inappropriate"
    };
  }
  
  // Check against banned patterns
  for (const pattern of BANNED_PATTERNS) {
    if (pattern.test(text)) {
      return {
        ok: false,
        reason: "Content contains prohibited material",
        category: getCategoryForPattern(pattern)
      };
    }
  }
  
  // Check for excessive repetition
  if (hasExcessiveRepetition(text)) {
    return {
      ok: false,
      reason: "Content contains excessive repetition",
      category: "spam"
    };
  }
  
  // Check for all caps (spam-like)
  const capsRatio = (text.match(/[A-Z]/g) || []).length / text.length;
  if (capsRatio > 0.7 && text.length > 20) {
    return {
      ok: false,
      reason: "Content contains too many capital letters",
      category: "spam"
    };
  }
  
  return { ok: true };
}

function getCategoryForPattern(pattern: RegExp): ModerationResult["category"] {
  const patternStr = pattern.toString();
  
  if (patternStr.includes('hate|harass|threaten')) return 'hate';
  if (patternStr.includes('kill|suicide|self')) return 'selfharm';
  if (patternStr.includes('email|phone|address')) return 'pii';
  if (patternStr.includes('spam|scam|fake')) return 'spam';
  if (patternStr.includes('sexual|explicit')) return 'inappropriate';
  
  return 'inappropriate';
}

function hasExcessiveRepetition(text: string): boolean {
  const words = text.toLowerCase().split(/\s+/);
  const wordCounts = new Map<string, number>();
  
  for (const word of words) {
    if (word.length > 3) { // Only check words longer than 3 characters
      const count = wordCounts.get(word) || 0;
      wordCounts.set(word, count + 1);
      
      if (count + 1 > 3) { // More than 3 repetitions
        return true;
      }
    }
  }
  
  return false;
}

export function sanitizeForAnalytics(text: string): string {
  // Simple hash function for analytics (in production, use crypto.subtle.digest)
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    const char = text.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return hash.toString(36);
}

export function getModerationMessage(category: ModerationResult["category"]): string {
  switch (category) {
    case 'hate':
      return 'Content contains hateful language';
    case 'harassment':
      return 'Content contains harassing language';
    case 'pii':
      return 'Content contains personal information';
    case 'selfharm':
      return 'Content contains self-harm references';
    case 'spam':
      return 'Content appears to be spam';
    case 'inappropriate':
      return 'Content is inappropriate';
    default:
      return 'Content violates community guidelines';
  }
}

export function isModerationCategoryBlocked(category: ModerationResult["category"]): boolean {
  return category !== null && category !== undefined;
}
