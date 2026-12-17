import { useState } from 'react';
import { Check, ChevronDown, ChevronRight, FileText, Search, X } from 'lucide-react';
import type { GradeCurriculum } from '../data/curriculum';
import { filterNotesByQuery, type StudyNote } from '../utils/studyStore';

interface AllNotesViewProps {
  curriculum: GradeCurriculum;
  notes: StudyNote[];
  onOpenUnit: (subjectId: string, unitNumber: number) => void;
  onToggleNoteCompleted: (noteId: string) => void;
  onBrowseSubjects: () => void;
}

export function AllNotesView({
  curriculum,
  notes,
  onOpenUnit,
  onToggleNoteCompleted,
  onBrowseSubjects,
}: AllNotesViewProps) {
  const [query, setQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const gradeNotes = notes.filter((n) => n.grade === curriculum.grade);
  const bySubject =
    subjectFilter === 'all'
      ? gradeNotes
      : gradeNotes.filter((n) => n.subjectId === subjectFilter);
  const filtered = filterNotesByQuery(bySubject, query).sort(
    (a, b) => a.subjectId.localeCompare(b.subjectId) || a.unitNumber - b.unitNumber || a.order - b.order,
  );

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#12161F]/85 backdrop-blur-xl">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h1 className="text-lg font-semibold text-white">Study Notes Library</h1>
              <p className="text-xs text-slate-400 tabular-nums">
                {curriculum.label} · {gradeNotes.length}{' '}
                {gradeNotes.length === 1 ? 'note' : 'notes'} saved locally
              </p>
            </div>
          </div>

          {/* Search & Subject Filter */}
          <div className="mt-3 space-y-2.5">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search all English & Amharic notes..."
                aria-label="Search all study notes"
                className="w-full rounded-xl bg-[#1E2430]/90 border border-white/10 pl-9 pr-9 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#EF4444]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear notes search"
                  className="absolute right-2 min-w-[32px] min-h-[32px] flex items-center justify-center text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              <button
                type="button"
                onClick={() => setSubjectFilter('all')}
                className={`min-h-[34px] px-3 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  subjectFilter === 'all'
                    ? 'bg-[#EF4444] text-white'
                    : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.11]'
                }`}
              >
                All Subjects
              </button>
              {curriculum.subjects.map((subj) => (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => setSubjectFilter(subj.id)}
                  className={`min-h-[34px] px-3 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    subjectFilter === subj.id
                      ? 'bg-[#EF4444] text-white'
                      : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.11]'
                  }`}
                >
                  {subj.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-2xl px-4 sm:px-6 pt-5 pb-28">
        {gradeNotes.length === 0 ? (
          <div className="glass-card rounded-2xl p-6 sm:p-8 text-center mt-4">
            <div className="w-12 h-12 rounded-full crimson-glow-badge mx-auto flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-base font-semibold text-white">
              Your {curriculum.label} notebook is empty
            </h2>
            <p className="mt-1.5 text-sm text-slate-400 max-w-sm mx-auto leading-relaxed">
              Open a subject and choose any unit to write numbered English points with detailed Amharic explanations.
            </p>
            <button
              type="button"
              onClick={onBrowseSubjects}
              className="mt-5 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] text-sm font-semibold text-white shadow-lg shadow-[#EF4444]/25 transition-colors"
            >
              Browse {curriculum.label} Subjects
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="glass-card rounded-2xl p-6 text-center">
            <p className="text-sm text-slate-300">No matching notes found.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((note) => {
              const subj = curriculum.subjects.find((s) => s.id === note.subjectId);
              const isExpanded = expandedIds.includes(note.id);

              return (
                <article
                  key={note.id}
                  className="glass-card rounded-xl overflow-hidden border border-white/[0.08]"
                >
                  <div className="flex items-center justify-between gap-1 pr-2 hover:bg-white/[0.03] transition-colors">
                    <button
                      type="button"
                      onClick={() => toggleExpand(note.id)}
                      aria-expanded={isExpanded}
                      className="flex-1 text-left px-3.5 py-2.5 min-h-[54px] flex items-center gap-3 min-w-0"
                    >
                      <span className="w-7 h-7 rounded-full crimson-glow-badge text-xs font-bold text-white flex items-center justify-center shrink-0 tabular-nums">
                        {note.order}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-100 leading-snug">
                          {note.mainPoint}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {subj?.name ?? note.subjectId} · Unit {note.unitNumber}
                        </p>
                      </div>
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
                        className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center"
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
                        aria-label={isExpanded ? 'Collapse note' : 'Expand note'}
                        className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-slate-400 hover:text-white"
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

                  {isExpanded && (
                    <div className="px-3.5 pb-3.5 pt-2 border-t border-white/[0.07] bg-[#161B26]/65 pl-13">
                      <p className="text-sm text-slate-200 font-ethiopic leading-relaxed whitespace-pre-wrap">
                        {note.amharicExplanation || 'No Amharic explanation added yet.'}
                      </p>
                      <div className="mt-3 flex justify-end">
                        <button
                          type="button"
                          onClick={() => onOpenUnit(note.subjectId, note.unitNumber)}
                          className="min-h-[36px] px-3 rounded-lg bg-white/[0.07] hover:bg-white/[0.12] text-xs font-medium text-white inline-flex items-center gap-1"
                        >
                          Open Unit {note.unitNumber}
                          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
