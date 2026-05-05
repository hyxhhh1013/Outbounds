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
  const { currentUniverse, theme, warp } = useUniverse();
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

      <div className="z-30 w-full max-w-4xl mx-auto flex flex-col items-center gap-12 mt-16">
        <motion.div 
          key={currentUniverse + '-title'}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <div className={cn(
            "inline-flex items-center gap-2 px-4 py-1 rounded-full border text-[10px] font-bold uppercase tracking-widest",
            theme.colors.primary,
            "bg-white/5 backdrop-blur-md"
          )}>
            <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", theme.colors.accent)} />
            {theme.id}
          </div>
          <h2 className="text-lg lg:text-xl opacity-80 font-medium max-w-2xl mx-auto leading-relaxed tracking-tight">
            {currentUniverse === 'hacker' && "连接未来终端，构建无限可能"}
            {currentUniverse === 'art' && "在光影交错中，捕捉纯粹的表达"}
            {currentUniverse === 'acg' && "在幻想的疆域，书写我们的史诗"}
          </h2>
        </motion.div>

        <div className="w-full flex justify-center pb-12">
          <div className="w-full max-w-[500px]">
            <CardStack />
          </div>
        </div>
      </div>

      <NeuralChat />
      <UniverseStatus />

      <div className="md:hidden">
        <Navigation />
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={warp}
        disabled={hasOverlayOpen}
        className={cn(
          "fixed bottom-10 left-1/2 -translate-x-1/2 z-[35] px-10 py-4 rounded-full shadow-2xl flex items-center justify-center gap-3 transition-all duration-300",
          theme.colors.accent,
          currentUniverse === 'hacker' ? "text-black" : "text-white",
          "hover:brightness-110 border border-white/10 backdrop-blur-xl",
          hasOverlayOpen && "opacity-0 pointer-events-none translate-y-4"
        )}
      >
        <Sparkles className="w-5 h-5" />
        <span className="font-bold uppercase tracking-widest text-xs">破茧 / Warp</span>
      </motion.button>
    </main>
  );
}
