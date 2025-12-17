'use client';

import { useState, useEffect } from 'react';
import { updateProgress, getProgress, getOverallProgress } from '@/lib/progress';

interface ProgressBarProps {
  chapterId?: string;
  className?: string;
}

export function ProgressBar({ chapterId, className = '' }: ProgressBarProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Calculate progress based on scroll position
    const handleScroll = () => {
      if (chapterId) {
        // Calculate progress for a specific chapter
        const chapterElement = document.getElementById(`chapter-${chapterId.replace('chapter-', '')}`);
        if (chapterElement) {
          const rect = chapterElement.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          const chapterTop = rect.top;
          const chapterHeight = rect.height;

          // Calculate how much of the chapter is visible in the viewport
          let chapterProgress = 0;

          if (chapterTop < 0) {
            // Chapter is partially or fully scrolled past the top
            const visibleHeight = Math.min(windowHeight, chapterHeight + chapterTop);
            chapterProgress = Math.min(100, Math.max(0, (visibleHeight / chapterHeight) * 100));
          } else if (chapterTop < windowHeight) {
            // Chapter is entering the viewport from the bottom
            chapterProgress = Math.min(100, Math.max(0, ((windowHeight - chapterTop) / chapterHeight) * 100));
          }

          setProgress(chapterProgress);
          updateProgress(chapterId, chapterProgress);
        }
      } else {
        // Calculate overall progress
        const scrollY = window.scrollY;
        const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
        const overallProgress = documentHeight > 0 ? Math.min(100, Math.max(0, (scrollY / documentHeight) * 100)) : 0;
        setProgress(overallProgress);
      }
    };

    // Initial calculation
    handleScroll();

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [chapterId]);

  return (
    <div className={`w-full bg-gray-200 rounded-full h-2.5 ${className}`}>
      <div
        className="bg-primary h-2.5 rounded-full transition-all duration-300"
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
}

export function OverallProgressBar() {
  const [overallProgress, setOverallProgress] = useState(0);

  useEffect(() => {
    // Update overall progress from localStorage
    const updateProgress = () => {
      setOverallProgress(getOverallProgress());
    };

    updateProgress();

    // Update on scroll as well
    const handleScroll = () => {
      setOverallProgress(getOverallProgress());
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
      <div
        className="bg-primary h-2.5 rounded-full transition-all duration-300"
        style={{ width: `${overallProgress}%` }}
      ></div>
      <div className="text-right text-sm text-muted-foreground mt-1">
        {Math.round(overallProgress)}% complete
      </div>
    </div>
  );
}