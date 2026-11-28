'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { useApp } from '@/context/AppContext';
import { useCards } from '@/hooks';
import { Card } from '@/types';
import { cn } from '@/lib/utils';
import { Coffee, ShoppingBag, Users, ChevronRight, Eye, X, Heart, MoveHorizontal } from 'lucide-react';
import { DetailModal } from './DetailModal';

export function CardStack() {
  const { currentUniverse, theme } = useUniverse();
  const { cardsVersion } = useApp();
  const { cards, loading, error, refetch } = useCards(currentUniverse);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    refetch();
    setCurrentIndex(0);
    setShowHint(true);
  }, [currentUniverse, cardsVersion, refetch]);

  const handleSwipe = (_direction: 'left' | 'right') => {
    setCurrentIndex(prev => prev + 1);
    setShowHint(false);
  };

  if (loading && cards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center h-[520px] lg:h-[600px]">
        <div
          className={cn(
            'w-full max-w-[440px] h-[440px] p-8 border flex flex-col justify-between animate-pulse',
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
        <p className="mb-2 font-bold tracking-widest opacity-85">探索已达边界</p>
        <p className="text-xs opacity-55 mb-5">当前维度的信号卡片已浏览完毕，可重置或跃迁至下一宇宙</p>
        <button
          type="button"
          onClick={() => setCurrentIndex(0)}
          className={cn(
            'px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest border border-current/25 hover:bg-current/10 transition-colors cursor-pointer',
            theme.colors.foreground,
          )}
        >
          重置探索
        </button>
      </div>
    );
  }

  const currentCard = cards[currentIndex];
  const secondaryBtnClass =
    currentUniverse === 'hacker'
      ? 'border-white/15 bg-white/[0.06] text-white/75 hover:text-white hover:bg-white/15'
      : currentUniverse === 'art'
        ? 'border-black/15 bg-white/85 text-[#1a1a1a]/75 hover:text-[#1a1a1a] hover:bg-white'
        : 'border-[#ff94b4]/35 bg-white/85 text-[#d83f79] hover:bg-white';

  return (
    <>
      <div className="relative w-full h-[500px] lg:h-[580px] flex items-center justify-center perspective-1000 group/stack">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 pointer-events-none opacity-0 group-hover/stack:opacity-100 transition-opacity duration-500">
          <div className="flex flex-col items-center gap-2 opacity-25">
            <div className="w-10 h-10 rounded-full border border-current flex items-center justify-center italic font-serif">P</div>
            <span className="text-[9px] uppercase tracking-wider">Pass</span>
          </div>
          <div className="flex flex-col items-center gap-2 opacity-25">
            <div className="w-10 h-10 rounded-full border border-current flex items-center justify-center italic font-serif">L</div>
            <span className="text-[9px] uppercase tracking-wider">Like</span>
          </div>
        </div>

        <div className="relative w-full h-full flex items-center justify-center">
          <AnimatePresence>
            {cards.slice(currentIndex, currentIndex + 3).reverse().map((card, index) => {
              const isTop = index === (cards.length - currentIndex >= 3 ? 2 : cards.length - currentIndex - 1);
              return (
                <SwipeCard
                  key={card.id}
                  card={card}
                  isTop={isTop}
                  index={index}
                  totalInStack={Math.min(3, cards.length - currentIndex)}
                  onSwipe={handleSwipe}
                  onClick={() => setSelectedCard(card)}
                  shouldWiggle={isTop && showHint && currentIndex === 0}
                />
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* 常驻主题自适应手势操作栏 */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => handleSwipe('left')}
          aria-label="跳过当前卡片"
          title="跳过 (Pass)"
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
          className={cn(
            'h-11 px-4 rounded-full border backdrop-blur-md flex items-center gap-2 text-xs font-semibold transition-all active:scale-95 shadow-md cursor-pointer',
            secondaryBtnClass,
          )}
        >
          <Eye className="w-4 h-4" />
          <span>查看详情</span>
          <span className="font-mono text-[10px] opacity-65">
            {currentIndex + 1}/{cards.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleSwipe('right')}
          aria-label="喜欢当前卡片"
          title="喜欢 (Like)"
          className={cn(
            'w-12 h-12 rounded-full border border-white/15 flex items-center justify-center transition-all active:scale-90 hover:scale-105 shadow-lg cursor-pointer',
            theme.colors.accent,
            theme.id === 'hacker' ? 'text-black' : 'text-white',
          )}
        >
          <Heart className="w-5 h-5 fill-current" />
        </button>
      </div>

      <DetailModal
        card={selectedCard}
        onClose={() => setSelectedCard(null)}
      />
    </>
  );
}

function SwipeCard({ card, isTop, index, totalInStack, onSwipe, onClick, shouldWiggle }: {
  card: Card,
  isTop: boolean,
  index: number,
  totalInStack: number,
  onSwipe: (dir: 'left' | 'right') => void,
  onClick: () => void,
  shouldWiggle?: boolean
}) {
  const { theme } = useUniverse();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);
  const passOpacity = useTransform(x, [-100, -50], [1, 0]);
  const likeOpacity = useTransform(x, [50, 100], [0, 1]);

  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.x > 150) {
      onSwipe('right');
    } else if (info.offset.x < -150) {
      onSwipe('left');
    }
  };

  const stackIndex = totalInStack - 1 - index;
  const yOffset = stackIndex * 12;
  const scaleOffset = 1 - stackIndex * 0.05;

  return (
    <motion.div
      style={{ x, rotate, opacity, zIndex: isTop ? 10 : -index }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      initial={{ scale: scaleOffset - 0.1, opacity: 0, y: yOffset + 20 }}
      animate={shouldWiggle ? {
        x: [0, -20, 20, -10, 10, 0],
        rotate: [0, -5, 5, -2, 2, 0],
        scale: scaleOffset,
        opacity: 1 - stackIndex * 0.3,
        y: yOffset,
        transition: {
          x: { duration: 1.5, times: [0, 0.2, 0.4, 0.6, 0.8, 1], ease: "easeInOut", delay: 0.5 },
          rotate: { duration: 1.5, times: [0, 0.2, 0.4, 0.6, 0.8, 1], ease: "easeInOut", delay: 0.5 },
          default: { type: "spring", stiffness: 300, damping: 30 }
        }
      } : {
        scale: scaleOffset,
        opacity: 1 - stackIndex * 0.3,
        y: yOffset,
        transition: { type: "spring", stiffness: 300, damping: 30 }
      }}
      exit={{ x: x.get() < 0 ? -500 : 500, opacity: 0, rotate: x.get() < 0 ? -45 : 45 }}
      onClick={isTop ? onClick : undefined}
      className={cn(
        "absolute w-full max-w-[320px] lg:max-w-[380px] h-[460px] lg:h-[540px] p-7 flex flex-col justify-between cursor-grab active:cursor-grabbing",
        "transition-all duration-500 group/card overflow-hidden",
        theme.colors.card,
        "rounded-[2.5rem] border-[1px]",
        theme.colors.border,
        "backdrop-blur-xl",
        isTop ? "shadow-2xl" : "shadow-none"
      )}
    >
      <div className="flex flex-col flex-1 relative z-10">
        <div className="flex justify-between items-center mb-8">
          <div className={cn(
            "px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-full",
            theme.colors.accent,
            theme.id === 'hacker' ? 'text-black' : 'text-white',
          )}>
            {card.type}
          </div>
          <div className="text-[10px] opacity-30 font-bold tracking-widest font-mono">
            ID-{String(card.id).slice(-4)}
          </div>
        </div>

        <h3 className={cn(
          "text-3xl lg:text-4xl font-bold mb-6 leading-tight tracking-tight",
          theme.id === 'hacker' ? "text-white" : "text-black"
        )}>
          {card.title}
        </h3>

        <p className="text-base lg:text-lg opacity-60 line-clamp-6 leading-relaxed mb-6 font-medium">
          {card.preview}
        </p>

        <div className="mt-auto flex items-center gap-3">
          <div className={cn(
            "w-8 h-8 flex items-center justify-center rounded-full border text-[10px] font-bold",
            theme.colors.primary,
            "bg-white/5"
          )}>
            {card.author[0]}
          </div>
          <span className="text-xs font-bold opacity-40">@{card.author}</span>
        </div>

        <motion.div
          style={{ opacity: passOpacity }}
          className="absolute inset-0 bg-red-500/10 backdrop-blur-[2px] flex items-center justify-center pointer-events-none z-20"
        >
          <div className="px-6 py-3 border-2 border-red-500/50 rounded-xl rotate-[-12deg] text-red-500 font-black text-4xl uppercase tracking-tighter">
            PASS
          </div>
        </motion.div>

        <motion.div
          style={{ opacity: likeOpacity }}
          className="absolute inset-0 bg-[#2de38e]/10 backdrop-blur-[2px] flex items-center justify-center pointer-events-none z-20"
        >
          <div className="px-6 py-3 border-2 border-[#2de38e]/50 rounded-xl rotate-[12deg] text-[#2de38e] font-black text-4xl uppercase tracking-tighter">
            LIKE
          </div>
        </motion.div>
      </div>

      <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
          {card.type === 'knowledge' && (
            <div className="flex items-center gap-1.5 opacity-60">
              <Coffee className="w-3.5 h-3.5" />
              <span className="font-bold text-sm">¥{card.price}</span>
            </div>
          )}
        </div>

        <div className={cn(
          "flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full border transition-all duration-300",
          "hover:bg-white/10",
          theme.colors.border
        )}>
          <Eye className="w-4 h-4" />
          了解详情
        </div>
      </div>
    </motion.div>
  );
}
