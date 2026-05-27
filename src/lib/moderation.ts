// Content moderation utilities

/**
 * Validate confession text content
 * Same rules apply to all modes (normal/daily/demon)
 */
export function validateConfession(text: string): { isValid: boolean; error?: string; category?: string } {
  // Check if text is empty or too short
  if (!text || typeof text !== 'string') {
    return { isValid: false, error: 'Confession text is required' };
  }
  
  const trimmedText = text.trim();
  
  if (trimmedText.length === 0) {
    return { isValid: false, error: 'Confession text cannot be empty' };
  }
  
  if (trimmedText.length < 10) {
    return { isValid: false, error: 'Confession must be at least 10 characters long' };
  }
  
  if (trimmedText.length > 1000) {
    return { isValid: false, error: 'Confession must be less than 1000 characters' };
  }
  
  // Check for prohibited content categories
  const prohibitedCategories = {
    hate: ['hate', 'hateful', 'racist', 'sexist', 'homophobic', 'transphobic'],
    harassment: ['harass', 'bully', 'threaten', 'intimidate', 'stalk'],
    pii: ['email', 'phone', 'address', 'ssn', 'credit card', 'password'],
    selfharm: ['suicide', 'kill myself', 'self harm', 'hurt myself', 'end it all'],
    spam: ['spam', 'scam', 'fake', 'click here', 'buy now', 'free money']
  };
  
  const lowerText = trimmedText.toLowerCase();
  for (const [category, words] of Object.entries(prohibitedCategories)) {
    for (const word of words) {
      if (lowerText.includes(word)) {
        return { 
          isValid: false, 
          error: 'Confession contains prohibited content',
          category 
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
    
    // Check if any word appears more than 30% of the time
    const maxAllowed = Math.ceil(words.length * 0.3);
    for (const [word, count] of wordCounts) {
      if (count > maxAllowed && word.length > 3) {
        return { isValid: false, error: 'Confession contains excessive repetition' };
      }
    }
  }
  
  // Check for suspicious patterns (basic spam detection)
  const suspiciousPatterns = [
    /(.)\1{4,}/, // 5+ repeated characters
    /https?:\/\/[^\s]+/gi, // URLs (might want to allow some)
    /\b\d{10,}\b/, // Long number sequences (phone numbers, etc.)
  ];
  
  for (const pattern of suspiciousPatterns) {
    if (pattern.test(trimmedText)) {
      return { isValid: false, error: 'Confession contains suspicious content' };
    }
  }
  
  return { isValid: true, category: 'clean' };
}

/**
 * Sanitize confession text for display
 */
export function sanitizeConfession(text: string): string {
  if (!text || typeof text !== 'string') {
    return '';
  }
  
  // Basic HTML sanitization (remove script tags, etc.)
  let sanitized = text
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '');
  
  // Trim whitespace
  sanitized = sanitized.trim();
  
  return sanitized;
}

/**
 * Check if confession might need manual review
 */
export function needsManualReview(text: string): boolean {
  if (!text || typeof text !== 'string') {
    return true;
  }
  
  const lowerText = text.toLowerCase();
  
  // Keywords that might need review
  const reviewKeywords = [
    'suicide', 'kill myself', 'self harm', 'hurt myself',
    'bomb', 'weapon', 'violence', 'threat',
    'illegal', 'drug', 'underage', 'minor'
  ];
  
  for (const keyword of reviewKeywords) {
    if (lowerText.includes(keyword)) {
      return true;
    }
  }
  
  // Check for excessive caps
  const capsCount = (text.match(/[A-Z]/g) || []).length;
  const totalLetters = (text.match(/[A-Za-z]/g) || []).length;
  
  if (totalLetters > 0 && capsCount / totalLetters > 0.7) {
    return true;
  }
  
  // Check for excessive punctuation
  const punctuationCount = (text.match(/[!?.]{2,}/g) || []).length;
  if (punctuationCount > 2) {
    return true;
  }
  
  return false;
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
  if (!validation.isValid) {
    flags.push('validation-failed');
  }
  
  if (needsManualReview(text)) {
    flags.push('needs-review');
  }
  
  return flags;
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
