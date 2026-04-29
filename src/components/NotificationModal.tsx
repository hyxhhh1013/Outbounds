'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { cn } from '@/lib/utils';
import { X, Bell, Heart, MessageSquare, Zap } from 'lucide-react';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ICON_MAP: Record<string, any> = {
  like: Heart,
  comment: MessageSquare,
  system: Zap,
};

export function NotificationModal({ isOpen, onClose }: NotificationModalProps) {
  const { theme } = useUniverse();
  const [notifications, setNotifications] = useState<any[]>([]);

  const fetchNotifications = async () => {
    try {
      const res = await fetch('/api/notifications');
      const result = await res.json();
      if (result.success) setNotifications(result.data);
    } catch (err) {
      console.error('Failed to fetch notifications:', err);
    }
  };

  useEffect(() => {
    if (isOpen) fetchNotifications();
  }, [isOpen]);

  const markAllAsRead = async () => {
    try {
      const res = await fetch('/api/notifications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ read: true }),
      });
      if (res.ok) fetchNotifications();
    } catch (err) {
      console.error('Failed to mark all as read:', err);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center p-4 lg:p-6 lg:justify-end lg:items-start pt-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={cn(
              "relative w-full max-w-sm overflow-hidden",
              theme.colors.card,
              theme.colors.foreground,
              theme.colors.border,
              "border shadow-2xl rounded-2xl"
            )}
          >
            <div className="p-4 border-b border-current/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 pointer-events-none" />
                <h3 className="text-sm font-black uppercase tracking-widest">通知</h3>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <X className="w-5 h-5 opacity-40 pointer-events-none" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto">
              {notifications.length > 0 ? (
                <div className="divide-y divide-current/10">
                  {notifications.map((notif) => {
                    const Icon = ICON_MAP[notif.type] || Bell;
                    return (
                      <div key={notif.id} className={cn(
                        "p-4 hover:bg-white/5 transition-colors cursor-pointer group relative",
                        !notif.read && "bg-white/[0.02]"
                      )}>
                        <div className="flex items-start gap-3">
                          <div className={cn("p-2 rounded-lg bg-white/5", notif.color || "text-current")}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1">
                            <p className={cn(
                              "text-sm font-medium transition-opacity",
                              notif.read ? "opacity-60" : "opacity-100"
                            )}>
                              {notif.text}
                            </p>
                            <span className="text-[10px] font-mono opacity-40 mt-1 block">
                              {notif.time || '刚刚'}
                            </span>
                          </div>
                          {!notif.read && (
                            <div className={cn("w-1.5 h-1.5 rounded-full mt-2", theme.colors.accent)} />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-8 text-center opacity-40">
                  <Bell className="w-8 h-8 mx-auto mb-3 opacity-50" />
                  <p className="text-xs font-bold uppercase tracking-widest">没有新通知</p>
                </div>
              )}
            </div>
            
            <div className="p-3 border-t border-current/10 text-center bg-white/5">
              <button 
                onClick={markAllAsRead}
                className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50 hover:opacity-100 transition-opacity"
              >
                Mark all as read
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
