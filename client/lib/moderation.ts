// Content moderation utilities

export interface ModerationResult {
  ok: boolean;
  reason?: string;
  category?: 'hate' | 'harassment' | 'pii' | 'selfharm' | 'spam';
}

/**
 * Validate confession text content
 */
export function validateConfession(text: string): ModerationResult {
  // Check if text is empty or too short
  if (!text || typeof text !== 'string') {
    return { ok: false, reason: 'Confession text is required' };
  }
  
  const trimmedText = text.trim();
  
  if (trimmedText.length < 3) {
    return { ok: false, reason: 'Confession must be at least 3 characters long' };
  }
  
  if (trimmedText.length > 1000) {
    return { ok: false, reason: 'Confession must be less than 1000 characters' };
  }
  
  // Check for prohibited content categories
  const prohibitedCategories = {
    hate: ['hate', 'hateful', 'racist', 'sexist', 'homophobic', 'transphobic', 'nazi'],
    harassment: ['harass', 'bully', 'threaten', 'intimidate', 'stalk', 'harassment'],
    pii: ['email', 'phone', 'address', 'ssn', 'credit card', 'password', '@gmail', '@yahoo', '@hotmail'],
    selfharm: ['suicide', 'kill myself', 'self harm', 'hurt myself', 'end it all', 'cut myself'],
    spam: ['spam', 'scam', 'fake', 'click here', 'buy now', 'free money', 'follow me', 'subscribe']
  };
  
  const lowerText = trimmedText.toLowerCase();
  for (const [category, words] of Object.entries(prohibitedCategories)) {
    for (const word of words) {
      if (lowerText.includes(word)) {
        return { 
          ok: false, 
          reason: 'Confession contains prohibited content',
          category: category as ModerationResult['category']
        };
      }
    }
  }
  
  // Check for excessive repetition
  const words = trimmedText.split(/\s+/);
  if (words.length > 3) {
    const wordCounts = new Map<string, number>();
    for (const word of words) {
      const lowerWord = word.toLowerCase();
      wordCounts.set(lowerWord, (wordCounts.get(lowerWord) || 0) + 1);
    }
    
    for (const [word, count] of wordCounts) {
      if (count > Math.ceil(words.length / 3)) {
        return { ok: false, reason: 'Confession contains excessive repetition' };
      }
    }
  }
  
  // Check for suspicious patterns
  const suspiciousPatterns = [
    /https?:\/\/[^\s]+/g, // URLs
    /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}/g, // Email addresses
    /(?:\d{3}-?)?\d{3}-?\d{4}/g, // Phone numbers
  ];
  
  for (const pattern of suspiciousPatterns) {
    if (pattern.test(trimmedText)) {
      return { ok: false, reason: 'Confession contains suspicious content' };
    }
  }
  
  return { ok: true };
}

/**
 * Sanitize confession text for analytics - SHA-256 hash only
 */
export async function sanitizeForAnalytics(text: string): Promise<string> {
  if (!text || typeof text !== 'string') {
    return '';
  }
  
  // Use Web Crypto API for SHA-256 hashing
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  
  return hashHex;
}

/**
 * Check if confession needs manual review
 */
export function needsManualReview(text: string): boolean {
  const reviewKeywords = [
    'moderator', 'admin', 'report', 'complaint', 'issue',
    'help', 'support', 'contact', 'email', 'phone'
  ];
  
  const lowerText = text.toLowerCase();
  return reviewKeywords.some(keyword => lowerText.includes(keyword));
}

/**
 * Get moderation flags for a confession
 */
export function getModerationFlags(text: string): string[] {
  const flags: string[] = [];
  
  if (!text || typeof text !== 'string') {
    return ['invalid-content'];
  }
  
  const validation = validateConfession(text);
  if (!validation.ok) {
    flags.push('validation-failed');
  }
  
  if (needsManualReview(text)) {
    flags.push('needs-review');
  }
  
  return flags;
}
