import { useRef, useState, type ChangeEvent } from 'react';
import { Download, GraduationCap, Image as ImageIcon, Trash2, Upload, X } from 'lucide-react';
import type { GradeLevel } from '../data/curriculum';
import type { StudyNote, UserProfile } from '../utils/studyStore';
import { readImageAsDataUrl } from '../utils/imageUpload';

interface ProfileViewProps {
  profile: UserProfile;
  notes: StudyNote[];
  bookmarksCount: number;
  onUpdateProfile: (updates: Partial<UserProfile>) => void;
  onClearAllNotes: () => void;
}

const GRADES: GradeLevel[] = [9, 10, 11, 12];

export function ProfileView({
  profile,
  notes,
  bookmarksCount,
  onUpdateProfile,
  onClearAllNotes,
}: ProfileViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [bgError, setBgError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleBgUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setBgError(null);
      const dataUrl = await readImageAsDataUrl(file);
      onUpdateProfile({ dashboardBgUrl: dataUrl });
    } catch (err) {
      setBgError(err instanceof Error ? err.message : 'Unable to load image.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleExport = () => {
    const payload = JSON.stringify({ profile, notes }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tutor-ai-grade-${profile.activeGrade}-notes.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#12161F]/85 backdrop-blur-xl">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full crimson-glow-badge flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-semibold text-white">Student Profile</h1>
              <p className="text-xs text-slate-400">
                Grade {profile.activeGrade} · Local Study Preferences
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-2xl px-4 sm:px-6 pt-5 pb-28 space-y-4">
        {/* Study Stats Strip */}
        <section aria-label="Study summary" className="grid grid-cols-3 gap-2.5">
          <div className="glass-card rounded-2xl p-3.5 text-center">
            <div className="text-xl font-bold text-white tabular-nums">{notes.length}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Saved Notes</div>
          </div>
          <div className="glass-card rounded-2xl p-3.5 text-center">
            <div className="text-xl font-bold text-white tabular-nums">{bookmarksCount}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Bookmarked Units</div>
          </div>
          <div className="glass-card rounded-2xl p-3.5 text-center">
            <div className="text-xl font-bold text-[#EF4444] tabular-nums">
              G{profile.activeGrade}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">Active Grade</div>
          </div>
        </section>

        {/* Grade Expansion Selector */}
        <section className="glass-card rounded-2xl p-4 space-y-3">
          <div>
            <h2 className="text-sm font-semibold text-white">Curriculum Grade Level</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Defaulted to Grade 11 and expandable across Ethiopian secondary grades.
            </p>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {GRADES.map((g) => {
              const active = profile.activeGrade === g;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => onUpdateProfile({ activeGrade: g })}
                  className={`min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold transition-colors tabular-nums ${
                    active
                      ? 'bg-[#EF4444] text-white shadow-md shadow-[#EF4444]/30'
                      : 'bg-white/[0.05] text-slate-300 hover:bg-white/[0.1] hover:text-white'
                  }`}
                >
                  Grade {g}
                </button>
              );
            })}
          </div>
        </section>

        {/* Student Details */}
        <section className="glass-card rounded-2xl p-4 space-y-3.5">
          <h2 className="text-sm font-semibold text-white">Student Details</h2>
          <div>
            <label htmlFor="profile-name" className="block text-xs text-slate-400 mb-1">
              Student Name
            </label>
            <input
              id="profile-name"
              type="text"
              value={profile.name}
              onChange={(e) => onUpdateProfile({ name: e.target.value })}
              className="w-full rounded-xl bg-[#12161F]/80 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#EF4444]"
            />
          </div>
          <div>
            <label htmlFor="profile-school" className="block text-xs text-slate-400 mb-1">
              School Name
            </label>
            <input
              id="profile-school"
              type="text"
              value={profile.school}
              onChange={(e) => onUpdateProfile({ school: e.target.value })}
              className="w-full rounded-xl bg-[#12161F]/80 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#EF4444]"
            />
          </div>
          <div>
            <span className="block text-xs text-slate-400 mb-1.5">
              Default AI Teacher Language
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'bilingual', label: 'EN + አማ' },
                  { id: 'english', label: 'English' },
                  { id: 'amharic', label: 'አማርኛ' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdateProfile({ preferredLanguage: opt.id })}
                  className={`min-h-[40px] rounded-xl text-xs font-medium transition-colors ${
                    profile.preferredLanguage === opt.id
                      ? 'bg-white/15 text-white border border-white/25'
                      : 'bg-white/[0.04] text-slate-300 border border-white/[0.06] hover:bg-white/[0.08]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Main Dashboard Background */}
        <section className="glass-card rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-white">Main Dashboard Background</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Set a custom portrait or study wallpaper behind the Home cards.
              </p>
            </div>
            {profile.dashboardBgUrl ? (
              <img
                src={profile.dashboardBgUrl}
                alt="Dashboard background preview"
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-xl object-cover border border-white/15 shrink-0"
              />
            ) : (
              <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0">
                <ImageIcon className="w-5 h-5 text-slate-400" aria-hidden="true" />
              </div>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => void handleBgUpload(e)}
            aria-label="Upload dashboard background image"
            className="hidden"
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="min-h-[44px] px-4 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2 transition-colors"
            >
              <Upload className="w-4 h-4" aria-hidden="true" />
              {profile.dashboardBgUrl ? 'Change Background' : 'Upload Background Photo'}
            </button>

            {profile.dashboardBgUrl && (
              <button
                type="button"
                onClick={() => onUpdateProfile({ dashboardBgUrl: undefined })}
                className="min-h-[44px] px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-xs sm:text-sm font-medium text-slate-200 inline-flex items-center gap-1.5 transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                Reset to Dark Slate
              </button>
            )}
          </div>

          {bgError && (
            <p role="alert" className="text-xs text-[#F87171]">
              {bgError}
            </p>
          )}
        </section>

        {/* Data Management */}
        <section className="glass-card rounded-2xl p-4 space-y-3">
          <h2 className="text-sm font-semibold text-white">Local Backup &amp; Storage</h2>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleExport}
              className="min-h-[44px] px-4 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] text-xs sm:text-sm font-medium text-white inline-flex items-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Export Notes JSON
            </button>

            {confirmReset ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClearAllNotes();
                    setConfirmReset(false);
                  }}
                  className="min-h-[44px] px-4 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] text-xs font-semibold text-white"
                >
                  Confirm Clear All Notes
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[44px] px-3 rounded-xl text-xs text-slate-300 hover:bg-white/10"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                disabled={notes.length === 0}
                className="min-h-[44px] px-4 rounded-xl bg-white/[0.04] hover:bg-[#EF4444]/15 disabled:opacity-40 text-xs sm:text-sm font-medium text-slate-300 hover:text-[#FCA5A5] inline-flex items-center gap-2 transition-colors"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                Clear Saved Notes
              </button>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
