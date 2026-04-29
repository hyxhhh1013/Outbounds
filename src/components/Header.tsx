'use client';

import React, { useState } from 'react';
import { useUniverse } from '@/context/UniverseContext';
import { useUI } from '@/context/UIContext';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { User, Bell, Plus } from 'lucide-react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { NotificationModal } from './NotificationModal';
import { ProfileDrawer } from './ProfileDrawer';
import { PostModal } from './PostModal';
import { ChatDrawer } from './ChatDrawer';

export function Header() {
  const { theme } = useUniverse();
  const { 
    isChatOpen, setIsChatOpen,
    isPostOpen, setIsPostOpen,
    isNotifOpen, setIsNotifOpen,
    isProfileOpen, setIsProfileOpen,
  } = useUI();
  const { setActiveChatUser, setActiveChatId } = useApp();
  const [isHidden, setIsHidden] = useState(false);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 100) {
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }
  });

  return (
    <>
      <motion.header 
        animate={{ 
          y: isHidden ? -100 : 0,
        }}
        transition={{ duration: 0.3 }}
        className={cn(
        "fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 lg:px-12 transition-all duration-500",
        "bg-black/20 backdrop-blur-xl border-b border-white/5 shadow-lg"
      )}>
        <div className="flex items-center">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center font-black text-lg", theme.colors.accent, theme.id === 'hacker' ? 'text-black' : 'text-white')}>
              {theme.name[0]}
            </div>
            <span className="text-lg font-bold tracking-tight">
              {theme.name}
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-sm font-bold opacity-60 hover:opacity-100 transition-opacity"
          >
            探索
          </button>
          
          <button 
            onClick={() => setIsPostOpen(true)}
            className="text-sm font-bold opacity-60 hover:opacity-100 transition-opacity"
          >
            发布
          </button>

          <button 
            onClick={() => {
              setActiveChatUser(null);
              setActiveChatId(null);
              setIsChatOpen(true);
            }}
            className="text-sm font-bold opacity-60 hover:opacity-100 transition-opacity"
          >
            消息
          </button>
        </div>

        <div className="flex items-center gap-3 lg:gap-6">
          <button 
            onClick={() => setIsPostOpen(true)}
            className={cn(
              "md:hidden p-2 rounded-lg bg-white/5 border border-white/10",
              theme.colors.foreground
            )}
          >
            <Plus className="w-5 h-5 opacity-60" />
          </button>

          <button 
            onClick={() => setIsNotifOpen(true)}
            className="opacity-40 hover:opacity-100 transition-opacity relative p-2"
          >
            <Bell className="w-5 h-5" />
            <span className={cn(
              "absolute top-2 right-2 w-1.5 h-1.5 rounded-full",
              theme.colors.accent
            )} />
          </button>
          
          <button 
            onClick={() => setIsProfileOpen(true)}
            className={cn(
              "w-9 h-9 flex items-center justify-center rounded-full border transition-transform hover:scale-105 active:scale-95",
              theme.colors.primary,
              "bg-white/5"
            )}
          >
            <User className="w-4 h-4 opacity-70" />
          </button>
        </div>
      </motion.header>

      <NotificationModal isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
      <ProfileDrawer isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
      <PostModal isOpen={isPostOpen} onClose={() => setIsPostOpen(false)} />
      <ChatDrawer isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </>
  );
}
