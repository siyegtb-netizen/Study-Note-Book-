import { useEffect, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { Check, X } from 'lucide-react';
import { validateNoteInput } from '../utils/studyStore';

interface NoteModalProps {
  open: boolean;
  mode: 'add' | 'edit';
  pointNumber: number;
  subjectName: string;
  unitNumber: number;
  initialMainPoint?: string;
  initialAmharicExplanation?: string;
  onClose: () => void;
  onSave: (mainPoint: string, amharicExplanation: string) => void;
}

export function NoteModal({
  open,
  mode,
  pointNumber,
  subjectName,
  unitNumber,
  initialMainPoint = '',
  initialAmharicExplanation = '',
  onClose,
  onSave,
}: NoteModalProps) {
  const [mainPoint, setMainPoint] = useState(initialMainPoint);
  const [amharicExplanation, setAmharicExplanation] = useState(initialAmharicExplanation);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setMainPoint(initialMainPoint);
      setAmharicExplanation(initialAmharicExplanation);
      setError(null);
    }
  }, [open, initialMainPoint, initialAmharicExplanation]);

  if (!open) return null;

  const confirmAndSave = () => {
    const check = validateNoteInput(mainPoint, amharicExplanation);
    if (!check.valid) {
      setError(check.error ?? 'Invalid study note.');
      return;
    }
    onSave(check.trimmedPoint, check.trimmedAmharic);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    confirmAndSave();
  };

  const hasMainPoint = mainPoint.trim().length > 0;

  const modalContent = (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="note-modal-title"
    >
      <div className="w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl glass-card border border-white/15 p-5 sm:p-6 shadow-2xl">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-full crimson-glow-badge text-sm font-bold text-white flex items-center justify-center shrink-0 tabular-nums">
              {pointNumber}
            </span>
            <div className="min-w-0">
              <h2
                id="note-modal-title"
                className="text-base sm:text-lg font-semibold text-white truncate"
              >
                {mode === 'add' ? `Add Point #${pointNumber}` : `Edit Point #${pointNumber}`}
              </h2>
              <p className="text-xs text-slate-400 truncate">
                {subjectName} · Unit {unitNumber}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={confirmAndSave}
              aria-label="Confirm and save note"
              title="Confirm and save note"
              className={`min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                hasMainPoint
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-500/30'
                  : 'bg-white/[0.08] text-slate-400 hover:text-white hover:bg-white/[0.14]'
              }`}
            >
              <Check className="w-5 h-5" strokeWidth={2.4} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close note dialog"
              className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="note-main-point"
              className="block text-xs font-semibold text-slate-200 mb-1.5"
            >
              Main Point / Definition (English)
            </label>
            <input
              id="note-main-point"
              type="text"
              value={mainPoint}
              onChange={(e) => {
                setMainPoint(e.target.value);
                if (error) setError(null);
              }}
              placeholder="e.g., Definition of Historiography"
              maxLength={240}
              autoFocus
              className="w-full rounded-xl bg-[#12161F]/85 border border-white/12 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#EF4444] focus:ring-1 focus:ring-[#EF4444]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="note-amharic-explanation"
                className="block text-xs font-semibold text-slate-200"
              >
                Detailed Explanation (Amharic · በአማርኛ ዝርዝር ማብራሪያ)
              </label>
              <span className="text-[11px] text-slate-400 shrink-0">Optional</span>
            </div>
            <textarea
              id="note-amharic-explanation"
              rows={3}
              value={amharicExplanation}
              onChange={(e) => setAmharicExplanation(e.target.value)}
              placeholder="በአማርኛ ዝርዝር ማብራሪያ እዚህ ይጻፉ (optional)..."
              className="w-full rounded-xl bg-[#12161F]/85 border border-white/12 px-3.5 py-2.5 text-sm text-white font-ethiopic leading-relaxed placeholder:text-slate-500 focus:outline-none focus:border-[#EF4444] focus:ring-1 focus:ring-[#EF4444]"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-[#F87171]">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.08] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-5 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] text-sm font-semibold text-white shadow-lg shadow-[#EF4444]/25 inline-flex items-center gap-2 transition-colors"
            >
              <Check className="w-4 h-4" strokeWidth={2.4} aria-hidden="true" />
              {mode === 'add' ? 'Save Point' : 'Update Point'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(modalContent, document.body);
  }

  return modalContent;
}
