/* Progress management — localStorage persistence */

import { ENERGY_SYSTEMS_COURSE, UnderstandingLevel } from "./courses";

export interface UserProgress {
  completedLessons: string[]; // lesson ids
  inProgressLesson: string | null;
  inProgressCard: number;
  streak: number;
  lastActiveDate: string; // ISO date string
  totalXP: number;
  xpPerCourse: Record<string, number>;
}

const STORAGE_KEY = "systems-user-progress";

const DEFAULT_PROGRESS: UserProgress = {
  completedLessons: [],
  inProgressLesson: null,
  inProgressCard: 0,
  streak: 1,
  lastActiveDate: new Date().toISOString().split("T")[0],
  totalXP: 0,
  xpPerCourse: {},
};

export function loadProgress(): UserProgress {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Update streak
      const today = new Date().toISOString().split("T")[0];
      const lastDate = parsed.lastActiveDate;
      if (lastDate) {
        const diff = Math.floor(
          (new Date(today).getTime() - new Date(lastDate).getTime()) /
            (1000 * 60 * 60 * 24)
        );
        if (diff === 1) {
          parsed.streak = (parsed.streak || 1) + 1;
          parsed.lastActiveDate = today;
          saveProgress(parsed);
        } else if (diff > 1) {
          parsed.streak = 1;
          parsed.lastActiveDate = today;
          saveProgress(parsed);
        }
      }
      return parsed;
    }
  } catch {
    // fall through to default
  }
  return { ...DEFAULT_PROGRESS };
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // storage might be unavailable
  }
}

export function markLessonComplete(
  progress: UserProgress,
  lessonId: string,
  xpReward: number
): UserProgress {
  const updated: UserProgress = {
    ...progress,
    completedLessons: progress.completedLessons.includes(lessonId)
      ? progress.completedLessons
      : [...progress.completedLessons, lessonId],
    inProgressLesson: null,
    inProgressCard: 0,
    totalXP: progress.totalXP + xpReward,
    lastActiveDate: new Date().toISOString().split("T")[0],
  };
  saveProgress(updated);
  return updated;
}

export function setLessonInProgress(
  progress: UserProgress,
  lessonId: string,
  cardIndex: number
): UserProgress {
  const updated: UserProgress = {
    ...progress,
    inProgressLesson: lessonId,
    inProgressCard: cardIndex,
  };
  saveProgress(updated);
  return updated;
}

/* Understanding level based on core lessons completed */
export function getUnderstandingLevel(
  completedLessons: string[]
): UnderstandingLevel {
  const coreIds = ENERGY_SYSTEMS_COURSE.lessons
    .filter((l) => l.type === "core")
    .map((l) => l.id);
  const completedCore = coreIds.filter((id) => completedLessons.includes(id)).length;

  if (completedCore === 0) return "Beginner";
  if (completedCore <= 2) return "Understanding";
  if (completedCore <= 4) return "System Thinker";
  return "Advanced";
}

export function getLevelProgress(completedLessons: string[]): {
  level: UnderstandingLevel;
  progress: number; // 0–1
  next: UnderstandingLevel | null;
} {
  const coreIds = ENERGY_SYSTEMS_COURSE.lessons
    .filter((l) => l.type === "core")
    .map((l) => l.id);
  const completedCore = coreIds.filter((id) => completedLessons.includes(id)).length;
  const total = coreIds.length;

  if (completedCore === 0) {
    return { level: "Beginner", progress: 0, next: "Understanding" };
  }
  if (completedCore <= 2) {
    return {
      level: "Understanding",
      progress: completedCore / 2,
      next: "System Thinker",
    };
  }
  if (completedCore <= 4) {
    return {
      level: "System Thinker",
      progress: (completedCore - 2) / 2,
      next: "Advanced",
    };
  }
  return { level: "Advanced", progress: completedCore / total, next: null };
}

export function isLessonAvailable(
  lessonId: string,
  completedLessons: string[]
): boolean {
  const lesson = ENERGY_SYSTEMS_COURSE.lessons.find((l) => l.id === lessonId);
  if (!lesson) return false;
  if (!lesson.unlockAfter) return true;
  return completedLessons.includes(lesson.unlockAfter);
}

export function getLessonStatus(
  lessonId: string,
  progress: UserProgress
): "locked" | "unlocked" | "in-progress" | "completed" {
  if (progress.completedLessons.includes(lessonId)) return "completed";
  if (progress.inProgressLesson === lessonId) return "in-progress";
  if (isLessonAvailable(lessonId, progress.completedLessons)) return "unlocked";
  return "locked";
}

/* What just unlocked when a lesson completes */
export function getNewlyUnlocked(
  lessonId: string,
  completedLessons: string[]
): string[] {
  return ENERGY_SYSTEMS_COURSE.lessons
    .filter(
      (l) =>
        l.unlockAfter === lessonId && !completedLessons.includes(l.id)
    )
    .map((l) => l.id);
}
