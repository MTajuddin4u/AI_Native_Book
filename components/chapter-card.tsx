import Link from 'next/link';
import { Chapter } from '@/types';

interface ChapterCardProps {
  chapter: Chapter;
}

export function ChapterCard({ chapter }: ChapterCardProps) {
  return (
    <Link href={`/book#chapter-${chapter.number}`} className="block">
      <div className="glass-card rounded-lg border p-6 hover:shadow-lg transition-shadow">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold">{chapter.number}. {chapter.title}</h3>
          <span className="text-sm text-muted-foreground">
            {chapter.estimatedReadingTime} min
          </span>
        </div>
        <div className="space-y-2">
          {chapter.topics.map((topic) => (
            <div key={topic.id} className="text-sm">
              <span className="font-medium">• {topic.title}</span>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
            {chapter.topics.length} topics
          </span>
        </div>
      </div>
    </Link>
  );
}