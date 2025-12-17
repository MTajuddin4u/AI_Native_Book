'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Chapter } from '@/types';

interface ChapterNavigationProps {
  currentChapterId: string;
  chapters: Chapter[];
}

export function ChapterNavigation({ currentChapterId, chapters }: ChapterNavigationProps) {
  const currentChapterIndex = chapters.findIndex(ch => ch.id === currentChapterId);
  const previousChapter = currentChapterIndex > 0 ? chapters[currentChapterIndex - 1] : null;
  const nextChapter = currentChapterIndex < chapters.length - 1 ? chapters[currentChapterIndex + 1] : null;

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Left arrow for previous chapter
      if (e.key === 'ArrowLeft' && previousChapter) {
        window.location.href = `/book#chapter-${previousChapter.number}`;
      }
      // Right arrow for next chapter
      if (e.key === 'ArrowRight' && nextChapter) {
        window.location.href = `/book#chapter-${nextChapter.number}`;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previousChapter, nextChapter]);

  return (
    <div className="flex justify-between items-center py-6 mt-8 border-t border-b">
      {previousChapter ? (
        <Link
          href={`/book#chapter-${previousChapter.number}`}
          className="text-primary hover:underline flex items-center"
        >
          ← Previous: {previousChapter.title}
        </Link>
      ) : (
        <div></div> // Empty div for alignment
      )}

      {nextChapter && (
        <Link
          href={`/book#chapter-${nextChapter.number}`}
          className="text-primary hover:underline flex items-center"
        >
          Next: {nextChapter.title} →
        </Link>
      )}
    </div>
  );
}