'use client';

import { motion } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { Lock, Palette, Heart, Zap, Sparkles } from 'lucide-react';
import { Card } from '@/types';

interface LockedContentProps {
  card: Card;
  onUnlock: () => void;
  onWarpToEarn?: () => void;
}

const UNLOCK_COST = 20;

export function LockedContent({ card: _card, onUnlock, onWarpToEarn }: LockedContentProps) {
  const { theme, currentUniverse } = useUniverse();
  const { warpEnergy } = useApp();
  const canAfford = warpEnergy >= UNLOCK_COST;

  return (
    <motion.div
      key="locked-content"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={cn(
        'p-6 sm:p-7 border-2 border-dashed flex flex-col items-center text-center gap-5',
        theme.colors.border,
        theme.styles.borderRadius,
        'bg-current/[0.03]',
      )}
    >
      <div className="relative flex items-center justify-center">
        {currentUniverse === 'hacker' ? (
          <Lock className="w-11 h-11 opacity-55" />
        ) : currentUniverse === 'art' ? (
          <Palette className="w-11 h-11 opacity-55" />
        ) : (
          <Heart className="w-11 h-11 opacity-55" />
        )}
        <div className={cn('absolute inset-0 animate-pulse blur-xl opacity-25', theme.colors.accent)} />
      </div>

      <div className="space-y-2">
        <h4 className="font-black text-lg sm:text-xl tracking-tight">
          {currentUniverse === 'hacker'
            ? '深度架构档案已封装'
            : currentUniverse === 'art'
              ? '完整策展手记已封存'
              : '隐藏设定集未解锁'}
        </h4>
        <p className="text-xs sm:text-sm opacity-75 leading-relaxed max-w-sm">
          无需付费——用你在异界探索、破茧或 AI 跨界翻译赚取的
          <strong className="mx-1 font-mono">⚡ {UNLOCK_COST} 破茧能量</strong>
          即可免费解锁完整图文与作者直连权限。
        </p>
        <p className="text-[11px] font-mono opacity-65">
          当前拥有能量：⚡ {warpEnergy} {canAfford ? '（足够解锁）' : `（还差 ${UNLOCK_COST - warpEnergy}）`}
        </p>
      </div>

      {canAfford ? (
        <button
          type="button"
          onClick={onUnlock}
          className={cn(
            'w-full py-4 px-5 flex items-center justify-center gap-2 font-bold tracking-wider text-xs sm:text-sm transition-all hover:brightness-110 active:scale-[0.98] shadow-xl cursor-pointer',
            theme.colors.accent,
            theme.id === 'hacker' ? 'text-black' : 'text-white',
            theme.styles.buttonShape,
          )}
        >
          <Zap className="w-4 h-4 fill-current" />
          <span>消耗 ⚡ {UNLOCK_COST} 破茧能量免费解锁</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={onWarpToEarn}
          className={cn(
            'w-full py-4 px-5 flex items-center justify-center gap-2 font-bold tracking-wider text-xs sm:text-sm transition-all hover:brightness-110 active:scale-[0.98] shadow-xl cursor-pointer',
            theme.colors.accent,
            theme.id === 'hacker' ? 'text-black' : 'text-white',
            theme.styles.buttonShape,
          )}
        >
          <Sparkles className="w-4 h-4" />
          <span>去异界破茧赚 +15⚡ 能量</span>
        </button>
      )}
    </motion.div>
  );
}
