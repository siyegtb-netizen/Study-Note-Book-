import type { GradeLevel } from '../data/curriculum';

export interface StudyNote {
  id: string;
  grade: GradeLevel;
  subjectId: string;
  unitNumber: number;
  order: number;
  mainPoint: string;
  amharicExplanation: string;
  completed?: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface UserProfile {
  name: string;
  school: string;
  activeGrade: GradeLevel;
  preferredLanguage: 'bilingual' | 'english' | 'amharic';
  dashboardBgUrl?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  timeLabel: string;
  read: boolean;
}

export interface PersistedStudyState {
  notes: StudyNote[];
  bookmarks: string[];
  profile: UserProfile;
  notifications: NotificationItem[];
}

export const STORAGE_KEY = 'tutor_ai_study_companion_v1';

export const DEFAULT_PROFILE: UserProfile = {
  name: 'Grade 11 Scholar',
  school: 'Ethiopian Secondary School',
  activeGrade: 11,
  preferredLanguage: 'bilingual',
};

export const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'welcome-g11',
    title: 'Grade 11 Curriculum Ready',
    body: 'History (9 Units), Geography (8 Units), and Economics (8 Units) are loaded and ready for your numbered notes.',
    timeLabel: 'Today',
    read: false,
  },
  {
    id: 'bilingual-ai',
    title: 'AI Digital Teacher Active',
    body: 'Ask questions in English or Amharic (አማርኛ) and save key explanations directly into any unit.',
    timeLabel: 'Tip',
    read: false,
  },
];

export function makeUnitKey(grade: GradeLevel, subjectId: string, unitNumber: number): string {
  return `${grade}:${subjectId}:${unitNumber}`;
}

export function getUnitNotes(
  notes: StudyNote[],
  grade: GradeLevel,
  subjectId: string,
  unitNumber: number,
): StudyNote[] {
  return notes
    .filter((n) => n.grade === grade && n.subjectId === subjectId && n.unitNumber === unitNumber)
    .sort((a, b) => a.order - b.order || a.createdAt - b.createdAt);
}

export function validateNoteInput(
  mainPoint: string,
  amharicExplanation: string,
): { valid: boolean; error?: string; trimmedPoint: string; trimmedAmharic: string } {
  const trimmedPoint = mainPoint.trim();
  const trimmedAmharic = amharicExplanation.trim();

  if (!trimmedPoint) {
    return {
      valid: false,
      error: 'Please enter a concise main point or definition in English.',
      trimmedPoint,
      trimmedAmharic,
    };
  }

  if (trimmedPoint.length > 240) {
    return {
      valid: false,
      error: 'Main point should stay concise (240 characters or fewer).',
      trimmedPoint,
      trimmedAmharic,
    };
  }

  return {
    valid: true,
    trimmedPoint,
    trimmedAmharic,
  };
}

export function addNoteToStore(
  notes: StudyNote[],
  input: {
    grade: GradeLevel;
    subjectId: string;
    unitNumber: number;
    mainPoint: string;
    amharicExplanation: string;
    now?: number;
    id?: string;
  },
): StudyNote[] {
  const existing = getUnitNotes(notes, input.grade, input.subjectId, input.unitNumber);
  const nextOrder = existing.length > 0 ? existing[existing.length - 1].order + 1 : 1;
  const timestamp = input.now ?? Date.now();
  const note: StudyNote = {
    id: input.id ?? `note_${timestamp}_${Math.random().toString(36).slice(2, 8)}`,
    grade: input.grade,
    subjectId: input.subjectId,
    unitNumber: input.unitNumber,
    order: nextOrder,
    mainPoint: input.mainPoint.trim(),
    amharicExplanation: input.amharicExplanation.trim(),
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  return [...notes, note];
}

export function updateNoteInStore(
  notes: StudyNote[],
  noteId: string,
  updates: { mainPoint: string; amharicExplanation: string },
  now = Date.now(),
): StudyNote[] {
  return notes.map((note) =>
    note.id === noteId
      ? {
          ...note,
          mainPoint: updates.mainPoint.trim(),
          amharicExplanation: updates.amharicExplanation.trim(),
          updatedAt: now,
        }
      : note,
  );
}

export function toggleNoteCompletedInStore(
  notes: StudyNote[],
  noteId: string,
  now = Date.now(),
): StudyNote[] {
  return notes.map((note) =>
    note.id === noteId
      ? {
          ...note,
          completed: !note.completed,
          updatedAt: now,
        }
      : note,
  );
}

export function deleteNoteFromStore(notes: StudyNote[], noteId: string): StudyNote[] {
  const target = notes.find((n) => n.id === noteId);
  if (!target) return notes;

  const remaining = notes.filter((n) => n.id !== noteId);
  let seq = 1;
  return remaining.map((n) => {
    if (
      n.grade === target.grade &&
      n.subjectId === target.subjectId &&
      n.unitNumber === target.unitNumber
    ) {
      const updated = { ...n, order: seq };
      seq += 1;
      return updated;
    }
    return n;
  });
}

export function filterNotesByQuery(notes: StudyNote[], query: string): StudyNote[] {
  const q = query.trim().toLowerCase();
  if (!q) return notes;
  return notes.filter(
    (n) =>
      n.mainPoint.toLowerCase().includes(q) ||
      n.amharicExplanation.toLowerCase().includes(q),
  );
}

export function countNotesForSubject(
  notes: StudyNote[],
  grade: GradeLevel,
  subjectId: string,
): number {
  return notes.filter((n) => n.grade === grade && n.subjectId === subjectId).length;
}

export function countNotesForUnit(
  notes: StudyNote[],
  grade: GradeLevel,
  subjectId: string,
  unitNumber: number,
): number {
  return notes.filter(
    (n) => n.grade === grade && n.subjectId === subjectId && n.unitNumber === unitNumber,
  ).length;
}

export function toggleBookmarkKey(bookmarks: string[], key: string): string[] {
  if (bookmarks.includes(key)) {
    return bookmarks.filter((item) => item !== key);
  }
  return [...bookmarks, key];
}

export function loadPersistedState(): PersistedStudyState {
  if (typeof window === 'undefined' || !window.localStorage) {
    return {
      notes: [],
      bookmarks: [],
      profile: DEFAULT_PROFILE,
      notifications: DEFAULT_NOTIFICATIONS,
    };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        notes: [],
        bookmarks: [],
        profile: DEFAULT_PROFILE,
        notifications: DEFAULT_NOTIFICATIONS,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedStudyState>;
    const validGrade: GradeLevel =
      parsed.profile?.activeGrade === 9 ||
      parsed.profile?.activeGrade === 10 ||
      parsed.profile?.activeGrade === 11 ||
      parsed.profile?.activeGrade === 12
        ? parsed.profile.activeGrade
        : 11;

    return {
      notes: Array.isArray(parsed.notes) ? parsed.notes : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      profile: {
        ...DEFAULT_PROFILE,
        ...(parsed.profile ?? {}),
        activeGrade: validGrade,
      },
      notifications: Array.isArray(parsed.notifications)
        ? parsed.notifications
        : DEFAULT_NOTIFICATIONS,
    };
  } catch {
    return {
      notes: [],
      bookmarks: [],
      profile: DEFAULT_PROFILE,
      notifications: DEFAULT_NOTIFICATIONS,
    };
  }
}

export function savePersistedState(state: PersistedStudyState): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
