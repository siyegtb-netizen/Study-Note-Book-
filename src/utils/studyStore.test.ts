import test from 'node:test';
import assert from 'node:assert/strict';
import { getGradeCurriculum, getSubjectById, getUnitByNumber } from '../data/curriculum';
import {
  addNoteToStore,
  countNotesForSubject,
  countNotesForUnit,
  deleteNoteFromStore,
  filterNotesByQuery,
  getUnitNotes,
  makeUnitKey,
  toggleBookmarkKey,
  toggleNoteCompletedInStore,
  updateNoteInStore,
  validateNoteInput,
  type StudyNote,
} from './studyStore';

test('Grade 11 curriculum includes History (9), Geography (8), Economics (8)', () => {
  const g11 = getGradeCurriculum(11);
  assert.equal(g11.subjects.length, 3);
  assert.equal(getSubjectById(11, 'history')?.units.length, 9);
  assert.equal(getSubjectById(11, 'geography')?.units.length, 8);
  assert.equal(getSubjectById(11, 'economics')?.units.length, 8);
  assert.equal(
    getUnitByNumber(11, 'history', 1)?.title,
    'History, Historiography, and Human Evolution',
  );
});

test('validateNoteInput enforces concise English main point', () => {
  const empty = validateNoteInput('   ', 'ታሪክ ማለት');
  assert.equal(empty.valid, false);

  const tooLong = validateNoteInput('a'.repeat(241), '');
  assert.equal(tooLong.valid, false);

  const ok = validateNoteInput('  Definition of History  ', '  ታሪክ ያለፈውን የሰው ልጅ እንቅስቃሴ ያጠናል  ');
  assert.equal(ok.valid, true);
  assert.equal(ok.trimmedPoint, 'Definition of History');
  assert.equal(ok.trimmedAmharic, 'ታሪክ ያለፈውን የሰው ልጅ እንቅስቃሴ ያጠናል');
});

test('add, update, delete, and re-number notes sequentially per unit', () => {
  let notes: StudyNote[] = [];

  notes = addNoteToStore(notes, {
    grade: 11,
    subjectId: 'history',
    unitNumber: 1,
    mainPoint: 'Definition of History',
    amharicExplanation: 'ታሪክ ስለ ሰው ልጅ ያለፈ ህይወት የሚያጠና ሳይንስ ነው።',
    id: 'n1',
    now: 1000,
  });

  notes = addNoteToStore(notes, {
    grade: 11,
    subjectId: 'history',
    unitNumber: 1,
    mainPoint: 'Primary Sources',
    amharicExplanation: 'የመጀመሪያ ደረጃ ምንጮች',
    id: 'n2',
    now: 2000,
  });

  notes = addNoteToStore(notes, {
    grade: 11,
    subjectId: 'geography',
    unitNumber: 1,
    mainPoint: 'Continental Drift',
    amharicExplanation: 'የአህጉራት መንሸራተት',
    id: 'n3',
    now: 3000,
  });

  const histU1 = getUnitNotes(notes, 11, 'history', 1);
  assert.equal(histU1.length, 2);
  assert.equal(histU1[0].order, 1);
  assert.equal(histU1[1].order, 2);
  assert.equal(countNotesForSubject(notes, 11, 'history'), 2);
  assert.equal(countNotesForUnit(notes, 11, 'history', 1), 2);

  notes = updateNoteInStore(
    notes,
    'n2',
    { mainPoint: 'Primary Historical Sources', amharicExplanation: 'ቀጥተኛ የታሪክ መረጃዎች' },
    4000,
  );
  assert.equal(getUnitNotes(notes, 11, 'history', 1)[1].mainPoint, 'Primary Historical Sources');

  notes = deleteNoteFromStore(notes, 'n1');
  const afterDelete = getUnitNotes(notes, 11, 'history', 1);
  assert.equal(afterDelete.length, 1);
  assert.equal(afterDelete[0].id, 'n2');
  assert.equal(afterDelete[0].order, 1);
  assert.equal(getUnitNotes(notes, 11, 'geography', 1)[0].order, 1);
});

test('filterNotesByQuery matches both English and Amharic text', () => {
  let notes: StudyNote[] = [];
  notes = addNoteToStore(notes, {
    grade: 11,
    subjectId: 'economics',
    unitNumber: 1,
    mainPoint: 'Marginal Utility',
    amharicExplanation: 'ተጨማሪ እርካታ',
    id: 'e1',
    now: 1000,
  });
  notes = addNoteToStore(notes, {
    grade: 11,
    subjectId: 'economics',
    unitNumber: 1,
    mainPoint: 'Law of Demand',
    amharicExplanation: 'የፍላጎት ህግ',
    id: 'e2',
    now: 2000,
  });

  assert.equal(filterNotesByQuery(notes, 'utility').length, 1);
  assert.equal(filterNotesByQuery(notes, 'የፍላጎት').length, 1);
  assert.equal(filterNotesByQuery(notes, '').length, 2);
});

test('toggleBookmarkKey toggles unit bookmark cleanly', () => {
  const key = makeUnitKey(11, 'history', 1);
  let bookmarks: string[] = [];
  bookmarks = toggleBookmarkKey(bookmarks, key);
  assert.deepEqual(bookmarks, ['11:history:1']);
  bookmarks = toggleBookmarkKey(bookmarks, key);
  assert.deepEqual(bookmarks, []);
});

test('notes can be saved and ticked completed with main point only (no explanation)', () => {
  const check = validateNoteInput('Key Ethiopian Kingdoms', '   ');
  assert.equal(check.valid, true);
  assert.equal(check.trimmedPoint, 'Key Ethiopian Kingdoms');
  assert.equal(check.trimmedAmharic, '');

  let notes: StudyNote[] = [];
  notes = addNoteToStore(notes, {
    grade: 11,
    subjectId: 'history',
    unitNumber: 3,
    mainPoint: check.trimmedPoint,
    amharicExplanation: check.trimmedAmharic,
    id: 'n_only_main',
    now: 1000,
  });

  assert.equal(notes[0].completed, undefined);
  notes = toggleNoteCompletedInStore(notes, 'n_only_main', 2000);
  assert.equal(notes[0].completed, true);
  notes = toggleNoteCompletedInStore(notes, 'n_only_main', 3000);
  assert.equal(notes[0].completed, false);
});
