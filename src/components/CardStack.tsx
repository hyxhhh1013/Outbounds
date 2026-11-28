'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { useApp } from '@/context/AppContext';
import { useUI } from '@/context/UIContext';
import { useCards } from '@/hooks';
import { Card } from '@/types';
import { cn } from '@/lib/utils';
import {
  Eye,
  X,
  Heart,
  Zap,
  Languages,
  Terminal,
  Sparkles,
  Frame,
  MessageSquareQuote,
} from 'lucide-react';
import { DetailModal } from './DetailModal';

const ACG_DANMAKU: Record<string, [string, string]> = {
  knowledge: ['作画教程干货拉满！', '已收藏准备临摹'],
  trade: ['成色绝佳求契约！', '同好珍藏接力'],
  social: ['这个圣地我去过！', '周末拼团一起冲'],
};

const TYPE_LABEL_ZH: Record<string, string> = {
  knowledge: '深度情报',
  trade: '器物结缘',
  social: '同频邀约',
};

export function CardStack() {
  const { currentUniverse, theme, warp } = useUniverse();
  const {
    cardsVersion,
    setActiveCard,
    recordCardSwipe,
    triggerNeural,
    unlockedCardIds,
  } = useApp();
  const { isChatOpen, isPostOpen, isProfileOpen, isNotifOpen, isPassportOpen } = useUI();
  const { cards, loading, error, refetch } = useCards(currentUniverse);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [showHint, setShowHint] = useState(true);

  const hasOverlayOpen =
    Boolean(selectedCard) ||
    isChatOpen ||
    isPostOpen ||
    isProfileOpen ||
    isNotifOpen ||
    isPassportOpen;

  useEffect(() => {
    refetch();
    setCurrentIndex(0);
    setShowHint(true);
  }, [currentUniverse, cardsVersion, refetch]);

  const currentCard = cards[currentIndex] ?? null;

  useEffect(() => {
    setActiveCard(currentCard);
  }, [currentCard, setActiveCard]);

  const handleSwipe = useCallback(
    (direction: 'left' | 'right') => {
      if (!cards[currentIndex]) return;
      recordCardSwipe(currentUniverse, direction === 'right');
      setCurrentIndex((prev) => prev + 1);
      setShowHint(false);
    },
    [cards, currentIndex, currentUniverse, recordCardSwipe],
  );

  // 键盘快捷导航（←/j 跳过，→/k 喜欢，Enter 打开详情）
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (hasOverlayOpen || !currentCard) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowLeft' || e.key === 'j') {
        e.preventDefault();
        handleSwipe('left');
      } else if (e.key === 'ArrowRight' || e.key === 'k') {
        e.preventDefault();
        handleSwipe('right');
      } else if (e.key === 'Enter') {
        e.preventDefault();
        setSelectedCard(currentCard);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasOverlayOpen, currentCard, handleSwipe]);

  if (loading && cards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center h-[520px] lg:h-[580px]">
        <div
          className={cn(
            'w-full max-w-[420px] h-[460px] p-8 border flex flex-col justify-between animate-pulse',
            theme.colors.card,
            theme.colors.primary,
            theme.styles.borderRadius,
          )}
        >
          <div className="flex items-center justify-between">
            <div className="h-5 w-24 rounded-full bg-current/10" />
            <div className="h-5 w-14 rounded-full bg-current/10" />
          </div>
          <div className="space-y-3 my-auto">
            <div className="h-7 w-3/4 rounded-lg bg-current/12" />
            <div className="h-4 w-full rounded bg-current/8" />
            <div className="h-4 w-5/6 rounded bg-current/8" />
          </div>
          <div className="flex items-center justify-between pt-4 border-t border-current/10">
            <div className="h-4 w-28 rounded bg-current/10" />
            <div className="h-4 w-16 rounded bg-current/10" />
          </div>
        </div>
      </div>
    );
  }

  if (error && cards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center h-[500px]">
        <p className="mb-2 font-bold tracking-widest opacity-80">宇宙信号连接中断</p>
        <p className="text-xs opacity-55 max-w-xs mb-5">{error}</p>
        <button
          type="button"
          onClick={() => refetch()}
          className={cn(
            'px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest border border-current/25 hover:bg-current/10 transition-colors cursor-pointer',
            theme.colors.foreground,
          )}
        >
          重新连接
        </button>
      </div>
    );
  }

  if (currentIndex >= cards.length) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center h-[500px]">
        <div className="w-16 h-16 mb-6 opacity-25 border-4 border-current rounded-full animate-ping" />
        <p className="mb-2 font-bold tracking-widest opacity-85">当前宇宙信号已探索完毕</p>
        <p className="text-xs opacity-55 mb-6 max-w-xs leading-relaxed">
          你可以破茧跃迁至下一个异界继续赚取破茧能量，或重置当前卡组再次查阅。
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setCurrentIndex(0)}
            className={cn(
              'px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest border border-current/25 hover:bg-current/10 transition-colors cursor-pointer',
              theme.colors.foreground,
            )}
          >
            重看本宇宙
          </button>
          <button
            type="button"
            onClick={warp}
            className={cn(
              'px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all hover:brightness-110 cursor-pointer flex items-center gap-1.5',
              theme.colors.accent,
              theme.id === 'hacker' ? 'text-black' : 'text-white',
            )}
          >
            <Sparkles className="w-3.5 h-3.5" />
            破茧跃迁 +15⚡
          </button>
        </div>
      </div>
    );
  }

  const secondaryBtnClass =
    currentUniverse === 'hacker'
      ? 'border-white/15 bg-white/[0.06] text-white/80 hover:text-white hover:bg-white/15'
      : currentUniverse === 'art'
        ? 'border-black/15 bg-white/90 text-[#1a1a1a]/80 hover:text-[#1a1a1a] hover:bg-white'
        : 'border-[#ff94b4]/40 bg-white/90 text-[#831843] hover:bg-white';

  return (
    <>
      <div className="relative w-full h-[475px] lg:h-[535px] flex items-center justify-center perspective-1000 group/stack">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2 pointer-events-none opacity-0 group-hover/stack:opacity-100 transition-opacity duration-500">
          <div className="flex flex-col items-center gap-1.5 opacity-30">
            <div className="w-9 h-9 rounded-full border border-current flex items-center justify-center font-mono text-xs">
              ←
            </div>
            <span className="text-[9px] uppercase tracking-wider">Pass</span>
          </div>
          <div className="flex flex-col items-center gap-1.5 opacity-30">
            <div className="w-9 h-9 rounded-full border border-current flex items-center justify-center font-mono text-xs">
              →
            </div>
            <span className="text-[9px] uppercase tracking-wider">Like</span>
          </div>
        </div>

        <div className="relative w-full h-full flex items-center justify-center">
          <AnimatePresence>
            {cards
              .slice(currentIndex, currentIndex + 3)
              .reverse()
              .map((card, index) => {
                const visibleCount = Math.min(3, cards.length - currentIndex);
                const isTop = index === visibleCount - 1;
                const displayNumber = currentIndex + (visibleCount - index);
                return (
                  <SwipeCard
                    key={card.id}
                    card={card}
                    isTop={isTop}
                    index={index}
                    displayNumber={displayNumber}
                    totalInStack={visibleCount}
                    isUnlockedLocal={unlockedCardIds.includes(card.id)}
                    onSwipe={handleSwipe}
                    onClick={() => setSelectedCard(card)}
                    shouldWiggle={isTop && showHint && currentIndex === 0}
                  />
                );
              })}
          </AnimatePresence>
        </div>
      </div>

      {/* 常驻主题自适应手势与 AI 翻译操作栏 */}
      <div className="mt-4 flex items-center justify-center gap-2.5 sm:gap-3.5">
        <button
          type="button"
          onClick={() => handleSwipe('left')}
          aria-label="跳过当前卡片"
          title="跳过 (← / J)"
          className={cn(
            'w-11 h-11 rounded-full border backdrop-blur-md flex items-center justify-center transition-all active:scale-90 shadow-md cursor-pointer',
            secondaryBtnClass,
          )}
        >
          <X className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => currentCard && setSelectedCard(currentCard)}
          aria-label="查看卡片详情"
          title="查看详情 (Enter)"
          className={cn(
            'h-11 px-4 rounded-full border backdrop-blur-md flex items-center gap-2 text-xs font-semibold transition-all active:scale-95 shadow-md cursor-pointer',
            secondaryBtnClass,
          )}
        >
          <Eye className="w-4 h-4" />
          <span>详情</span>
          <span className="font-mono text-[10px] opacity-65">
            {currentIndex + 1}/{cards.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => currentCard && triggerNeural('translate', currentCard)}
          aria-label="AI 跨界翻译当前卡片"
          title="用 AI 跨界翻译官转译当前卡片"
          className={cn(
            'h-11 px-3.5 rounded-full border backdrop-blur-md flex items-center gap-1.5 text-xs font-semibold transition-all active:scale-95 shadow-md cursor-pointer',
            currentUniverse === 'hacker'
              ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300 hover:bg-emerald-400/20'
              : currentUniverse === 'art'
                ? 'border-black/15 bg-black/[0.05] text-[#1a1a1a] hover:bg-black/10'
                : 'border-[#ff7ea8]/45 bg-[#ff7ea8]/12 text-[#831843] hover:bg-[#ff7ea8]/20',
          )}
        >
          <Languages className="w-4 h-4" />
          <span>AI 翻译</span>
        </button>

        <button
          type="button"
          onClick={() => handleSwipe('right')}
          aria-label="喜欢当前卡片"
          title="喜欢 (→ / K)"
          className={cn(
            'w-12 h-12 rounded-full border border-white/15 flex items-center justify-center transition-all active:scale-90 hover:scale-105 shadow-lg cursor-pointer',
            theme.colors.accent,
            theme.id === 'hacker' ? 'text-black' : 'text-white',
          )}
        >
          <Heart className="w-5 h-5 fill-current" />
        </button>
      </div>

      <DetailModal card={selectedCard} onClose={() => setSelectedCard(null)} />
    </>
  );
}

