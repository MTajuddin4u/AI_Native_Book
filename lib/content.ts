import { BookContent, Chapter } from '@/types';

// Mock content service for the AI-Native Book Website
// In a real implementation, this would load MDX content dynamically

const mockBookContent: BookContent = {
  id: 'ai-native-book-1',
  title: 'AI-Native Driven Development',
  description: 'A comprehensive guide to building applications with AI-native principles',
  author: {
    id: 'author-1',
    name: 'AI Development Expert',
    bio: 'A seasoned expert in AI-native development with years of experience in the field.',
    vision: 'To create a new paradigm where AI and human intelligence work seamlessly together in software development.',
    photoUrl: '/images/author.jpg',
    socialLinks: [
      {
        id: 'linkedin',
        platform: 'linkedin',
        url: 'https://linkedin.com/in/ai-expert',
        icon: 'linkedin'
      },
      {
        id: 'twitter',
        platform: 'twitter',
        url: 'https://twitter.com/ai-expert',
        icon: 'twitter'
      }
    ]
  },
  chapters: [
    {
      id: 'chapter-1',
      title: 'Introduction to AI-Native Development',
      number: 1,
      topics: [
        { id: 'topic-1-1', title: 'What is AI-Native?', chapterId: 'chapter-1', content: 'Definition and principles', order: 1 },
        { id: 'topic-1-2', title: 'Historical Context', chapterId: 'chapter-1', content: 'Evolution from traditional development', order: 2 }
      ],
      contentPath: '/content/chapters/chapter-1.mdx',
      wordCount: 1200,
      estimatedReadingTime: 6,
      slug: 'introduction'
    },
    {
      id: 'chapter-2',
      title: 'Foundational Principles',
      number: 2,
      topics: [
        { id: 'topic-2-1', title: 'Principle 1: Adaptive Architecture', chapterId: 'chapter-2', content: 'Building systems that evolve', order: 1 },
        { id: 'topic-2-2', title: 'Principle 2: Continuous Intelligence', chapterId: 'chapter-2', content: 'Embedding AI throughout the stack', order: 2 }
      ],
      contentPath: '/content/chapters/chapter-2.mdx',
      wordCount: 1500,
      estimatedReadingTime: 8,
      slug: 'foundations'
    },
    {
      id: 'chapter-3',
      title: 'Implementation Patterns',
      number: 3,
      topics: [
        { id: 'topic-3-1', title: 'Pattern 1: AI-First Design', chapterId: 'chapter-3', content: 'Designing with AI capabilities in mind', order: 1 },
        { id: 'topic-3-2', title: 'Pattern 2: Human-AI Collaboration', chapterId: 'chapter-3', content: 'Creating seamless interaction flows', order: 2 }
      ],
      contentPath: '/content/chapters/chapter-3.mdx',
      wordCount: 1800,
      estimatedReadingTime: 9,
      slug: 'patterns'
    },
    {
      id: 'chapter-4',
      title: 'Advanced Techniques',
      number: 4,
      topics: [
        { id: 'topic-4-1', title: 'Technique 1: Contextual Reasoning', chapterId: 'chapter-4', content: 'Making AI aware of context', order: 1 },
        { id: 'topic-4-2', title: 'Technique 2: Predictive Adaptation', chapterId: 'chapter-4', content: 'Anticipating user needs', order: 2 }
      ],
      contentPath: '/content/chapters/chapter-4.mdx',
      wordCount: 2000,
      estimatedReadingTime: 10,
      slug: 'advanced'
    },
    {
      id: 'chapter-5',
      title: 'Future of AI-Native Development',
      number: 5,
      topics: [
        { id: 'topic-5-1', title: 'Emerging Trends', chapterId: 'chapter-5', content: 'What\'s next in AI-native development', order: 1 },
        { id: 'topic-5-2', title: 'Ethical Considerations', chapterId: 'chapter-5', content: 'Responsible AI-native development', order: 2 }
      ],
      contentPath: '/content/chapters/chapter-5.mdx',
      wordCount: 1600,
      estimatedReadingTime: 8,
      slug: 'future'
    }
  ],
  createdAt: '2025-01-01T00:00:00Z',
  updatedAt: '2025-01-01T00:00:00Z'
};

export async function getBookContent(): Promise<BookContent> {
  // Simulate async operation
  await new Promise(resolve => setTimeout(resolve, 100));
  return mockBookContent;
}

export async function getChapterContent(chapterId: string): Promise<Chapter | undefined> {
  // Simulate async operation
  await new Promise(resolve => setTimeout(resolve, 50));
  return mockBookContent.chapters.find(chapter => chapter.id === chapterId);
}

export async function getChapterList(): Promise<Chapter[]> {
  // Simulate async operation
  await new Promise(resolve => setTimeout(resolve, 50));
  return [...mockBookContent.chapters];
}