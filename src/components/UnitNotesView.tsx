import { useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronDown,
  ChevronLeft,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import type { CurriculumSubject, CurriculumUnit, GradeLevel } from '../data/curriculum';
import {
  filterNotesByQuery,
  getUnitNotes,
  makeUnitKey,
  type StudyNote,
} from '../utils/studyStore';
import { NoteModal } from './NoteModal';

interface UnitNotesViewProps {
  grade: GradeLevel;
  subject: CurriculumSubject;
  unit: CurriculumUnit;
  notes: StudyNote[];
  isBookmarked: boolean;
  onBack: () => void;
  onToggleBookmark: (unitKey: string) => void;
  onAddNote: (mainPoint: string, amharicExplanation: string) => void;
  onUpdateNote: (noteId: string, mainPoint: string, amharicExplanation: string) => void;
  onToggleNoteCompleted: (noteId: string) => void;
  onDeleteNote: (noteId: string) => void;
}

export function UnitNotesView({
  grade,
  subject,
  unit,
  notes,
  isBookmarked,
  onBack,
  onToggleBookmark,
  onAddNote,
  onUpdateNote,
  onToggleNoteCompleted,
  onDeleteNote,
}: UnitNotesViewProps) {
  const [expandedNoteIds, setExpandedNoteIds] = useState<string[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalState, setModalState] = useState<
    | { open: false }
    | { open: true; mode: 'add' }
    | { open: true; mode: 'edit'; note: StudyNote }
  >({ open: false });
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const unitNotes = getUnitNotes(notes, grade, subject.id, unit.number);
  const visibleNotes = filterNotesByQuery(unitNotes, searchQuery);
  const unitKey = makeUnitKey(grade, subject.id, unit.number);

  const toggleExpand = (noteId: string) => {
    setExpandedNoteIds((prev) =>
      prev.includes(noteId) ? prev.filter((id) => id !== noteId) : [...prev, noteId],
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#12161F]/85 backdrop-blur-xl">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label={`Back to ${subject.name} Units`}
              className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-slate-200 hover:bg-white/[0.07] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-semibold text-white truncate">
                Unit {unit.number} · {subject.name}
              </h1>
              <p className="text-xs text-slate-400 truncate">
                Ethiopian Curriculum · {unit.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                if (searchOpen) setSearchQuery('');
              }}
              aria-label="Search unit notes"
              aria-expanded={searchOpen}
              className={`min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444] ${
                searchOpen
                  ? 'bg-white/10 text-white'
                  : 'text-slate-300 hover:text-white hover:bg-white/[0.07]'
              }`}
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark(unitKey)}
              aria-label={isBookmarked ? 'Remove unit bookmark' : 'Bookmark unit'}
              aria-pressed={isBookmarked}
              className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/[0.07] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
            >
              <Bookmark
                className={`w-4 h-4 ${
                  isBookmarked ? 'text-[#EF4444] fill-[#EF4444]' : 'text-slate-300'
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-white/[0.07] bg-[#161B26]/95 px-4 py-2.5">
            <div className="mx-auto max-w-2xl relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search English points or Amharic explanations..."
                aria-label="Search English points or Amharic explanations"
                className="w-full rounded-xl bg-[#12161F] border border-white/12 pl-9 pr-9 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#EF4444]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 min-w-[32px] min-h-[32px] flex items-center justify-center text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 mx-auto w-full max-w-2xl px-4 sm:px-6 pt-4 pb-32">
        {/* Subheader Card */}
        <div className="glass-card rounded-2xl px-4 py-3 mb-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-semibold text-white truncate">
              UNIT {unit.number} · Study Notes
            </div>
            <div className="text-xs text-slate-400 truncate mt-0.5">{unit.title}</div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 text-xs text-slate-300 tabular-nums">
            <span>Grade {grade}</span>
            <span aria-hidden="true">·</span>
            <span>
              {unitNotes.length} {unitNotes.length === 1 ? 'point' : 'points'}
            </span>
          </div>
        </div>

        {/* Numbered Bible-Verse Style Notes List */}
        {unitNotes.length === 0 ? (
          <div className="glass-card rounded-2xl p-6 sm:p-8 text-center mt-4">
            <div className="w-12 h-12 rounded-full crimson-glow-badge mx-auto flex items-center justify-center text-lg font-bold text-white tabular-nums">
              1
            </div>
            <h2 className="mt-4 text-base font-semibold text-white">
              No study notes yet for Unit {unit.number}
            </h2>
            <p className="mt-1.5 text-sm text-slate-400 max-w-sm mx-auto leading-relaxed">
              Add concise English main points paired with detailed Amharic explanations, numbered automatically like study verses.
            </p>
            <button
              type="button"
              onClick={() => setModalState({ open: true, mode: 'add' })}
              className="mt-5 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] text-sm font-semibold text-white shadow-lg shadow-[#EF4444]/25 transition-colors"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              Add Point #1
            </button>
          </div>
        ) : visibleNotes.length === 0 ? (
          <div className="glass-card rounded-2xl p-6 text-center">
            <p className="text-sm text-slate-300">
              No notes match <span className="font-semibold text-white">"{searchQuery}"</span>.
            </p>
          </div>
        ) : (
          <div className="space-y-2" data-testid="numbered-notes-list">
            {visibleNotes.map((note) => {
              const isExpanded = expandedNoteIds.includes(note.id);
              const isConfirmingDelete = confirmDeleteId === note.id;

              return (
                <article
                  key={note.id}
                  data-testid={`study-note-card-${note.order}`}
                  className="glass-card rounded-xl overflow-hidden transition-colors border border-white/[0.08]"
                >
                  {/* Slim Compact Level 1 Row */}
                  <div className="flex items-center justify-between gap-1 pr-2 hover:bg-white/[0.03] transition-colors">
                    <button
                      type="button"
                      onClick={() => toggleExpand(note.id)}
                      aria-expanded={isExpanded}
                      className="flex-1 text-left px-3.5 py-2.5 min-h-[50px] flex items-center gap-3 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#EF4444]"
                    >
                      <span className="w-7 h-7 rounded-full crimson-glow-badge text-xs font-bold text-white flex items-center justify-center shrink-0 tabular-nums">
                        {note.order}
                      </span>
                      <span
                        className={`text-sm font-medium leading-snug ${
                          note.completed ? 'text-slate-300' : 'text-slate-100'
                        }`}
                      >
                        {note.mainPoint}
                      </span>
                    </button>

                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleNoteCompleted(note.id)}
                        aria-pressed={Boolean(note.completed)}
                        aria-label={
                          note.completed
                            ? `Point ${note.order} finished (tap to unmark)`
                            : `Mark point ${note.order} as finished`
                        }
                        title={note.completed ? 'Finished' : 'Mark as finished'}
                        className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
                      >
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all ${
                            note.completed
                              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-400'
                              : 'border-white/20 text-slate-400 hover:border-white/40 hover:text-white'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleExpand(note.id)}
                        aria-expanded={isExpanded}
                        aria-label={
                          isExpanded
                            ? `Collapse point ${note.order}`
                            : `Expand point ${note.order}`
                        }
                        className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-white' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>

                  {/* Level 2 Expandable Amharic Explanation */}
                  {isExpanded && (
                    <div className="px-3.5 pb-3.5 pt-2 border-t border-white/[0.07] bg-[#161B26]/65">
                      <div className="pl-10">
                        <div className="text-[11px] font-medium text-slate-400 mb-1">
                          Amharic Explanation · በአማርኛ ማብራሪያ
                        </div>
                        {note.amharicExplanation ? (
                          <p className="text-sm text-slate-200 font-ethiopic leading-relaxed whitespace-pre-wrap">
                            {note.amharicExplanation}
                          </p>
                        ) : (
                          <p className="text-xs italic text-slate-400">
                            No Amharic explanation added yet. Tap Edit to write one.
                          </p>
                        )}

                        <div className="mt-3 flex items-center justify-end gap-2 flex-wrap">
                          <button
                            type="button"
                            onClick={() =>
                              setModalState({ open: true, mode: 'edit', note })
                            }
                            aria-label={`Edit point ${note.order}: ${note.mainPoint}`}
                            className="min-h-[36px] px-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-xs font-medium text-slate-200 inline-flex items-center gap-1.5 transition-colors"
                          >
                            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                            Edit
                          </button>

                          {isConfirmingDelete ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  onDeleteNote(note.id);
                                  setConfirmDeleteId(null);
                                }}
                                className="min-h-[36px] px-3 rounded-lg bg-[#EF4444] hover:bg-[#DC2626] text-xs font-semibold text-white transition-colors"
                              >
                                Confirm Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="min-h-[36px] px-2.5 rounded-lg text-xs text-slate-300 hover:bg-white/10"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(note.id)}
                              aria-label={`Delete point ${note.order}: ${note.mainPoint}`}
                              className="min-h-[36px] px-3 rounded-lg bg-white/[0.04] hover:bg-[#EF4444]/15 text-xs font-medium text-slate-300 hover:text-[#FCA5A5] inline-flex items-center gap-1.5 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              Delete
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Floating Crimson + Action Button */}
      <div className="fixed bottom-24 inset-x-0 z-30 pointer-events-none">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 flex justify-end">
          <button
            type="button"
            onClick={() => setModalState({ open: true, mode: 'add' })}
            aria-label={`Add new numbered point to Unit ${unit.number}`}
            className="pointer-events-auto w-14 h-14 rounded-full crimson-glow-fab flex items-center justify-center text-white transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Plus className="w-6 h-6" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalState.open && (
        <NoteModal
          open={modalState.open}
          mode={modalState.mode}
          pointNumber={
            modalState.mode === 'add' ? unitNotes.length + 1 : modalState.note.order
          }
          subjectName={subject.name}
          unitNumber={unit.number}
          initialMainPoint={modalState.mode === 'edit' ? modalState.note.mainPoint : ''}
          initialAmharicExplanation={
            modalState.mode === 'edit' ? modalState.note.amharicExplanation : ''
          }
          onClose={() => setModalState({ open: false })}
          onSave={(mainPoint, amharicExplanation) => {
            if (modalState.mode === 'add') {
              onAddNote(mainPoint, amharicExplanation);
            } else {
              onUpdateNote(modalState.note.id, mainPoint, amharicExplanation);
            }
            setModalState({ open: false });
          }}
        />
      )}
    </div>
  );
}
