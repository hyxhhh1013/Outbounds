'use client';

import React, { useState } from 'react';
import { useUniverse } from '@/context/UniverseContext';
import { useUI } from '@/context/UIContext';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { Compass, Plus, MessageSquare, User } from 'lucide-react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

export function Navigation() {
  const { theme } = useUniverse();
  const { isChatOpen, setIsChatOpen, isPostOpen, setIsPostOpen, isProfileOpen, setIsProfileOpen } = useUI();
  const { setActiveChatUser, setActiveChatId } = useApp();
  const [isHidden, setIsHidden] = useState(false);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }
  });

  const navItems = [
    { icon: Compass, label: '探索', id: 'explore', onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
    { icon: Plus, label: '发布', id: 'post', primary: true, onClick: () => setIsPostOpen(true) },
    { icon: MessageSquare, label: '消息', id: 'chat', onClick: () => {
      setActiveChatUser(null);
      setActiveChatId(null);
      setIsChatOpen(true);
    } },
    { icon: User, label: '我的', id: 'profile', onClick: () => setIsProfileOpen(true) },
  ];

  return (
    <motion.nav
      animate={{
        y: isHidden ? 150 : 0,
        opacity: isHidden ? 0.3 : 1
      }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={cn(
      "fixed bottom-0 left-0 right-0 z-40 h-20 lg:h-24 flex items-center justify-center px-6 transition-all duration-500",
      "lg:bottom-8 lg:left-1/2 lg:-translate-x-1/2 lg:w-fit lg:px-10 lg:rounded-full lg:border lg:shadow-2xl",
      theme.colors.nav,
      "border-t lg:border-t-0",
      theme.colors.border,
      "backdrop-blur-md hover:opacity-100 group/nav"
    )}>
      <div className="flex items-end justify-between w-full max-w-lg px-2 lg:px-0 lg:gap-20 h-full pb-4 lg:pb-6">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={item.onClick}
            className={cn(
              "flex flex-col items-center justify-end transition-all group relative flex-1 h-full",
              item.primary ? "z-10" : "opacity-60 hover:opacity-100"
            )}
          >
            {item.primary ? (
              <div className="flex flex-col items-center">
                <div className={cn(
                  "w-14 h-14 lg:w-16 lg:h-16 flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1 mb-2",
                  theme.colors.accent,
                  theme.styles.buttonShape,
                  theme.id === 'hacker' ? 'text-black' : 'text-white'
                )}>
                  <Plus className="w-8 h-8 lg:w-10 lg:h-10 pointer-events-none" />
                </div>
                <span className={cn(
                  "text-[10px] lg:text-xs font-bold uppercase tracking-widest",
                  theme.id === 'hacker' ? 'text-white/80' : 'text-gray-900/80'
                )}>
                  {item.label}
                </span>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-end h-full">
                <item.icon className="w-6 h-6 lg:w-7 lg:h-7 mb-2 transition-transform group-hover:scale-110 group-active:scale-95 pointer-events-none" />
                <span className="text-[10px] lg:text-xs font-bold uppercase tracking-widest opacity-80">
                  {item.label}
                </span>
              </div>
            )}
          </button>
        ))}
      </div>
    </motion.nav>
  );
}
