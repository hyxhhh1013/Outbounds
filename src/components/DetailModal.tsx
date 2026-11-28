'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { useUI } from '@/context/UIContext';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { X, ShieldCheck, ArrowRight, Languages, MessageCircleHeart } from 'lucide-react';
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
  const { theme, currentUniverse, warp } = useUniverse();
  const { setIsChatOpen } = useUI();
  const {
    setActiveChatUser,
    setInitialChatMessage,
    joinedGuilds,
    joinGuild,
    unlockedCardIds,
    unlockCardWithEnergy,
    triggerNeural,
    homeUniverse,
  } = useApp();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const [isChatting, setIsChatting] = useState(false);
  const [checkingUnlock, setCheckingUnlock] = useState(true);

  const isMember = joinedGuilds.includes(currentUniverse);
  const userId = getAuthUserId();

  useEffect(() => {
    if (!card) {
      setCheckingUnlock(false);
      return;
    }

    if (unlockedCardIds.includes(card.id)) {
      setIsUnlocked(true);
      setCheckingUnlock(false);
      return;
    }

    if (!userId) {
      setIsUnlocked(false);
      setCheckingUnlock(false);
      return;
    }

    const checkUnlock = async () => {
      try {
        const res = await api.get<string[]>(`/api/cards/unlocked?userId=${userId}`);
        if (res.success && res.data) {
          setIsUnlocked(res.data.includes(card.id));
        }
      } catch {
        setIsUnlocked(false);
      } finally {
        setCheckingUnlock(false);
      }
    };

    checkUnlock();
  }, [card, userId, unlockedCardIds]);

  const handleUnlock = async () => {
    if (!card) return;
    const ok = unlockCardWithEnergy(card.id, 20);
    if (ok) {
      setIsUnlocked(true);
      if (userId) {
        api.post('/api/cards/unlock', { userId, cardId: card.id }).catch(() => {});
      }
    }
  };

  const handleWarpToEarn = () => {
    handleClose();
    warp();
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

                  {/* AI 跨圈转译 / 破冰快捷入口 */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        triggerNeural('translate', card);
                        handleClose();
                      }}
                      className={cn(
                        'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer active:scale-95',
                        theme.id === 'hacker'
                          ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300 hover:bg-emerald-400/20'
                          : theme.id === 'art'
                            ? 'border-black/15 bg-black/[0.04] text-[#1a1a1a] hover:bg-black/[0.08]'
                            : 'border-[#ff7ea8]/40 bg-[#ff7ea8]/12 text-[#831843] hover:bg-[#ff7ea8]/20',
                      )}
                    >
                      <Languages className="w-3.5 h-3.5" />
                      <span>
                        用{homeUniverse === 'hacker' ? '极客' : homeUniverse === 'art' ? '艺术' : '二次元'}视角 AI 翻译
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        triggerNeural('icebreaker', card);
                        handleClose();
                      }}
                      className={cn(
                        'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer active:scale-95',
                        theme.id === 'hacker'
                          ? 'border-white/15 bg-white/[0.04] text-white/80 hover:bg-white/10'
                          : theme.id === 'art'
                            ? 'border-black/12 bg-white/80 text-[#1a1a1a]/80 hover:bg-white'
                            : 'border-[#ff94b4]/35 bg-white/85 text-[#831843] hover:bg-white',
                      )}
                    >
                      <MessageCircleHeart className="w-3.5 h-3.5" />
                      <span>生成破冰开场白</span>
                    </button>
                  </div>

                  <AnimatePresence mode="wait">
                    {!isUnlocked && !checkingUnlock ? (
                      <LockedContent
                        card={card}
                        onUnlock={handleUnlock}
                        onWarpToEarn={handleWarpToEarn}
                      />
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
                <div className="mt-auto pt-6 border-t border-current/10 flex items-center justify-between gap-4">
                  <div className="hidden lg:flex items-center gap-2 opacity-40 text-[10px] uppercase font-mono font-bold tracking-[0.22em]">
                    Outbounds Protocol v2.0 // Signal Locked
                  </div>
                  {card.type !== 'knowledge' && (
                    <button
                      type="button"
                      onClick={handlePrivateChat}
                      disabled={isChatting}
                      className={cn(
                        "w-full lg:w-auto px-8 py-3.5 flex items-center justify-center gap-3 font-black uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-95 cursor-pointer",
                        theme.colors.accent,
                        theme.id === 'hacker' ? 'text-black' : 'text-white',
                        theme.styles.buttonShape,
                        theme.styles.shadow,
                        isChatting && 'opacity-50 cursor-not-allowed',
                      )}
                    >
                      {isChatting ? '建立链接中...' : '立即联系'} <ArrowRight className="w-5 h-5" />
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
