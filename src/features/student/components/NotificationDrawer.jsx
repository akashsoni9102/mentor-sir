import React from 'react';
import { X, CheckCheck, Bell, Sparkles, Calendar, BookOpen, Volume2, VolumeX } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
export const NotificationDrawer = ({ isOpen, onClose }) => {
  const { notifications, markNotificationRead, markAllNotificationsRead, soundEnabled, toggleSound } = useApp();
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 260 }}
            className="w-full max-w-sm h-full glass-panel border-l border-slate-200 dark:border-purple-500/20 p-5 flex flex-col shadow-2xl overflow-hidden bg-white/95 dark:bg-[#0B1026]/95"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-purple-500/10 mb-4">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                <h3 className="font-bold text-slate-900 dark:text-white text-base">Notifications</h3>
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="text-[10px] font-bold bg-purple-600 text-white px-2 py-0.5 rounded-full">
                    {notifications.filter(n => !n.read).length} new
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={toggleSound}
                  className={`p-1.5 rounded-lg transition-colors text-xs flex items-center gap-1 ${
                    soundEnabled
                      ? 'text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30'
                      : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                  }`}
                  title={
                    soundEnabled
                      ? 'Notification chimes enabled (Click to mute)'
                      : 'Notification chimes muted (Click to unmute)'
                  }
                >
                  {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <button
                  onClick={onClose}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-48 text-center text-slate-400">
                  <Bell className="w-8 h-8 mb-2 opacity-30" />
                  <p className="text-sm">No notifications yet</p>
                </div>
              ) : (
                notifications.map(item => (
                  <div
                    key={item.id}
                    onClick={() => markNotificationRead(item.id)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                      !item.read
                        ? 'bg-purple-50 dark:bg-purple-950/40 border-purple-300 dark:border-purple-500/30'
                        : 'bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 shrink-0">
                        {item.type === 'streak' && <Sparkles className="w-4 h-4 text-amber-500" />}
                        {item.type === 'mentorship' && (
                          <Calendar className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        )}
                        {item.type === 'session_alert' && <Calendar className="w-4 h-4 text-amber-500 animate-pulse" />}
                        {item.type === 'ai_reply' && <Sparkles className="w-4 h-4 text-purple-500" />}
                        {item.type === 'task_reminder' && <BookOpen className="w-4 h-4 text-sky-500" />}
                        {item.type === 'system' && <Bell className="w-4 h-4 text-emerald-500" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100">{item.title}</h4>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500">{item.timestamp}</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.message}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="pt-3 border-t border-slate-200 dark:border-purple-500/10 mt-auto space-y-2">
              <button
                onClick={markAllNotificationsRead}
                className="w-full py-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-300 flex items-center justify-center gap-1.5 transition-colors"
              >
                <CheckCheck className="w-4 h-4" /> Mark all as read
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
