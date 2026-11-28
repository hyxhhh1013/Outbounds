'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { useUI } from '@/context/UIContext';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { X, ShieldCheck, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { LockedContent, UnlockedContent, DetailVisual } from './detail';
import { Card } from '@/types';
import { getAuthUserId } from '@/constants/user';
import { api } from '@/lib/api';

interface DetailModalProps {
  card: Card | null;
  onClose: () => void;
}

export function DetailModal({ card, onClose }: DetailModalProps) {
  const { theme, currentUniverse } = useUniverse();
  const { setIsChatOpen } = useUI();
  const { setActiveChatUser, setInitialChatMessage, joinedGuilds, joinGuild, reloadUser } = useApp();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const [isChatting, setIsChatting] = useState(false);
  const [checkingUnlock, setCheckingUnlock] = useState(true);

  const isMember = joinedGuilds.includes(currentUniverse);
  const userId = getAuthUserId();

  useEffect(() => {
    if (!card || !userId) {
      setCheckingUnlock(false);
      return;
    }

    const checkUnlock = async () => {
      try {
        const res = await api.get<string[]>(`/api/cards/unlocked?userId=${userId}`);
        if (res.success && res.data) {
          setIsUnlocked(res.data.includes(card!.id));
        }
      } catch {
        // default to locked
      } finally {
        setCheckingUnlock(false);
      }
    };

    checkUnlock();
  }, [card, userId]);

  const handleUnlock = async () => {
    if (!userId || !card) return;

    try {
      const res = await api.post('/api/cards/unlock', { userId, cardId: card.id });
      if (res.success) {
        setIsUnlocked(true);
        await reloadUser();
      } else {
        alert(res.error || '解锁失败');
      }
    } catch (err) {
      console.error('Failed to unlock card:', err);
      alert('解锁失败，请检查余额');
    }
  };

  const handlePrivateChat = () => {
    if (!card || isChatting) return;
    setIsChatting(true);

    setTimeout(() => {
      setActiveChatUser(card.author);
      setInitialChatMessage(`你好，我对你发布的「${card.title}」很感兴趣，想进一步了解。`);
      setIsChatOpen(true);
      setIsChatting(false);
      handleClose();
    }, 800);
  };

  const handleJoinGuild = async () => {
    if (isMember) {
      setIsChatOpen(true);
      handleClose();
      return;
    }

    setIsJoining(true);

    if (userId) {
      try {
        await api.post('/api/guilds/join', { userId, universeId: currentUniverse });
      } catch {
        // fallback to local join
      }
    }

    setTimeout(() => {
      joinGuild(currentUniverse);
      setIsJoining(false);
    }, 1000);
  };

  const handleClose = () => {
    setIsUnlocked(false);
    setCheckingUnlock(true);
    onClose();
  };

  return (
    <AnimatePresence>
      {card && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={card.title}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className={cn(
              "relative w-full max-w-lg lg:max-w-3xl max-h-[85vh] overflow-hidden flex flex-col",
              theme.id === 'hacker' ? 'bg-[#0d0d12]/96' : theme.id === 'art' ? 'bg-[#fbf9f5]/98' : 'bg-[#fff7fa]/98',
              theme.colors.foreground,
              theme.id === 'acg' ? "rounded-t-[3rem] sm:rounded-[3rem]" : "rounded-3xl",
              theme.styles.borderWidth,
              theme.colors.primary,
              "shadow-2xl transition-all duration-700",
              "lg:grid lg:grid-cols-[1fr_1.1fr] lg:gap-0"
            )}
          >
            <button
              type="button"
              aria-label="关闭卡片详情"
              onClick={handleClose}
              className={cn(
                "absolute top-4 right-4 lg:top-6 lg:right-6 z-[110] p-2 rounded-full backdrop-blur-md border transition-all hover:scale-110 active:scale-95 cursor-pointer",
                theme.id === 'hacker'
                  ? 'bg-white/10 border-white/15 text-white/80 hover:text-white'
                  : 'bg-black/8 border-black/15 text-current hover:bg-black/15',
              )}
            >
              <X className="w-5 h-5 lg:w-6 lg:h-6" />
            </button>

            <DetailVisual card={card} isUnlocked={isUnlocked} />

            <div className="flex flex-col h-full overflow-hidden p-6 lg:p-10 lg:pt-12">
              <div className="space-y-6 overflow-y-auto pr-2 custom-scrollbar flex-1 pb-8">
                <div className="flex items-center gap-3 pr-10">
                  <span className={cn(
                    "px-3 py-1 text-xs font-black uppercase tracking-widest",
                    theme.colors.accent,
                    theme.id === 'hacker' ? 'text-black' : 'text-white',
                    theme.styles.buttonShape
                  )}>
                    {card.type}
                  </span>
                  <div className="flex items-center gap-1.5 ml-auto text-[10px] font-bold opacity-65 uppercase tracking-[0.18em]">
                    <ShieldCheck className="w-3.5 h-3.5" /> 加密协议
                  </div>
                </div>

                <h2 className="text-3xl lg:text-5xl font-black leading-[0.9] tracking-tighter italic">
                  {card.title}
                </h2>

                <div className="space-y-6">
                  <p className="text-lg lg:text-xl opacity-90 leading-relaxed font-medium">
                    {card.preview}
                  </p>

                  <AnimatePresence mode="wait">
                    {!isUnlocked && !checkingUnlock ? (
                      <LockedContent card={card} onUnlock={handleUnlock} />
                    ) : isUnlocked ? (
                      <UnlockedContent
                        card={card}
                        isMember={isMember}
                        isJoining={isJoining}
                        onJoinGuild={handleJoinGuild}
                      />
                    ) : null}
                  </AnimatePresence>
                </div>
              </div>

              {isUnlocked && (
                <div className="pt-8 border-t border-current/10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex -space-x-3">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-black bg-zinc-800 flex items-center justify-center text-[10px] font-bold">
                          {i}
                        </div>
                      ))}
                      <div className="w-8 h-8 rounded-full border-2 border-black bg-zinc-900 flex items-center justify-center text-[8px] font-bold opacity-50">
                        +12
                      </div>
                    </div>
                    <span className="text-[10px] font-bold opacity-40 uppercase tracking-widest">
                      {currentUniverse === 'hacker' ? '16 个节点已同步' :
                        currentUniverse === 'art' ? '16 位藏家已入场' :
                          '16 名契约者已结绊'}
                    </span>
                  </div>
                  <button
                    onClick={handlePrivateChat}
                    disabled={isChatting}
                    className={cn(
                      "w-full py-5 flex items-center justify-center gap-3 font-black uppercase tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-[0.98]",
                      theme.colors.accent,
                      theme.id === 'hacker' ? 'text-black' : 'text-white',
                      theme.styles.buttonShape,
                      theme.styles.shadow,
                      isChatting && "opacity-50 cursor-not-allowed"
                    )}>
                    <span className="font-black uppercase tracking-widest flex items-center gap-3 pointer-events-none">
                      {isChatting ? '建立神经链接中...' : (
                        <>发起私聊 <span className="opacity-50 font-normal">| 1对1 沟通</span></>
                      )}
                    </span>
                    {!isChatting && <ArrowRight className="w-5 h-5 lg:w-6 lg:h-6 pointer-events-none" />}
                  </button>
                </div>
              )}

              {!isUnlocked && !checkingUnlock && (
                <div className="mt-auto pt-8 border-t border-current/10 flex items-center justify-between">
                  <div className="hidden lg:flex items-center gap-2 opacity-30 text-[10px] uppercase font-black tracking-[0.3em]">
                    Outbounds Protocol v1.0 // Access Denied
                  </div>
                  {card.type !== 'knowledge' && (
                    <button className={cn(
                      "w-full lg:w-auto px-8 py-4 flex items-center justify-center gap-3 font-black uppercase tracking-widest transition-all hover:scale-105 active:scale-95",
                      theme.colors.accent,
                      theme.id === 'hacker' ? 'text-black' : 'text-white',
                      theme.styles.buttonShape,
                      theme.styles.shadow
                    )}>
                      立即联系 <ArrowRight className="w-5 h-5 lg:w-6 lg:h-6" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
