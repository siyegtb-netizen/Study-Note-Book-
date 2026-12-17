import { Bell, CheckCheck, X } from 'lucide-react';
import type { NotificationItem } from '../utils/studyStore';

interface NotificationsModalProps {
  open: boolean;
  notifications: NotificationItem[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onDismiss: (id: string) => void;
}

export function NotificationsModal({
  open,
  notifications,
  onClose,
  onMarkAllRead,
  onDismiss,
}: NotificationsModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 backdrop-blur-sm p-4 pt-16"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notifications-title"
    >
      <div className="w-full max-w-md rounded-3xl glass-card p-5 border border-white/12 shadow-2xl">
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full crimson-glow-badge flex items-center justify-center">
              <Bell className="w-4 h-4 text-white" aria-hidden="true" />
            </div>
            <div>
              <h2 id="notifications-title" className="text-base font-semibold text-white">
                Study Updates
              </h2>
              <p className="text-xs text-slate-400">
                {notifications.filter((n) => !n.read).length} unread reminders
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {notifications.some((n) => !n.read) && (
              <button
                type="button"
                onClick={onMarkAllRead}
                className="min-h-[40px] px-3 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5 whitespace-nowrap"
              >
                <CheckCheck className="w-3.5 h-3.5" aria-hidden="true" />
                Mark read
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close notifications"
              className="min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-2.5 max-h-[60vh] overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-400">
              You are all caught up.
            </div>
          ) : (
            notifications.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl p-3.5 border transition-colors ${
                  item.read
                    ? 'bg-white/[0.02] border-white/[0.06]'
                    : 'bg-white/[0.05] border-[#EF4444]/30'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                      <span className="font-medium text-slate-200">{item.title}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.timeLabel}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-300">{item.body}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDismiss(item.id)}
                    aria-label={`Dismiss ${item.title}`}
                    className="min-w-[32px] min-h-[32px] rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
