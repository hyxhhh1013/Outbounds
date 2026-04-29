'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { cn } from '@/lib/utils';
import { Lock, Palette, Heart } from 'lucide-react';
import { Card } from '@/types';

interface LockedContentProps {
  card: Card;
  onUnlock: () => void;
}

export function LockedContent({ card, onUnlock }: LockedContentProps) {
  const { theme, currentUniverse } = useUniverse();

  return (
    <motion.div
      key="locked-content"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={cn(
        "p-8 border-2 border-dashed flex flex-col items-center text-center gap-6",
        theme.colors.border,
        theme.styles.borderRadius,
        "bg-white/5 backdrop-blur-xl"
      )}
    >
      <div className="relative flex items-center justify-center">
        {currentUniverse === 'hacker' ? <Lock className="w-12 h-12 lg:w-16 lg:h-16 opacity-20" /> :
          currentUniverse === 'art' ? <Palette className="w-12 h-12 lg:w-16 lg:h-16 opacity-20" /> :
            <Heart className="w-12 h-12 lg:w-16 lg:h-16 opacity-20" />}
        <div className={cn("absolute inset-0 animate-pulse blur-xl opacity-20", theme.colors.accent)} />
      </div>
      <div>
        <h4 className="font-black text-xl lg:text-2xl mb-2 uppercase tracking-tight">
          {currentUniverse === 'hacker' ? '深度内容已锁定' :
            currentUniverse === 'art' ? '艺术档案已封存' :
              '隐藏剧情未解锁'}
        </h4>
        <p className="text-sm lg:text-base opacity-50 font-medium">
          {currentUniverse === 'hacker' ? `支付 ¥${card.price || '9.9'} 节点贡献费，即可解锁完整图文、高清附件并获得与作者 1对1 沟通的权限。` :
            currentUniverse === 'art' ? `赞助 ¥${card.price || '9.9'} 支持创作者，即可解锁无水印画作、设计草图与策展人独家解析。` :
              `注入 ¥${card.price || '9.9'} 羁绊值，即可解锁专属高光立绘、隐藏剧情与设定集档案。`}
        </p>
      </div>
      <button
        onClick={onUnlock}
        className={cn(
          "w-full py-5 flex items-center justify-center gap-3 font-black uppercase tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-2xl",
          theme.colors.accent,
          theme.id === 'hacker' ? 'text-black' : 'text-white',
          theme.styles.buttonShape
        )}
      >
        ☕ 请喝咖啡解锁
      </button>
    </motion.div>
  );
}
