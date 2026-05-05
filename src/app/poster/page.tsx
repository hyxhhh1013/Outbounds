'use client';

import { motion } from 'framer-motion';
import { Sparkles, Globe, Zap, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUniverse } from '@/context/UniverseContext';

export default function Poster() {
  const { theme } = useUniverse();

  return (
    <div className={cn("min-h-screen bg-black flex items-center justify-center p-4 lg:p-8 font-sans overflow-hidden relative", theme.colors.foreground)}>
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#3b82f610,transparent_60%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_30%,transparent_100%)]" />

      {/* Poster Container (16:9 Aspect Ratio for presentation/screenshot) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full max-w-[1280px] aspect-[16/9] bg-white/[0.02] backdrop-blur-3xl border border-white/10 rounded-[2rem] shadow-[0_0_120px_rgba(59,130,246,0.15)] overflow-hidden flex flex-col"
      >
        {/* Decorative Orbs */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#2de38e]/10 rounded-full blur-[150px] translate-x-1/3 translate-y-1/3" />
        
        {/* Grid Overlay inside poster */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] mix-blend-overlay" />

        {/* Header */}
        <header className="flex justify-between items-center p-8 lg:p-12 relative z-10 border-b border-white/5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.1)] backdrop-blur-md">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl lg:text-4xl font-black text-white tracking-widest uppercase">界外</h1>
              <p className="text-xs lg:text-sm text-white/50 tracking-[0.4em] uppercase font-mono mt-1">Outbounds</p>
            </div>
          </div>
          <div className="px-6 py-2.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs lg:text-sm font-bold tracking-widest uppercase flex items-center gap-3 backdrop-blur-md shadow-[0_0_20px_rgba(59,130,246,0.2)]">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shadow-[0_0_10px_rgba(59,130,246,1)]" />
            Hackathon Project
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 flex flex-col justify-center px-10 lg:px-20 relative z-10">
          <div className="max-w-4xl space-y-8 lg:space-y-12">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/30 leading-tight"
            >
              表达即连接 <br />
              <span className="text-3xl lg:text-5xl font-light italic text-white/60 tracking-wide mt-2 block">
                在多元宇宙中重建共鸣
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg lg:text-xl text-white/70 leading-relaxed max-w-3xl font-medium tracking-wide"
            >
              「界外」是一个让用户在不同兴趣宇宙中穿梭创作、即时互动并获得 AI 陪伴的沉浸式社区，重建“表达即连接”的社交体验。
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap lg:flex-nowrap gap-4 lg:gap-6 pt-4"
            >
              {[
                { icon: Globe, title: "多元宇宙穿梭", desc: "Hacker / Art / ACG 专属场域与视觉风格" },
                { icon: Zap, title: "沉浸式信息流", desc: "打破传统的卡片式交互，极致流畅浏览" },
                { icon: MessageSquare, title: "AI 全程陪伴", desc: "Neural Chat 随时响应，智能辅助创作" },
              ].map((feature, i) => (
                <div key={i} className="flex-1 min-w-[250px] p-6 lg:p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-500 group backdrop-blur-md">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-500/30 transition-all duration-500">
                    <feature.icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-xl text-white font-bold mb-3 tracking-wide">{feature.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </main>

        {/* Footer */}
        <footer className="p-8 lg:p-12 relative z-10 border-t border-white/5 flex flex-wrap justify-between items-end gap-6">
          <div className="flex gap-8 lg:gap-16">
            <div className="space-y-2">
              <p className="text-[10px] lg:text-xs text-white/40 uppercase tracking-[0.2em] font-mono">Tech Stack</p>
              <p className="text-sm lg:text-base text-white/80 font-bold tracking-wide">Next.js / Prisma / Tailwind / Framer</p>
            </div>
            <div className="space-y-2">
              <p className="text-[10px] lg:text-xs text-white/40 uppercase tracking-[0.2em] font-mono">Status</p>
              <p className="text-sm lg:text-base text-[#2de38e] font-bold flex items-center gap-2 tracking-wide">
                <span className="w-2 h-2 rounded-full bg-[#2de38e] animate-pulse shadow-[0_0_10px_rgba(45,227,142,0.8)]" />
                System Online
              </p>
            </div>
          </div>
          <div className="text-right space-y-2">
            <p className="text-[10px] lg:text-xs text-white/40 uppercase tracking-[0.2em] font-mono">Build for</p>
            <p className="text-2xl lg:text-3xl font-black text-white tracking-tighter uppercase">Future Social.</p>
          </div>
        </footer>
      </motion.div>
    </div>
  );
}