function SwipeCard({
  card,
  isTop,
  index,
  displayNumber,
  totalInStack,
  isUnlockedLocal,
  onSwipe,
  onClick,
  shouldWiggle,
}: {
  card: Card;
  isTop: boolean;
  index: number;
  displayNumber: number;
  totalInStack: number;
  isUnlockedLocal: boolean;
  onSwipe: (dir: 'left' | 'right') => void;
  onClick: () => void;
  shouldWiggle?: boolean;
}) {
  const { theme } = useUniverse();
  const [imgError, setImgError] = useState(false);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-22, 22]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);
  const passOpacity = useTransform(x, [-100, -45], [1, 0]);
  const likeOpacity = useTransform(x, [45, 100], [0, 1]);

  const handleDragEnd = (_: unknown, info: { offset: { x: number } }) => {
    if (info.offset.x > 140) {
      onSwipe('right');
    } else if (info.offset.x < -140) {
      onSwipe('left');
    }
  };

  const stackIndex = totalInStack - 1 - index;
  const yOffset = stackIndex * 11;
  const scaleOffset = 1 - stackIndex * 0.045;
  const isLockedKnowledge = card.type === 'knowledge' && !isUnlockedLocal;

  // 三大宇宙独立卡片结构壳体样式
  const cardShellClass =
    theme.id === 'hacker'
      ? 'rounded-2xl border border-emerald-400/25 bg-[#0b0e12]/95 text-[#e8f5ee] shadow-[0_24px_60px_-20px_rgba(45,227,142,0.22)]'
      : theme.id === 'art'
        ? 'rounded-xl border border-[#1a1a1a]/15 bg-[#fdfbf7]/96 text-[#1a1a1a] shadow-[0_24px_60px_-24px_rgba(26,26,26,0.22)]'
        : 'rounded-[2.25rem] border-2 border-[#ff94b4]/45 bg-[#fff8fb]/96 text-[#831843] shadow-[0_24px_56px_-22px_rgba(232,62,140,0.28)]';

  const danmaku = ACG_DANMAKU[card.type] ?? ACG_DANMAKU.social;

  return (
    <motion.div
      style={{ x, rotate, opacity, zIndex: isTop ? 10 : -index }}
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      initial={{ scale: scaleOffset - 0.08, opacity: 0, y: yOffset + 18 }}
      animate={
        shouldWiggle
          ? {
              x: [0, -16, 16, -8, 8, 0],
              rotate: [0, -4, 4, -2, 2, 0],
              scale: scaleOffset,
              opacity: 1 - stackIndex * 0.28,
              y: yOffset,
              transition: {
                x: { duration: 1.35, times: [0, 0.2, 0.4, 0.6, 0.8, 1], ease: 'easeInOut', delay: 0.45 },
                rotate: { duration: 1.35, times: [0, 0.2, 0.4, 0.6, 0.8, 1], ease: 'easeInOut', delay: 0.45 },
                default: { type: 'spring', stiffness: 300, damping: 30 },
              },
            }
          : {
              scale: scaleOffset,
              opacity: 1 - stackIndex * 0.28,
              y: yOffset,
              transition: { type: 'spring', stiffness: 300, damping: 30 },
            }
      }
      exit={{ x: x.get() < 0 ? -500 : 500, opacity: 0, rotate: x.get() < 0 ? -40 : 40 }}
      onClick={isTop ? onClick : undefined}
      className={cn(
        'absolute w-full max-w-[345px] lg:max-w-[400px] h-[465px] lg:h-[520px] flex flex-col justify-between cursor-grab active:cursor-grabbing',
        'transition-colors duration-500 group/card overflow-hidden backdrop-blur-xl',
        cardShellClass,
        !isTop && 'shadow-none',
      )}
    >
      {/* PASS / LIKE 拖拽印章 */}
      <motion.div
        style={{ opacity: passOpacity }}
        className="absolute inset-0 bg-red-500/12 backdrop-blur-[2px] flex items-center justify-center pointer-events-none z-30"
      >
        <div className="px-6 py-2.5 border-2 border-red-500/70 rounded-xl rotate-[-12deg] text-red-500 font-black text-3xl uppercase tracking-tighter bg-black/20">
          PASS
        </div>
      </motion.div>

      <motion.div
        style={{ opacity: likeOpacity }}
        className="absolute inset-0 bg-[#2de38e]/12 backdrop-blur-[2px] flex items-center justify-center pointer-events-none z-30"
      >
        <div className="px-6 py-2.5 border-2 border-[#2de38e]/80 rounded-xl rotate-[12deg] text-[#2de38e] font-black text-3xl uppercase tracking-tighter bg-black/20">
          RESONATE
        </div>
      </motion.div>

      {/* ==================== 1. HACKER: 极客终端卡片 ==================== */}
      {theme.id === 'hacker' && (
        <>
          {/* 终端窗口顶栏 */}
          <div className="px-5 py-3 border-b border-emerald-400/15 bg-white/[0.03] flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/75" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/75" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
              <span className="ml-2 font-mono text-[10px] text-emerald-300/75 truncate max-w-[140px]">
                node://{String(card.id).slice(-8)}.md
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-emerald-400/15 border border-emerald-400/30 font-mono text-[10px] font-bold uppercase text-emerald-300">
              {card.type}
            </span>
          </div>

          <div className="flex-1 px-6 py-5 flex flex-col gap-4 overflow-hidden">
            <div className="flex items-center justify-between text-[11px] font-mono text-white/45">
              <span className="inline-flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                <span>@{card.author}</span>
              </span>
              <span>#{String(displayNumber).padStart(2, '0')}</span>
            </div>

            <h3 className="text-2xl lg:text-[26px] font-bold text-white leading-snug tracking-tight">
              {card.title}
            </h3>

            {/* 代码视窗风格摘要区 */}
            <div className="rounded-xl border border-emerald-400/18 bg-black/50 p-4 font-mono text-xs lg:text-[13px] leading-relaxed text-emerald-100/80 flex-1 overflow-hidden relative">
              <div className="text-[10px] uppercase tracking-widest text-emerald-400/60 mb-2">
                $ cat signal_preview.txt
              </div>
              <p className="line-clamp-5">{card.preview}</p>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/45">
              <span>← PASS · ↵ INSPECT · → STAR</span>
              {isLockedKnowledge ? (
                <span className="inline-flex items-center gap-1 text-emerald-300 font-bold">
                  <Zap className="w-3 h-3 fill-current" /> 20 能量解锁
                </span>
              ) : (
                <span className="text-emerald-300/80">OPEN SIGNAL</span>
              )}
            </div>
          </div>

          <div className="px-6 py-3.5 border-t border-white/8 bg-white/[0.02] flex items-center justify-between">
            <span className="text-[11px] font-mono text-emerald-300/70">
              {TYPE_LABEL_ZH[card.type] || card.type}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-lg border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
              <Eye className="w-3.5 h-3.5" />
              inspect()
            </span>
          </div>
        </>
      )}

      {/* ==================== 2. ART: 艺术展签卡片 ==================== */}
      {theme.id === 'art' && (
        <>
          <div className="px-6 pt-5 pb-3 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-[#1a1a1a]/50">
            <span className="inline-flex items-center gap-1.5">
              <Frame className="w-3.5 h-3.5" />
              EXHIBITION · NO.{String(displayNumber).padStart(2, '0')}
            </span>
            <span>{TYPE_LABEL_ZH[card.type] || card.type}</span>
          </div>

          {/* 作品展板画幅 */}
          <div className="px-6">
            <div className="relative h-36 lg:h-40 w-full rounded-lg overflow-hidden border border-black/10 bg-gradient-to-br from-[#e9e2d6] via-[#d8cfc0] to-[#c4b7a3]">
              {card.image && !imgError ? (
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs font-serif italic text-[#1a1a1a]/45">
                  Gallery Plate #{displayNumber}
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
              {isLockedKnowledge && (
                <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#1a1a1a]/85 text-[#faf8f4] text-[10px] font-semibold inline-flex items-center gap-1 backdrop-blur-sm">
                  <Zap className="w-3 h-3 fill-current" /> 20 能量展卷
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 px-6 pt-4 pb-3 flex flex-col">
            <h3 className="font-serif text-[22px] lg:text-[25px] font-semibold text-[#1a1a1a] leading-snug tracking-tight">
              {card.title}
            </h3>
            <div className="w-10 h-px bg-[#1a1a1a]/25 my-3" />
            <p className="text-sm text-[#1a1a1a]/68 leading-relaxed line-clamp-4">
              {card.preview}
            </p>
          </div>

          <div className="px-6 py-4 border-t border-black/10 flex items-center justify-between">
            <div className="text-xs text-[#1a1a1a]/60">
              <span className="italic font-serif">Curated by</span>{' '}
              <span className="font-semibold text-[#1a1a1a]">@{card.author}</span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider px-3.5 py-1.5 rounded-full border border-black/15 text-[#1a1a1a]">
              <Eye className="w-3.5 h-3.5" />
              步入展厅
            </span>
          </div>
        </>
      )}

      {/* ==================== 3. ACG: 二次元手账/弹幕卡片 ==================== */}
      {theme.id === 'acg' && (
        <>
          {/* 视觉封绘 Banner */}
          <div className="relative h-36 lg:h-40 w-full overflow-hidden bg-gradient-to-br from-[#ffd6e7] via-[#ffe6f0] to-[#f9c5d5]">
            {card.image && !imgError ? (
              <img
                src={card.image}
                alt={card.title}
                loading="lazy"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-sm font-bold text-[#831843]/45">
                ★ DREAM CANVAS #{displayNumber}
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#fff8fb] via-transparent to-black/10" />

            <div className="absolute top-3.5 left-4 px-3 py-1 rounded-full bg-[#e83e8c] text-white text-[10px] font-bold tracking-wider shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{TYPE_LABEL_ZH[card.type] || card.type}</span>
            </div>

            <div className="absolute top-3.5 right-4 px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-md text-[#831843] text-[10px] font-mono font-bold">
              NO.{String(displayNumber).padStart(2, '0')}
            </div>
          </div>

          <div className="flex-1 px-6 pt-2 pb-3 flex flex-col gap-3">
            <h3 className="text-[22px] lg:text-[24px] font-extrabold text-[#831843] leading-snug tracking-tight">
              {card.title}
            </h3>

            <p className="text-sm text-[#831843]/75 leading-relaxed line-clamp-3 font-medium">
              {card.preview}
            </p>

            {/* 弹幕式共鸣条 */}
            <div className="mt-auto flex flex-wrap gap-1.5">
              {danmaku.map((line) => (
                <span
                  key={line}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#ff7ea8]/12 border border-[#ff7ea8]/30 text-[11px] font-semibold text-[#831843]"
                >
                  <MessageSquareQuote className="w-3 h-3 text-[#e83e8c]" />
                  {line}
                </span>
              ))}
              {isLockedKnowledge && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#e83e8c]/12 text-[11px] font-bold text-[#e83e8c]">
                  <Zap className="w-3 h-3 fill-current" /> 20 能量解锁
                </span>
              )}
            </div>
          </div>

          <div className="px-6 py-3.5 border-t border-[#ff94b4]/25 bg-[#fff2f7]/60 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#e83e8c]/15 border border-[#e83e8c]/35 flex items-center justify-center text-[11px] font-bold text-[#831843]">
                {card.author[0]}
              </div>
              <span className="text-xs font-bold text-[#831843]/80">@{card.author}</span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-3.5 py-1.5 rounded-full bg-[#e83e8c] text-white shadow-sm">
              <Eye className="w-3.5 h-3.5" />
              展开企划
            </span>
          </div>
        </>
      )}
    </motion.div>
  );
}
