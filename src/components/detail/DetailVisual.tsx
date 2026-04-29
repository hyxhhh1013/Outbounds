'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { cn } from '@/lib/utils';
import { Lock, CheckCircle2, Share2, Bookmark } from 'lucide-react';
import { Card } from '@/types';

interface DetailVisualProps {
  card: Card;
  isUnlocked: boolean;
}

export function DetailVisual({ card, isUnlocked }: DetailVisualProps) {
  const { theme, currentUniverse } = useUniverse();

  return (
    <div className="hidden lg:block relative h-full overflow-hidden bg-white/[0.02] border-r border-white/5 group">
      <AnimatePresence mode="wait">
        {!isUnlocked ? (
          <motion.div
            key="locked-visual"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center"
          >
            <div className={cn("w-20 h-20 rounded-full mb-6 flex items-center justify-center opacity-20", theme.colors.accent)}>
              <Lock className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-widest opacity-30 italic">内容已锁定</h3>
            <p className="mt-4 text-sm opacity-20 font-bold uppercase tracking-[0.2em]">解锁以查看高级视觉内容</p>
          </motion.div>
        ) : (
          <motion.div
            key="unlocked-visual"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0"
          >
            <img
              src={card.image || "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop"}
              alt={card.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

            <div className="absolute top-8 left-8 flex gap-3">
              <div className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest text-white flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-[#2de38e]" /> 完全访问
              </div>
              <div className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest text-white">
                高清媒体
              </div>
            </div>

            <div className="absolute bottom-8 left-8 right-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#2de38e] text-black flex items-center justify-center font-black text-lg border-2 border-white/20">
                    {card.author[0]}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-black tracking-widest text-[#2de38e]">认证创作者</span>
                    <span className="text-base font-black text-white">@{card.author}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white">
                    <Share2 className="w-5 h-5" />
                  </button>
                  <button className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white">
                    <Bookmark className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
