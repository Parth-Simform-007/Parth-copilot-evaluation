import { randomUUID } from 'crypto';

/**
 * Generate a unique identifier using Node.js crypto module
 * @returns A UUID v4 string
 */
export const generateUUID = (): string => {
  return randomUUID();
};
