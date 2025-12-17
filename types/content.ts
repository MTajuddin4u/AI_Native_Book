// Content-specific type definitions for the AI-Native Book Website

export interface MDXComponentProps {
  children?: React.ReactNode;
  [key: string]: any;
}

export interface ChapterContent {
  id: string;
  title: string;
  content: string;
  topics: TopicContent[];
}

export interface TopicContent {
  id: string;
  title: string;
  content: string;
}

// Import the interfaces from index.ts as they're related to content
export * from './index';