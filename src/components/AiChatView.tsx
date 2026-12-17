import { useState, type FormEvent } from 'react';
import { BookmarkPlus, Check, Loader2, Send } from 'lucide-react';
import type { GradeCurriculum } from '../data/curriculum';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface AiChatViewProps {
  curriculum: GradeCurriculum;
  defaultLanguage: 'bilingual' | 'english' | 'amharic';
  onSaveAsNote: (
    subjectId: string,
    unitNumber: number,
    mainPoint: string,
    amharicExplanation: string,
  ) => void;
}

const STARTER_PROMPTS = [
  'Explain Unit 1 Historiography in English and Amharic',
  'Summarize Plate Tectonics (Geography Unit 1) in Amharic & English',
  'Explain Theory of Consumer Behavior (Economics Unit 1) simply',
];

export function AiChatView({
  curriculum,
  defaultLanguage,
  onSaveAsNote,
}: AiChatViewProps) {
  const [languageMode, setLanguageMode] = useState<'bilingual' | 'english' | 'amharic'>(
    defaultLanguage,
  );
  const [subjectContext, setSubjectContext] = useState<string>('general');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savingMessageId, setSavingMessageId] = useState<string | null>(null);
  const [saveSubjectId, setSaveSubjectId] = useState<string>(curriculum.subjects[0]?.id ?? 'history');
  const [saveUnitNumber, setSaveUnitNumber] = useState<number>(1);
  const [savedToastId, setSavedToastId] = useState<string | null>(null);

  const sendMessage = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setError(null);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
          languageMode,
          subjectContext,
          grade: curriculum.grade,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok || !data.reply) {
        setError(data.error ?? 'Unable to reach AI Digital Teacher right now.');
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          text: data.reply!,
        },
      ]);
    } catch {
      setError('Network error while contacting AI Digital Teacher. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const selectedSubjectForSave =
    curriculum.subjects.find((s) => s.id === saveSubjectId) ?? curriculum.subjects[0];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#12161F]/90 backdrop-blur-xl">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full crimson-glow-badge flex items-center justify-center text-sm font-bold text-white shrink-0">
                AI
              </div>
              <div className="min-w-0">
                <h1 className="text-base font-semibold text-white truncate">
                  AI Digital Teacher
                </h1>
                <p className="text-xs text-slate-400 truncate">
                  {curriculum.label} · Amharic &amp; English Tutor
                </p>
              </div>
            </div>
          </div>

          {/* Language & Subject Controls */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.05] border border-white/[0.07]">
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
                  onClick={() => setLanguageMode(opt.id)}
                  className={`min-h-[32px] px-2.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    languageMode === opt.id
                      ? 'bg-[#EF4444] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <label className="sr-only" htmlFor="ai-subject-context">
              Subject Context
            </label>
            <select
              id="ai-subject-context"
              value={subjectContext}
              onChange={(e) => setSubjectContext(e.target.value)}
              className="min-h-[36px] rounded-xl bg-[#1E2430] border border-white/10 px-3 text-xs font-medium text-slate-200 focus:outline-none focus:border-[#EF4444]"
            >
              <option value="general">All Subjects</option>
              {curriculum.subjects.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-2xl px-4 sm:px-6 pt-4 pb-44 flex flex-col">
        {messages.length === 0 ? (
          <div className="my-auto py-6">
            <div className="glass-card rounded-3xl p-5 sm:p-6">
              <h2 className="text-base font-semibold text-white">
                Ask your {curriculum.label} Digital Teacher
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-300 font-ethiopic leading-relaxed">
                Ask any History, Geography, or Economics question in English or አማርኛ, then save helpful explanations directly to your numbered study notes.
              </p>

              <div className="mt-4 space-y-2">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="w-full text-left rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] px-3.5 py-2.5 text-xs sm:text-sm text-slate-200 transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3.5">
            {messages.map((msg, idx) => {
              const isUser = msg.role === 'user';
              const previousUserMsg =
                !isUser && idx > 0 && messages[idx - 1]?.role === 'user'
                  ? messages[idx - 1].text
                  : 'AI Teacher Study Point';
              const isSavingThis = savingMessageId === msg.id;
              const isSaved = savedToastId === msg.id;

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] sm:max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap font-ethiopic ${
                      isUser
                        ? 'bg-[#EF4444] text-white rounded-br-sm'
                        : 'glass-card text-slate-100 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {!isUser && (
                    <div className="mt-1.5 flex items-center gap-2">
                      {isSaved ? (
                        <span className="inline-flex items-center gap-1 text-xs text-emerald-400">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Saved to Unit {saveUnitNumber}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setSavingMessageId(isSavingThis ? null : msg.id)
                          }
                          className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors"
                        >
                          <BookmarkPlus className="w-3.5 h-3.5 text-[#EF4444]" aria-hidden="true" />
                          Save as Study Note
                        </button>
                      )}
                    </div>
                  )}

                  {!isUser && isSavingThis && (
                    <div className="mt-2 w-full max-w-sm glass-card rounded-2xl p-3 border border-white/12 space-y-2.5">
                      <div className="text-xs font-semibold text-white">
                        Save explanation to Unit Notes
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <select
                          aria-label="Choose subject for note"
                          value={saveSubjectId}
                          onChange={(e) => {
                            setSaveSubjectId(e.target.value);
                            setSaveUnitNumber(1);
                          }}
                          className="rounded-lg bg-[#12161F] border border-white/12 px-2.5 py-2 text-xs text-white"
                        >
                          {curriculum.subjects.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.name}
                            </option>
                          ))}
                        </select>

                        <select
                          aria-label="Choose unit for note"
                          value={saveUnitNumber}
                          onChange={(e) => setSaveUnitNumber(Number(e.target.value))}
                          className="rounded-lg bg-[#12161F] border border-white/12 px-2.5 py-2 text-xs text-white"
                        >
                          {(selectedSubjectForSave?.units ?? []).map((u) => (
                            <option key={u.number} value={u.number}>
                              Unit {u.number}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setSavingMessageId(null)}
                          className="px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:bg-white/10"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const concisePoint = previousUserMsg.slice(0, 120);
                            onSaveAsNote(
                              saveSubjectId,
                              saveUnitNumber,
                              concisePoint,
                              msg.text,
                            );
                            setSavingMessageId(null);
                            setSavedToastId(msg.id);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[#EF4444] text-xs font-semibold text-white"
                        >
                          Save Note
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="flex items-start">
                <div className="glass-card rounded-2xl px-4 py-3 text-xs text-slate-300 inline-flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-[#EF4444]" aria-hidden="true" />
                  Thinking in English &amp; Amharic...
                </div>
              </div>
            )}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-3 rounded-xl border border-[#EF4444]/40 bg-[#EF4444]/10 px-3.5 py-2.5 text-xs text-[#FCA5A5]"
          >
            {error}
          </div>
        )}
      </main>

      {/* Composer pinned above BottomNav */}
      <div className="fixed bottom-[76px] left-0 right-0 z-30 px-3 pb-2 pointer-events-none">
        <form
          onSubmit={handleSubmit}
          className="pointer-events-auto mx-auto max-w-2xl glass-card rounded-2xl p-2 flex items-center gap-2 border border-white/12"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask in English or አማርኛ..."
            aria-label="Ask the AI Digital Teacher"
            className="flex-1 bg-transparent px-3 py-2 text-sm text-white font-ethiopic placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label="Send question"
            className="min-w-[44px] min-h-[44px] rounded-xl bg-[#EF4444] hover:bg-[#DC2626] disabled:opacity-45 disabled:hover:bg-[#EF4444] flex items-center justify-center text-white transition-colors"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
}
