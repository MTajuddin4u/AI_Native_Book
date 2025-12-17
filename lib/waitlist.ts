import { WaitlistEntry, WaitlistResult } from '@/types';

const WAITLIST_STORAGE_KEY = 'ai-native-book-waitlist';
const MAX_STORAGE_SIZE = 100; // Maximum number of entries to store

export async function addEmail(email: string): Promise<WaitlistResult> {
  try {
    // Validate email format
    if (!validateEmail(email)) {
      return {
        success: false,
        message: 'Please enter a valid email address',
        error: 'Invalid email format'
      };
    }

    // Get existing entries
    const existingEntries = getAllEntries();

    // Check for duplicate email
    const emailExists = existingEntries.some(entry => entry.email.toLowerCase() === email.toLowerCase());
    if (emailExists) {
      return {
        success: false,
        message: 'This email is already on the waitlist',
        error: 'Duplicate email'
      };
    }

    // Check storage quota
    if (existingEntries.length >= MAX_STORAGE_SIZE) {
      return {
        success: false,
        message: 'Waitlist is currently full',
        error: 'Storage quota exceeded'
      };
    }

    // Create new entry
    const newEntry: WaitlistEntry = {
      id: generateId(),
      email,
      timestamp: new Date().toISOString(),
      status: 'active'
    };

    // Add to existing entries
    const updatedEntries = [newEntry, ...existingEntries];

    // Store in localStorage
    localStorage.setItem(WAITLIST_STORAGE_KEY, JSON.stringify(updatedEntries));

    return {
      success: true,
      message: 'Thank you for joining the waitlist! We\'ll notify you when the book is available.'
    };
  } catch (error) {
    console.error('Error adding email to waitlist:', error);
    return {
      success: false,
      message: 'An error occurred while adding your email. Please try again.',
      error: 'Storage error'
    };
  }
}

export function getAllEntries(): WaitlistEntry[] {
  try {
    const stored = localStorage.getItem(WAITLIST_STORAGE_KEY);
    if (!stored) return [];

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];

    // Validate entries
    return parsed.filter((entry: any) =>
      entry &&
      typeof entry.id === 'string' &&
      typeof entry.email === 'string' &&
      validateEmail(entry.email) &&
      typeof entry.timestamp === 'string' &&
      ['active', 'notified', 'removed'].includes(entry.status)
    ) as WaitlistEntry[];
  } catch (error) {
    console.error('Error retrieving waitlist entries:', error);
    return [];
  }
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}