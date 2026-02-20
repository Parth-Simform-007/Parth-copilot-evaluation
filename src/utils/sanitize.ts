/**
 * Sanitization utilities for request data
 * Prevents XSS attacks and cleans user input
 */

/**
 * Remove leading/trailing whitespace and normalize internal spaces
 * @param value - String to sanitize
 * @returns Sanitized string
 */
export const sanitizeString = (value: string): string => {
  if (typeof value !== 'string') {
    return value;
  }
  
  // Trim leading/trailing whitespace
  let sanitized = value.trim();
  
  // Replace multiple spaces with single space
  sanitized = sanitized.replace(/\s+/g, ' ');
  
  // Remove potentially dangerous HTML/script tags
  sanitized = sanitized.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  sanitized = sanitized.replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '');
  
  // Remove HTML tags (basic sanitization)
  sanitized = sanitized.replace(/<[^>]*>/g, '');
  
  return sanitized;
};

/**
 * Sanitize an object's string properties
 * @param obj - Object to sanitize
 * @returns Sanitized object
 */
export const sanitizeObject = <T extends Record<string, any>>(obj: T): T => {
  const sanitized = { ...obj };
  
  for (const key in sanitized) {
    if (typeof sanitized[key] === 'string') {
      sanitized[key] = sanitizeString(sanitized[key]) as any;
    }
  }
  
  return sanitized;
};

/**
 * Escape special characters to prevent XSS
 * @param str - String to escape
 * @returns Escaped string
 */
export const escapeHtml = (str: string): string => {
  if (typeof str !== 'string') {
    return str;
  }
  
  const htmlEscapeMap: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
    '/': '&#x2F;'
  };
  
  return str.replace(/[&<>"'\/]/g, (char) => htmlEscapeMap[char]);
};

/**
 * Remove null bytes and control characters
 * @param str - String to clean
 * @returns Cleaned string
 */
export const removeControlCharacters = (str: string): string => {
  if (typeof str !== 'string') {
    return str;
  }
  
  // Remove null bytes and other control characters except newlines and tabs
  return str.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
};
