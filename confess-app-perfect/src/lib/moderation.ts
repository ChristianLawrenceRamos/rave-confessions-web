// Content moderation logic

const BANNED_WORDS = [
  // Add your banned words here
  // Example: 'hate', 'violence', etc.
];

const BANNED_PATTERNS = [
  // Add regex patterns for banned content
];

/**
 * Check if text contains banned words or patterns
 */
export function containsBannedContent(text: string): boolean {
  const lowerText = text.toLowerCase();
  
  // Check banned words
  for (const word of BANNED_WORDS) {
    if (lowerText.includes(word.toLowerCase())) {
      return true;
    }
  }
  
  // Check banned patterns
  for (const pattern of BANNED_PATTERNS) {
    if (new RegExp(pattern, 'i').test(text)) {
      return true;
    }
  }
  
  return false;
}

/**
 * Get moderation result for a confession
 */
export function moderateContent(text: string, isDemonHours: boolean): {
  isViolation: boolean;
  shouldAutoConfess: boolean;
  violationCategory?: string;
} {
  const isViolation = containsBannedContent(text);
  
  if (isViolation && isDemonHours) {
    return {
      isViolation: true,
      shouldAutoConfess: true,
      violationCategory: 'content_policy',
    };
  }
  
  if (isViolation) {
    return {
      isViolation: true,
      shouldAutoConfess: false,
      violationCategory: 'content_policy',
    };
  }
  
  return {
    isViolation: false,
    shouldAutoConfess: false,
  };
}

/**
 * Check if text is too long
 */
export function isTextTooLong(text: string, maxLength: number = 1000): boolean {
  return text.length > maxLength;
}

/**
 * Validate confession text
 */
export function validateConfession(text: string): {
  isValid: boolean;
  error?: string;
} {
  if (!text || text.trim().length === 0) {
    return {
      isValid: false,
      error: 'Confession text is required',
    };
  }
  
  if (text.trim().length < 3) {
    return {
      isValid: false,
      error: 'Confession must be at least 3 characters',
    };
  }
  
  if (isTextTooLong(text)) {
    return {
      isValid: false,
      error: 'Confession must be less than 1000 characters',
    };
  }
  
  return {
    isValid: true,
  };
}
