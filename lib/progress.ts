// Progress tracking service for the AI-Native Book Website

const PROGRESS_STORAGE_KEY = 'ai-native-book-progress';

interface ProgressData {
  [chapterId: string]: number; // chapterId -> progress percentage (0-100)
}

export function updateProgress(chapterId: string, scrollPosition: number): void {
  try {
    const currentProgress = getProgressData();
    currentProgress[chapterId] = Math.min(100, Math.max(0, scrollPosition));
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(currentProgress));
  } catch (error) {
    console.error('Error updating progress:', error);
  }
}

export function getProgress(chapterId: string): number {
  try {
    const currentProgress = getProgressData();
    return currentProgress[chapterId] || 0;
  } catch (error) {
    console.error('Error getting progress:', error);
    return 0;
  }
}

export function getOverallProgress(): number {
  try {
    const currentProgress = getProgressData();
    const chapterIds = Object.keys(currentProgress);

    if (chapterIds.length === 0) {
      return 0;
    }

    const totalProgress = chapterIds.reduce((sum, id) => sum + currentProgress[id], 0);
    return Math.round(totalProgress / chapterIds.length);
  } catch (error) {
    console.error('Error getting overall progress:', error);
    return 0;
  }
}

function getProgressData(): ProgressData {
  try {
    const stored = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!stored) return {};

    const parsed = JSON.parse(stored);
    if (typeof parsed !== 'object') return {};

    // Validate that all values are numbers between 0 and 100
    const validated: ProgressData = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (typeof key === 'string' && typeof value === 'number' && value >= 0 && value <= 100) {
        validated[key] = value;
      }
    }

    return validated;
  } catch (error) {
    console.error('Error parsing progress data:', error);
    return {};
  }
}

export function clearProgress(): void {
  try {
    localStorage.removeItem(PROGRESS_STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing progress:', error);
  }
}