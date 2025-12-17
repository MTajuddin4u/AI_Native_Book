// Global type definitions for the AI-Native Book Website

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon: string;
}

export interface Author {
  id: string;
  name: string;
  bio: string;
  vision: string;
  photoUrl: string;
  socialLinks: SocialLink[];
}

export interface Topic {
  id: string;
  title: string;
  chapterId: string;
  content: string;
  order: number;
}

export interface Chapter {
  id: string;
  title: string;
  number: number;
  topics: Topic[];
  contentPath: string;
  wordCount: number;
  estimatedReadingTime: number;
  slug: string;
}

export interface BookContent {
  id: string;
  title: string;
  description: string;
  author: Author;
  chapters: Chapter[];
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

export interface WaitlistEntry {
  id: string;
  email: string;
  timestamp: string; // ISO date string
  status: 'active' | 'notified' | 'removed';
}

export interface WaitlistResult {
  success: boolean;
  message: string;
  error?: string;
}