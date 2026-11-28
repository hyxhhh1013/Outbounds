'use client';

import { useUniverse } from '@/context/UniverseContext';
import { useUI } from '@/context/UIContext';
import { cn } from '@/lib/utils';
import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { CardStack } from '@/components/CardStack';
import { Header } from '@/components/Header';
import { BackgroundEffect } from '@/components/BackgroundEffect';
import { NeuralChat } from '@/components/NeuralChat';
import { UniverseStatus } from '@/components/UniverseStatus';
import { Navigation } from '@/components/Navigation';

export default function Home() {
  const { currentUniverse, theme, switchUniverse, warp } = useUniverse();
  const { isChatOpen, isPostOpen, isProfileOpen, isNotifOpen } = useUI();

  const hasOverlayOpen = isChatOpen || isPostOpen || isProfileOpen || isNotifOpen;

  return (
    <main className={cn(
      "flex min-h-screen flex-col items-center pt-12 pb-32 px-4 relative overflow-x-hidden transition-all duration-700",
      theme.fonts.sans,
      theme.colors.background
    )}>
      <BackgroundEffect />
      
      <Header />

      <div className="z-30 w-full max-w-4xl mx-auto flex flex-col items-center gap-8 mt-14">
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

        <div className="w-full flex flex-col items-center gap-6 pb-8">
          <div className="w-full max-w-[500px]">
            <CardStack />
          </div>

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
              hasOverlayOpen && "opacity-0 pointer-events-none"
            )}
          >
            <Sparkles className="w-4 h-4" />
            <span className="font-bold uppercase tracking-widest text-xs">破茧 / Warp</span>
          </motion.button>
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
