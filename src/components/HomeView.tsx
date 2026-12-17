import { Atom, Bell, ChevronRight, BookOpen, TrendingUp, Globe } from 'lucide-react';
import type { GradeCurriculum } from '../data/curriculum';
import type { StudyNote } from '../utils/studyStore';

interface HomeViewProps {
  curriculum: GradeCurriculum;
  notes: StudyNote[];
  unreadCount: number;
  dashboardBgUrl?: string;
  onOpenNotifications: () => void;
  onOpenSubjects: () => void;
  onOpenAiTeacher: () => void;
  onOpenUnit: (subjectId: string, unitNumber: number) => void;
}

export function HomeView({
  curriculum,
  notes,
  unreadCount,
  dashboardBgUrl,
  onOpenNotifications,
  onOpenSubjects,
  onOpenAiTeacher,
  onOpenUnit,
}: HomeViewProps) {
  const gradeNotes = notes.filter((n) => n.grade === curriculum.grade);
  const recentNotes = [...gradeNotes].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col relative">
      {dashboardBgUrl && (
        <div aria-hidden="true" className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src={dashboardBgUrl}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#12161F]/70 via-[#12161F]/45 to-[#12161F]/92" />
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#12161F]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
              <Atom className="w-5 h-5 text-white" strokeWidth={1.8} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-white truncate">
                TUTOR AI
              </h1>
              <p className="text-xs text-slate-400 truncate">
                {curriculum.label} Study Companion
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label={`Notifications (${unreadCount} unread)`}
            className="relative min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-slate-200 hover:bg-white/[0.07] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
          >
            <Bell className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
            {unreadCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#EF4444] ring-2 ring-[#12161F]"
              />
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 mx-auto w-full max-w-2xl px-4 sm:px-6 pt-8 pb-28 flex flex-col justify-center">
        {/* Two Signature Pill-Shaped Glassmorphism Hero Cards */}
        <section aria-label="Study entry points" className="space-y-4">
          <button
            type="button"
            onClick={onOpenSubjects}
            className="w-full text-left glass-card-interactive rounded-full p-3 sm:p-4 flex items-center justify-between gap-4 min-h-[96px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full crimson-glow-badge flex items-center justify-center shrink-0">
                <span className="text-2xl sm:text-[26px] font-bold text-white tabular-nums tracking-tight">
                  {curriculum.grade}
                </span>
              </div>

              <div className="min-w-0 py-1">
                <div className="text-xs font-medium text-slate-400 tracking-wide">
                  {curriculum.label}
                </div>
                <div className="mt-0.5 text-base sm:text-lg font-semibold text-white leading-snug">
                  {curriculum.summary}
                </div>
                <div className="mt-1 flex items-center gap-3 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                    <span>{curriculum.subjects.length} Subjects</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Globe className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                    <span>
                      {curriculum.subjects.reduce((acc, s) => acc + s.units.length, 0)} Units
                    </span>
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline">·</span>
                  <span className="hidden sm:inline-flex items-center gap-1 tabular-nums">
                    <TrendingUp className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                    <span>
                      {gradeNotes.length} {gradeNotes.length === 1 ? 'Saved Note' : 'Saved Notes'}
                    </span>
                  </span>
                </div>
              </div>
            </div>

            <ChevronRight
              className="w-5 h-5 text-slate-400 mr-2 shrink-0"
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={onOpenAiTeacher}
            className="w-full text-left glass-card-interactive rounded-full p-3 sm:p-4 flex items-center justify-between gap-4 min-h-[96px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full crimson-glow-badge flex items-center justify-center shrink-0">
                <span className="text-2xl sm:text-[26px] font-bold text-white tracking-tight">
                  AI
                </span>
              </div>

              <div className="min-w-0 py-1">
                <div className="text-base sm:text-lg font-semibold text-white leading-snug">
                  AI Digital Teacher
                </div>
                <div className="mt-0.5 text-xs sm:text-sm text-slate-300">
                  Both in Amharic and English
                </div>
                <div className="mt-1 text-xs text-slate-400 font-ethiopic">
                  በአማርኛ እና በእንግሊዝኛ የጥናት መምህር
                </div>
              </div>
            </div>

            <ChevronRight
              className="w-5 h-5 text-slate-400 mr-2 shrink-0"
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
        </section>

        {/* Recent Study Notes Quick Resume (only shown when student has created notes) */}
        {recentNotes.length > 0 && (
          <section aria-label="Recent study notes" className="mt-8">
            <div className="flex items-center justify-between px-1 mb-3">
              <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Recent Study Notes
              </h2>
              <span className="text-xs text-slate-400 tabular-nums">
                {gradeNotes.length} total
              </span>
            </div>
            <div className="space-y-2">
              {recentNotes.map((note) => {
                const subj = curriculum.subjects.find((s) => s.id === note.subjectId);
                return (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => onOpenUnit(note.subjectId, note.unitNumber)}
                    className="w-full text-left glass-card-interactive rounded-2xl px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-7 h-7 rounded-full crimson-glow-badge text-xs font-bold text-white flex items-center justify-center shrink-0 tabular-nums">
                        {note.order}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white truncate">
                          {note.mainPoint}
                        </p>
                        <p className="text-xs text-slate-400 truncate">
                          {subj?.name ?? note.subjectId} · Unit {note.unitNumber}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
