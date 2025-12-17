# Data Model: AI-Native Book Website

**Feature**: 001-ai-book-website
**Date**: 2025-12-15
**Status**: Completed

## Entities

### 1. Book Content

**Description**: Represents the main book with 5 chapters, each containing 2 topics
**Fields**:
- `id`: string - Unique identifier for the book
- `title`: string - Title of the book ("AI-Native Driven Development")
- `description`: string - Brief description of the book content
- `chapters`: Chapter[] - Array of chapters in the book
- `author`: Author - Information about the book author
- `createdAt`: Date - Creation timestamp
- `updatedAt`: Date - Last updated timestamp

### 2. Chapter

**Description**: Represents a single chapter in the book
**Fields**:
- `id`: string - Unique identifier for the chapter (e.g., "chapter-1")
- `title`: string - Title of the chapter
- `number`: number - Chapter number (1-5)
- `topics`: Topic[] - Array of topics within the chapter
- `content`: string - Path to the MDX content file
- `wordCount`: number - Estimated word count for reading time calculation
- `estimatedReadingTime`: number - Estimated reading time in minutes
- `slug`: string - URL-friendly slug for routing

### 3. Topic

**Description**: Represents a topic within a chapter
**Fields**:
- `id`: string - Unique identifier for the topic
- `title`: string - Title of the topic
- `chapterId`: string - Reference to the parent chapter
- `content`: string - Brief description or summary of the topic
- `order`: number - Order of the topic within the chapter (1-2)

### 4. Author

**Description**: Information about the book author
**Fields**:
- `id`: string - Unique identifier for the author
- `name`: string - Full name of the author
- `bio`: string - Biography of the author
- `vision`: string - Author's vision for the book/subject
- `photoUrl`: string - URL to author's photo
- `socialLinks`: SocialLink[] - Array of social media/profile links

### 5. SocialLink

**Description**: Social media or profile link for the author
**Fields**:
- `id`: string - Unique identifier for the link
- `platform`: string - Platform name (e.g., "twitter", "linkedin", "github")
- `url`: string - Full URL to the profile
- `icon`: string - Icon identifier for display

### 6. WaitlistEntry

**Description**: Represents user email submissions for notifications
**Fields**:
- `id`: string - Unique identifier for the entry
- `email`: string - User's email address (validated format)
- `timestamp`: Date - When the user joined the waitlist
- `source`: string - How the user found the website (optional)
- `status`: WaitlistStatus - Current status of the entry

### 7. WaitlistStatus

**Description**: Status of a waitlist entry
**Values**:
- `active`: Entry is active on the waitlist
- `notified`: User has been notified (when notifications are sent)
- `removed`: Entry was removed from the waitlist

## Relationships

### Book Content → Chapter
- One-to-Many relationship
- Book Content contains multiple Chapters
- Each Chapter belongs to exactly one Book Content

### Chapter → Topic
- One-to-Many relationship
- Chapter contains multiple Topics
- Each Topic belongs to exactly one Chapter

### Book Content → Author
- Many-to-One relationship
- Multiple books could have the same author
- Each Book Content has exactly one Author

### Author → SocialLink
- One-to-Many relationship
- Author can have multiple Social Links
- Each Social Link belongs to exactly one Author

### WaitlistEntry (Independent)
- Standalone entity stored in browser localStorage
- Not directly related to other entities
- Contains only user submission data

## Validation Rules

### Chapter Validation
- Must have exactly 5 chapters (as per requirements)
- Each chapter must have exactly 2 topics (as per requirements)
- Chapter number must be between 1 and 5
- Title must not be empty

### Topic Validation
- Each chapter must contain exactly 2 topics
- Topic order must be between 1 and 2
- Title must not be empty

### WaitlistEntry Validation
- Email must match standard email format
- Email must not already exist in localStorage (prevent duplicates)
- Email length must be less than 255 characters

### Content Validation
- MDX content files must exist at specified paths
- Content must be properly formatted MDX
- All referenced assets must exist

## State Transitions

### WaitlistEntry States
```
(active) → (notified) → (removed)
     ↓         ↓          ↓
   Initial   Notification  Manual
   Entry     Sent         Removal
```

## Access Patterns

1. **Book Reading**: Load book content → chapters → topics in sequential order
2. **Chapter Navigation**: Direct access to specific chapter by ID/slug
3. **Waitlist Submission**: Add new entry to localStorage with validation
4. **Progress Tracking**: Update reading progress as user scrolls through content
5. **Theme Preference**: Read/write theme preference to localStorage