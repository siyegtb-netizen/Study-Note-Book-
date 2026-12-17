import { Bookmark, ChevronLeft, ChevronRight } from 'lucide-react';
import type { CurriculumSubject, GradeLevel } from '../data/curriculum';
import { countNotesForUnit, makeUnitKey, type StudyNote } from '../utils/studyStore';
import { SubjectIcon } from './SubjectIcon';

interface UnitsViewProps {
  grade: GradeLevel;
  subject: CurriculumSubject;
  notes: StudyNote[];
  bookmarks: string[];
  onBack: () => void;
  onSelectUnit: (unitNumber: number) => void;
}

export function UnitsView({
  grade,
  subject,
  notes,
  bookmarks,
  onBack,
  onSelectUnit,
}: UnitsViewProps) {
  const unitRangeLabel = `Units 1–${subject.units.length}`;

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#12161F]/85 backdrop-blur-xl">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Subjects"
            className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-slate-200 hover:bg-white/[0.07] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="text-center min-w-0">
            <h1 className="text-base sm:text-lg font-semibold text-white truncate">
              {subject.name}
            </h1>
            <p className="text-xs text-slate-400 truncate">
              Grade {grade} · Ethiopian Curriculum
            </p>
          </div>

          <div className="w-11 h-11 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0">
            <SubjectIcon icon={subject.icon} className="w-5 h-5 text-[#EF4444]" />
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-2xl px-4 sm:px-6 pt-5 pb-28">
        {/* Subject Header Banner */}
        <section
          aria-label="Subject overview"
          className="glass-card rounded-2xl px-4 py-3.5 mb-5 flex items-center justify-between gap-3"
        >
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-semibold text-white">
              {subject.name} — {unitRangeLabel}, Ethiopian Curriculum
            </p>
            <p className="mt-0.5 text-xs text-slate-400">
              Select a unit to write and review numbered bilingual study notes
            </p>
          </div>
          <span className="text-xs font-medium text-slate-300 shrink-0 tabular-nums">
            Grade {grade}
          </span>
        </section>

        {/* Vertical List of Numbered Units */}
        <div className="space-y-2.5">
          {subject.units.map((unit) => {
            const noteCount = countNotesForUnit(notes, grade, subject.id, unit.number);
            const isBookmarked = bookmarks.includes(makeUnitKey(grade, subject.id, unit.number));

            return (
              <button
                key={unit.number}
                type="button"
                onClick={() => onSelectUnit(unit.number)}
                className="w-full text-left glass-card-interactive rounded-2xl px-3.5 py-3 flex items-center justify-between gap-3 min-h-[64px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-9 h-9 rounded-full crimson-glow-badge text-sm font-bold text-white flex items-center justify-center shrink-0 tabular-nums">
                    {unit.number}
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-sm sm:text-[15px] font-semibold text-white leading-snug">
                      {unit.title}
                    </h2>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-400">
                      <span className="truncate">{unit.subtitle}</span>
                      <span aria-hidden="true">·</span>
                      <span className="shrink-0 tabular-nums">
                        {noteCount === 0 ? '0 notes' : `${noteCount} ${noteCount === 1 ? 'note' : 'notes'}`}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {isBookmarked && (
                    <Bookmark
                      className="w-4 h-4 text-[#EF4444] fill-[#EF4444]"
                      aria-label="Bookmarked unit"
                    />
                  )}
                  <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
