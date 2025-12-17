# Client-Side API Contracts: AI-Native Book Website

**Feature**: 001-ai-book-website
**Date**: 2025-12-15
**Status**: Draft

## Overview

This document defines the client-side interfaces and data contracts for the AI-Native Book Website. Since the application is a static site with localStorage for data persistence, these contracts define the interfaces between components and the data layer.

## Waitlist Service Contracts

### Interface: WaitlistService

#### Method: addEmail(email: string) -> Promise<WaitlistResult>
**Purpose**: Add an email to the waitlist in localStorage
**Parameters**:
- `email`: string - Valid email address to add to waitlist
**Returns**: WaitlistResult object
**Errors**:
- Invalid email format
- Duplicate email entry
- Storage quota exceeded

#### Method: getAllEntries() -> WaitlistEntry[]
**Purpose**: Retrieve all waitlist entries from localStorage
**Returns**: Array of WaitlistEntry objects
**Errors**: None

#### Method: validateEmail(email: string) -> boolean
**Purpose**: Validate email format according to standard regex
**Parameters**:
- `email`: string - Email to validate
**Returns**: boolean - true if valid, false otherwise
**Errors**: None

## Data Transfer Objects

### DTO: WaitlistResult
```typescript
interface WaitlistResult {
  success: boolean;
  message: string;
  error?: string;
}
```

### DTO: WaitlistEntry
```typescript
interface WaitlistEntry {
  id: string;
  email: string;
  timestamp: string; // ISO date string
  status: 'active' | 'notified' | 'removed';
}
```

## Content Service Contracts

### Interface: ContentService

#### Method: getBookContent() -> Promise<BookContent>
**Purpose**: Load and return the complete book content
**Returns**: BookContent object with all chapters and topics
**Errors**:
- Content files not found
- MDX parsing errors

#### Method: getChapterContent(chapterId: string) -> Promise<Chapter>
**Purpose**: Load and return content for a specific chapter
**Parameters**:
- `chapterId`: string - ID of the chapter to load
**Returns**: Chapter object
**Errors**:
- Chapter file not found
- MDX parsing errors

#### Method: getChapterList() -> Promise<Chapter[]>
**Purpose**: Return list of all available chapters
**Returns**: Array of Chapter objects (without full content)
**Errors**: None

## Data Transfer Objects

### DTO: BookContent
```typescript
interface BookContent {
  id: string;
  title: string;
  description: string;
  author: Author;
  chapters: Chapter[];
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}
```

### DTO: Chapter
```typescript
interface Chapter {
  id: string;
  title: string;
  number: number;
  topics: Topic[];
  contentPath: string;
  wordCount: number;
  estimatedReadingTime: number;
  slug: string;
}
```

### DTO: Topic
```typescript
interface Topic {
  id: string;
  title: string;
  chapterId: string;
  content: string;
  order: number;
}
```

### DTO: Author
```typescript
interface Author {
  id: string;
  name: string;
  bio: string;
  vision: string;
  photoUrl: string;
  socialLinks: SocialLink[];
}
```

### DTO: SocialLink
```typescript
interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon: string;
}
```

## Progress Tracking Contracts

### Interface: ProgressService

#### Method: updateProgress(chapterId: string, scrollPosition: number) -> void
**Purpose**: Update reading progress for a chapter
**Parameters**:
- `chapterId`: string - ID of the chapter
- `scrollPosition`: number - Scroll position as percentage (0-100)
**Returns**: void
**Errors**: None

#### Method: getProgress(chapterId: string) -> number
**Purpose**: Get reading progress for a chapter
**Parameters**:
- `chapterId`: string - ID of the chapter
**Returns**: number - Progress percentage (0-100)
**Errors**: None

#### Method: getOverallProgress() -> number
**Purpose**: Get overall reading progress across all chapters
**Returns**: number - Overall progress percentage (0-100)
**Errors**: None

## Theme Service Contracts

### Interface: ThemeService

#### Method: getTheme() -> 'light' | 'dark'
**Purpose**: Get the current theme preference
**Returns**: 'light' | 'dark'
**Errors**: None

#### Method: setTheme(theme: 'light' | 'dark') -> void
**Purpose**: Set the theme preference
**Parameters**:
- `theme`: 'light' | 'dark' - Theme to set
**Returns**: void
**Errors**: None

#### Method: toggleTheme() -> 'light' | 'dark'
**Purpose**: Toggle between light and dark themes
**Returns**: 'light' | 'dark' - New theme after toggle
**Errors**: None