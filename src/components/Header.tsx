'use client';

import React, { useState } from 'react';
import { useUniverse } from '@/context/UniverseContext';
import { useUI } from '@/context/UIContext';
import { useApp } from '@/context/AppContext';
import { UniverseType } from '@/constants/themes';
import { cn } from '@/lib/utils';
import { User, Bell, Plus, ArrowUpRight, Terminal, Palette, Sparkles, Zap } from 'lucide-react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

const UNIVERSE_TABS: Array<{ id: UniverseType; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'hacker', label: '极客', icon: Terminal },
  { id: 'art', label: '艺术', icon: Palette },
  { id: 'acg', label: '二次元', icon: Sparkles },
];

export function Header() {
  const { currentUniverse, theme, switchUniverse } = useUniverse();
  const {
    setIsChatOpen,
    setIsPostOpen,
    setIsNotifOpen,
    setIsProfileOpen,
    setIsAuthOpen,
    setIsPassportOpen,
  } = useUI();
  const { setActiveChatUser, setActiveChatId, user, warpEnergy } = useApp();
  const [isHidden, setIsHidden] = useState(false);

  const handleProfileClick = () => {
    if (!user) {
      setIsAuthOpen(true);
    } else {
      setIsProfileOpen(true);
    }
  };

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 100) {
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }
  });

  const headerSurface =
    currentUniverse === 'hacker'
      ? 'bg-[#06070a]/75 border-white/10 text-white shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
      : currentUniverse === 'art'
        ? 'bg-[#f4f1ea]/85 border-black/10 text-[#1a1a1a] shadow-[0_4px_20px_rgba(26,26,26,0.06)]'
        : 'bg-white/75 border-[#ff94b4]/25 text-[#c8326b] shadow-[0_6px_24px_rgba(255,107,157,0.14)]';

  const pillContainer =
    currentUniverse === 'hacker'
      ? 'bg-white/[0.06] border-white/10'
      : currentUniverse === 'art'
        ? 'bg-black/[0.05] border-black/10'
        : 'bg-[#ff94b4]/15 border-[#ff94b4]/30';

  const iconBtnClass =
    currentUniverse === 'hacker'
      ? 'bg-white/[0.06] border-white/10 text-white/75 hover:text-white hover:border-[#2de38e]/50'
      : currentUniverse === 'art'
        ? 'bg-black/[0.04] border-black/10 text-[#1a1a1a]/75 hover:text-[#1a1a1a] hover:border-[#8c7e6a]'
        : 'bg-white/80 border-[#ff94b4]/30 text-[#d83f79] hover:border-[#ff6b9d]';

  return (
    <motion.header
      animate={{ y: isHidden ? -100 : 0 }}
      transition={{ duration: 0.28 }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-10 backdrop-blur-xl border-b transition-colors duration-500',
        headerSurface,
      )}
    >
      {/* 左侧品牌徽标 */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="flex items-center gap-2.5 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="回到界外顶部"
        >
          <div
            className={cn(
              'w-8 h-8 rounded-lg flex items-center justify-center font-black text-base transition-transform group-hover:scale-105',
              theme.colors.accent,
              theme.id === 'hacker' ? 'text-black' : 'text-white',
            )}
          >
            {theme.name[0]}
          </div>
          <div className="flex flex-col items-start leading-tight">
            <span className="text-sm sm:text-base font-bold tracking-tight">{theme.name}</span>
            <span className="text-[9px] font-mono uppercase tracking-[0.18em] opacity-55 hidden sm:inline">
              OUTBOUNDS
            </span>
          </div>
        </button>

        {/* 三宇宙直达切换胶囊（桌面端） */}
        <div
          role="tablist"
          aria-label="切换平行宇宙"
          className={cn('hidden md:flex items-center p-1 rounded-full border ml-3', pillContainer)}
        >
          {UNIVERSE_TABS.map((u) => {
            const Icon = u.icon;
            const active = currentUniverse === u.id;
            return (
              <button
                key={u.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchUniverse(u.id)}
                className={cn(
                  'relative px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer',
                  active
                    ? currentUniverse === 'hacker'
                      ? 'text-black'
                      : 'text-white'
                    : 'opacity-65 hover:opacity-100',
                )}
              >
                {active && (
                  <motion.div
                    layoutId="header-universe-pill"
                    className={cn('absolute inset-0 rounded-full', theme.colors.accent)}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <Icon className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">{u.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 中间功能导航（桌面端） */}
      <div className="hidden lg:flex items-center gap-7">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-xs font-bold uppercase tracking-widest opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
        >
          探索
        </button>
        <button
          type="button"
          onClick={() => setIsPostOpen(true)}
          className="text-xs font-bold uppercase tracking-widest opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
        >
          发布
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveChatUser(null);
            setActiveChatId(null);
            setIsChatOpen(true);
          }}
          className="text-xs font-bold uppercase tracking-widest opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
        >
          消息
        </button>
      </div>

      {/* 右侧操作与主站回链 */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        <button
          type="button"
          onClick={() => setIsPassportOpen(true)}
          aria-label="打开我的跨界护照与破茧能量"
          className={cn(
            'inline-flex items-center gap-1.5 h-9 px-3 rounded-full border text-xs font-mono font-bold transition-all cursor-pointer',
            iconBtnClass,
          )}
          title="查看跨界护照、探索分布与破茧能量"
        >
          <Zap className="w-3.5 h-3.5 fill-current" />
          <span>{warpEnergy}</span>
          <span className="hidden sm:inline opacity-75 font-sans text-[11px]">护照</span>
        </button>

        <a
          href="https://hyxhhh.site/"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'hidden sm:inline-flex items-center gap-1 h-9 px-3 rounded-full border text-[11px] font-mono tracking-wider transition-all',
            iconBtnClass,
          )}
          title="返回作者个人门户 hyxhhh.site"
        >
          <span>奕轩.Dev</span>
          <ArrowUpRight className="w-3 h-3 opacity-75" />
        </a>

        <button
          type="button"
          onClick={() => setIsPostOpen(true)}
          aria-label="发布动态卡片"
          className={cn('md:hidden w-9 h-9 rounded-full border flex items-center justify-center transition-all cursor-pointer', iconBtnClass)}
        >
          <Plus className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => setIsNotifOpen(true)}
          aria-label="查看系统通知"
          className={cn('w-9 h-9 rounded-full border flex items-center justify-center relative transition-all cursor-pointer', iconBtnClass)}
        >
          <Bell className="w-4 h-4" />
          <span className={cn('absolute top-2 right-2 w-1.5 h-1.5 rounded-full', theme.colors.accent)} />
        </button>

        <button
          type="button"
          onClick={handleProfileClick}
          aria-label={user ? '打开个人中心' : '登录或注册'}
          className={cn('w-9 h-9 rounded-full border flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer', iconBtnClass)}
        >
          <User className="w-4 h-4" />
        </button>
      </div>
    </motion.header>
  );
}
