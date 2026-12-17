import { BookOpen, FileText, Home, MessageCircle, User } from 'lucide-react';

export type NavTab = 'home' | 'subjects' | 'notes' | 'ai-chat' | 'profile';

interface BottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

const NAV_ITEMS: Array<{ id: NavTab; label: string; Icon: typeof Home }> = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'subjects', label: 'Subjects', Icon: BookOpen },
  { id: 'notes', label: 'Notes', Icon: FileText },
  { id: 'ai-chat', label: 'AI Chat', Icon: MessageCircle },
  { id: 'profile', label: 'Profile', Icon: User },
];

export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 left-0 right-0 z-40 px-3 pb-3 pt-1 pointer-events-none"
    >
      <div className="pointer-events-auto mx-auto max-w-2xl rounded-[28px] border border-white/10 bg-[#1A202B]/90 backdrop-blur-xl shadow-[0_-8px_32px_rgba(0,0,0,0.45)]">
        <div className="grid grid-cols-5 items-center px-1.5 py-1.5">
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectTab(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center min-h-[48px] rounded-2xl px-1 py-1.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444] ${
                  isActive
                    ? 'text-white bg-white/[0.07]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]'
                }`}
              >
                <Icon
                  className={`w-5 h-5 transition-colors ${
                    isActive ? 'text-[#EF4444]' : 'text-slate-400'
                  }`}
                  strokeWidth={isActive ? 2.3 : 1.8}
                  aria-hidden="true"
                />
                <span
                  className={`mt-1 text-[11px] leading-none whitespace-nowrap tracking-tight ${
                    isActive ? 'font-semibold text-white' : 'font-medium text-slate-400'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
