'use client';

import { useEffect, useRef } from 'react';
import { useUniverse } from '@/context/UniverseContext';
import { useUI } from '@/context/UIContext';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { Sparkles, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CardStack } from '@/components/CardStack';
import { Header } from '@/components/Header';
import { BackgroundEffect } from '@/components/BackgroundEffect';
import { NeuralChat } from '@/components/NeuralChat';
import { UniverseStatus } from '@/components/UniverseStatus';
import { Navigation } from '@/components/Navigation';

export default function Home() {
  const { currentUniverse, theme, switchUniverse, warp, warpEvent } = useUniverse();
  const { isChatOpen, isPostOpen, isProfileOpen, isNotifOpen, isPassportOpen } = useUI();
  const { recordUniverseWarp, energyToast, sameUniverseStreak } = useApp();
  const lastWarpIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (warpEvent && warpEvent.id !== lastWarpIdRef.current) {
      lastWarpIdRef.current = warpEvent.id;
      recordUniverseWarp(warpEvent.to);
    }
  }, [warpEvent, recordUniverseWarp]);

  const hasOverlayOpen = isChatOpen || isPostOpen || isProfileOpen || isNotifOpen || isPassportOpen;
  const isCocoonDeep = sameUniverseStreak >= 3;

  return (
    <main className={cn(
      "flex min-h-screen flex-col items-center pt-12 pb-32 px-4 relative overflow-x-hidden transition-all duration-700",
      theme.fonts.sans,
      theme.colors.background
    )}>
      <BackgroundEffect />

      <Header />

      {/* 破茧能量浮动提示 */}
      <AnimatePresence>
        {energyToast && (
          <motion.div
            key={energyToast.nonce}
            initial={{ opacity: 0, y: -16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.94 }}
            className={cn(
              'fixed top-20 left-1/2 -translate-x-1/2 z-[95] px-4 py-2 rounded-full border shadow-xl backdrop-blur-xl flex items-center gap-2 text-xs font-bold pointer-events-none',
              currentUniverse === 'hacker'
                ? 'bg-[#0b1410]/92 border-emerald-400/45 text-emerald-300'
                : currentUniverse === 'art'
                  ? 'bg-[#1a1a1a]/92 border-white/15 text-[#faf8f4]'
                  : 'bg-[#831843]/95 border-[#ff94b4]/45 text-white',
            )}
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>
              {energyToast.delta > 0 ? `+${energyToast.delta}` : energyToast.delta} ⚡ {energyToast.reason}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="z-30 w-full max-w-4xl mx-auto flex flex-col items-center gap-7 mt-14">
        <motion.div
          key={currentUniverse + '-title'}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-3"
        >
          <div className={cn(
            "inline-flex items-center gap-2 px-4 py-1 rounded-full border text-[10px] font-mono font-bold uppercase tracking-[0.2em]",
            theme.colors.primary,
            currentUniverse === 'hacker' ? 'bg-white/[0.05]' : 'bg-white/60',
            "backdrop-blur-md"
          )}>
            <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", theme.colors.accent)} />
            <span>{theme.id} // {theme.slogan}</span>
          </div>
          <h1 className="text-lg sm:text-xl lg:text-2xl opacity-90 font-semibold max-w-2xl mx-auto leading-relaxed tracking-tight">
            {currentUniverse === 'hacker' && "连接未来终端，构建无限可能"}
            {currentUniverse === 'art' && "在光影交错中，捕捉纯粹的表达"}
            {currentUniverse === 'acg' && "在幻想的疆域，书写我们的史诗"}
          </h1>

          {/* 移动端三宇宙直达切换 */}
          <div className="flex md:hidden items-center justify-center gap-2 pt-1">
            {(['hacker', 'art', 'acg'] as const).map((uid) => (
              <button
                key={uid}
                type="button"
                onClick={() => switchUniverse(uid)}
                className={cn(
                  'px-3.5 py-1 rounded-full text-xs font-semibold border transition-all',
                  currentUniverse === uid
                    ? cn(theme.colors.accent, uid === 'hacker' ? 'text-black border-transparent' : 'text-white border-transparent')
                    : 'border-current/20 opacity-65',
                )}
              >
                {uid === 'hacker' ? '极客' : uid === 'art' ? '艺术' : '二次元'}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="w-full flex flex-col items-center gap-5 pb-8">
          <div className="w-full max-w-[500px]">
            <CardStack />
          </div>

          <div className="flex flex-col items-center gap-2">
            {isCocoonDeep && !hasOverlayOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  'px-3 py-1 rounded-full text-[11px] font-semibold border backdrop-blur-md',
                  currentUniverse === 'hacker'
                    ? 'border-amber-400/35 bg-amber-400/10 text-amber-300'
                    : currentUniverse === 'art'
                      ? 'border-amber-700/25 bg-amber-500/10 text-amber-900'
                      : 'border-[#ff7ea8]/45 bg-[#ff7ea8]/15 text-[#831843]',
                )}
              >
                你在同一宇宙连续停留 {sameUniverseStreak} 张 · 点击破茧赚 +15 ⚡
              </motion.div>
            )}

            <motion.button
              type="button"
              aria-label="随机破茧跃迁至另一宇宙"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={warp}
              disabled={hasOverlayOpen}
              className={cn(
                "px-9 py-3.5 rounded-full shadow-2xl flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer",
                theme.colors.accent,
                currentUniverse === 'hacker' ? "text-black" : "text-white",
                "hover:brightness-110 border border-white/15 backdrop-blur-xl",
                isCocoonDeep && "ring-2 ring-offset-2 ring-current/40 animate-pulse",
                hasOverlayOpen && "opacity-0 pointer-events-none"
              )}
            >
              <Sparkles className="w-4 h-4" />
              <span className="font-bold uppercase tracking-widest text-xs">
                {isCocoonDeep ? '立即破茧跃迁 · +15 ⚡' : '破茧 / Warp'}
              </span>
            </motion.button>
          </div>
        </div>
      </div>

      <NeuralChat />
      <UniverseStatus />

      <div className="md:hidden">
        <Navigation />
      </div>
    </main>
  );
}
