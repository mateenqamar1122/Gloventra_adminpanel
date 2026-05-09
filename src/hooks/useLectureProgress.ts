import { useCallback, useEffect, useMemo, useState } from 'react';

export interface LectureProgressNote {
  id: string;
  timestamp: number;
  content: string;
  createdAt: string;
  updatedAt?: string;
  isBookmark?: boolean;
}

export interface LectureProgressState {
  courseId: string;
  lectureId: string;
  currentTime: number;
  duration: number;
  completed: boolean;
  notes: LectureProgressNote[];
  updatedAt: string;
}

interface UseLectureProgressArgs {
  courseId: string;
  lectureId: string;
  autoSave?: boolean;
}

const storageKey = (courseId: string, lectureId: string) =>
  `lecture_progress_${courseId}_${lectureId}`;

export function useLectureProgress({ courseId, lectureId, autoSave = true }: UseLectureProgressArgs) {
  const key = useMemo(() => storageKey(courseId, lectureId), [courseId, lectureId]);

  const [progress, setProgress] = useState<LectureProgressState | null>(null);

  // Load
  useEffect(() => {
    if (!courseId || !lectureId) return;

    const raw = localStorage.getItem(key);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as LectureProgressState;
        setProgress(parsed);
        return;
      } catch {
        // Ignore parse failures and reset below
      }
    }

    setProgress({
      courseId,
      lectureId,
      currentTime: 0,
      duration: 0,
      completed: false,
      notes: [],
      updatedAt: new Date().toISOString(),
    });
  }, [courseId, lectureId, key]);

  const persist = useCallback(
    (next: LectureProgressState) => {
      if (!autoSave) return;
      localStorage.setItem(key, JSON.stringify(next));
    },
    [autoSave, key]
  );

  const updateProgress = useCallback(
    (currentTime: number, duration: number) => {
      setProgress((prev) => {
        if (!prev) return prev;
        const next: LectureProgressState = {
          ...prev,
          currentTime,
          duration,
          updatedAt: new Date().toISOString(),
        };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const markAsCompleted = useCallback(() => {
    setProgress((prev) => {
      if (!prev) return prev;
      const next: LectureProgressState = {
        ...prev,
        completed: true,
        updatedAt: new Date().toISOString(),
      };
      persist(next);
      return next;
    });
  }, [persist]);

  const addNote = useCallback(
    (timestamp: number, content: string, opts?: { isBookmark?: boolean }) => {
      setProgress((prev) => {
        if (!prev) return prev;
        const now = new Date().toISOString();
        const next: LectureProgressState = {
          ...prev,
          notes: [
            ...prev.notes,
            {
              id: `note-${Date.now()}`,
              timestamp,
              content,
              createdAt: now,
              isBookmark: opts?.isBookmark,
            },
          ],
          updatedAt: now,
        };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const updateNote = useCallback(
    (noteId: string, content: string) => {
      setProgress((prev) => {
        if (!prev) return prev;
        const now = new Date().toISOString();
        const next: LectureProgressState = {
          ...prev,
          notes: prev.notes.map((n) =>
            n.id === noteId ? { ...n, content, updatedAt: now } : n
          ),
          updatedAt: now,
        };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const deleteNote = useCallback(
    (noteId: string) => {
      setProgress((prev) => {
        if (!prev) return prev;
        const now = new Date().toISOString();
        const next: LectureProgressState = {
          ...prev,
          notes: prev.notes.filter((n) => n.id !== noteId),
          updatedAt: now,
        };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const getProgressPercentage = useCallback(() => {
    if (!progress || progress.duration <= 0) return 0;
    return Math.min(100, Math.max(0, (progress.currentTime / progress.duration) * 100));
  }, [progress]);

  return {
    progress,
    updateProgress,
    markAsCompleted,
    addNote,
    updateNote,
    deleteNote,
    getProgressPercentage,
  };
}
