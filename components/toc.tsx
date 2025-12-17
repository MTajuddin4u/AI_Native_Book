'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Chapter } from '@/types';

interface TOCProps {
  chapters: Chapter[];
}

export function TOC({ chapters }: TOCProps) {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '0px 0px -80% 0px' }
    );

    // Observe all chapter sections
    chapters.forEach(chapter => {
      const element = document.getElementById(`chapter-${chapter.number}`);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      chapters.forEach(chapter => {
        const element = document.getElementById(`chapter-${chapter.number}`);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, [chapters]);

  return (
    <div className="glass-card rounded-lg border p-4 sticky top-24">
      <h3 className="font-semibold mb-3">Table of Contents</h3>
      <ul className="space-y-2">
        {chapters.map((chapter) => (
          <li key={chapter.id}>
            <Link
              href={`/book#chapter-${chapter.number}`}
              className={`block py-1 text-sm transition-colors ${
                activeSection === `chapter-${chapter.number}`
                  ? 'text-primary font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(`chapter-${chapter.number}`)?.scrollIntoView({
                  behavior: 'smooth'
                });
              }}
            >
              {chapter.number}. {chapter.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}