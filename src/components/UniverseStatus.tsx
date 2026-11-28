'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { cn } from '@/lib/utils';
import { Activity, Radio, Users, Logs } from 'lucide-react';

export function UniverseStatus() {
  const { currentUniverse, theme } = useUniverse();
  const [isExpanded, setIsExpanded] = useState(false);

  const activities = {
    hacker: [
      { id: 1, text: "新节点注入：X-882-KJ", time: "2m ago" },
      { id: 2, text: "协议同步：Outbounds Protocol", time: "5m ago" },
      { id: 3, text: "防火墙探测：未授权访问拦截", time: "12m ago" },
    ],
    art: [
      { id: 1, text: "新展讯：数字废土美学", time: "4m ago" },
      { id: 2, text: "藏家入场：Dust_Walker 购入", time: "8m ago" },
      { id: 3, text: "光影回响：34 条新评论", time: "20m ago" },
    ],
    acg: [
      { id: 1, text: "契约达成：零号机限量版", time: "1m ago" },
      { id: 2, text: "团长召集：讨伐副本集结中", time: "6m ago" },
      { id: 3, text: "动态更新：官方物料推流", time: "15m ago" },
    ],
  };

  const currentActivities = activities[currentUniverse];

  return (
    <div className="fixed bottom-10 left-8 z-40 hidden lg:block">
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, x: -20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.9 }}
            className={cn(
              "mb-4 w-64 p-6 border backdrop-blur-3xl shadow-2xl overflow-hidden",
              theme.colors.card,
              theme.styles.borderRadius,
              theme.colors.primary
            )}
          >
            <div className="flex items-center gap-2 mb-4">
              <Activity className={cn("w-4 h-4", theme.id === 'hacker' ? "text-[#2de38e]" : "text-current")} />
              <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Universe Status</span>
            </div>
            
            <div className="space-y-4">
              {currentActivities.map((act) => (
                <div key={act.id} className="space-y-1">
                  <p className="text-[11px] font-bold opacity-90 leading-tight">{act.text}</p>
                  <p className="text-[9px] opacity-30 font-mono italic uppercase">{act.time}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center opacity-40">
              <div className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                <span className="text-[9px] font-bold">1.2k Online</span>
              </div>
              <div className="flex items-center gap-1">
                <Radio className="w-3 h-3" />
                <span className="text-[9px] font-bold">4 Bands</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        aria-label={isExpanded ? '收起宇宙状态面板' : '展开宇宙实时状态'}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsExpanded(!isExpanded)}
        className={cn(
          'w-12 h-12 rounded-full border shadow-xl flex items-center justify-center transition-all duration-300 cursor-pointer backdrop-blur-xl',
          isExpanded
            ? cn(theme.colors.accent, theme.id === 'hacker' ? 'text-black border-transparent' : 'text-white border-transparent')
            : currentUniverse === 'hacker'
              ? 'bg-white/[0.06] border-white/15 text-white/75 hover:text-white'
              : currentUniverse === 'art'
                ? 'bg-white/85 border-black/15 text-[#1a1a1a]/75 hover:text-[#1a1a1a]'
                : 'bg-white/85 border-[#ff94b4]/35 text-[#d83f79] hover:text-[#be185d]',
        )}
      >
        {isExpanded ? <Activity className="w-5 h-5" /> : <Logs className="w-5 h-5" />}
      </motion.button>
    </div>
  );
}
