import { useState } from 'react';
import { ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';
import type { GradeCurriculum, GradeLevel } from '../data/curriculum';
import { countNotesForSubject, type StudyNote } from '../utils/studyStore';
import { SubjectIcon } from './SubjectIcon';

interface SubjectsViewProps {
  curriculum: GradeCurriculum;
  notes: StudyNote[];
  onBack: () => void;
  onSelectSubject: (subjectId: string) => void;
  onChangeGrade: (grade: GradeLevel) => void;
}

const GRADES: GradeLevel[] = [9, 10, 11, 12];

export function SubjectsView({
  curriculum,
  notes,
  onBack,
  onSelectSubject,
  onChangeGrade,
}: SubjectsViewProps) {
  const [showGradePicker, setShowGradePicker] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#12161F]/85 backdrop-blur-xl">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Home"
            className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-slate-200 hover:bg-white/[0.07] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="text-center min-w-0">
            <h1 className="text-base sm:text-lg font-semibold text-white truncate">
              {curriculum.label} Subjects
            </h1>
            <p className="text-xs text-slate-400 truncate">
              Select a subject to start studying
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowGradePicker((prev) => !prev)}
            aria-label="Switch Grade Level"
            aria-expanded={showGradePicker}
            className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-slate-200 hover:bg-white/[0.07] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
          >
            <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {showGradePicker && (
          <div className="border-t border-white/[0.07] bg-[#161B26]/95 px-4 py-3">
            <div className="mx-auto max-w-2xl flex items-center justify-between gap-3 flex-wrap">
              <span className="text-xs font-medium text-slate-300">Ethiopian Curriculum Grade</span>
              <div className="flex items-center gap-1.5">
                {GRADES.map((g) => {
                  const active = g === curriculum.grade;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => {
                        onChangeGrade(g);
                        setShowGradePicker(false);
                      }}
                      className={`min-h-[36px] px-3 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#EF4444] text-white shadow-sm'
                          : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.12] hover:text-white'
                      }`}
                    >
                      Grade {g}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 mx-auto w-full max-w-2xl px-4 sm:px-6 pt-8 pb-28">
        <div className="space-y-4">
          {curriculum.subjects.map((subject) => {
            const noteCount = countNotesForSubject(notes, curriculum.grade, subject.id);
            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onSelectSubject(subject.id)}
                className="w-full text-left glass-card-interactive rounded-full p-3 sm:p-4 flex items-center justify-between gap-4 min-h-[96px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full crimson-glow-badge flex items-center justify-center shrink-0">
                    <SubjectIcon icon={subject.icon} className="w-7 h-7 text-white" />
                  </div>

                  <div className="min-w-0">
                    <h2 className="text-lg sm:text-xl font-semibold text-white truncate">
                      {subject.name}
                    </h2>
                    <p className="mt-0.5 text-xs sm:text-sm text-slate-400 tabular-nums">
                      {subject.units.length} Units · notes &amp; summaries
                      {noteCount > 0 ? ` · ${noteCount} saved` : ''}
                    </p>
                  </div>
                </div>

                <ChevronRight
                  className="w-5 h-5 text-slate-400 mr-2 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
