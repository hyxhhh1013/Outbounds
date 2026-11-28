'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Zap, Sparkles, Compass, Terminal, Palette, Award, Download, Orbit } from 'lucide-react';
import { useUniverse } from '@/context/UniverseContext';
import { useApp } from '@/context/AppContext';
import { UniverseType } from '@/constants/themes';
import { cn } from '@/lib/utils';

interface PassportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const UNIVERSE_META: Array<{ id: UniverseType; name: string; tag: string; color: string; bar: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'hacker', name: '极客宇宙', tag: 'HACKER', color: 'text-[#2de38e]', bar: 'bg-[#2de38e]', icon: Terminal },
  { id: 'art', name: '静谧艺术馆', tag: 'ART', color: 'text-[#8c7e6a]', bar: 'bg-[#8c7e6a]', icon: Palette },
  { id: 'acg', name: '二次元幻想', tag: 'ACG', color: 'text-[#ec4899]', bar: 'bg-[#ec4899]', icon: Sparkles },
];

export function PassportModal({ isOpen, onClose }: PassportModalProps) {
  const { currentUniverse, theme, warp } = useUniverse();
  const {
    user,
    homeUniverse,
    setHomeUniverse,
    warpEnergy,
    warpsCount,
    aiTranslationsCount,
    explorationStats,
    unlockedCardIds,
  } = useApp();

  const totalExplored =
    Math.max(1, (explorationStats.hacker || 0) + (explorationStats.art || 0) + (explorationStats.acg || 0));

  const visitedUniversesCount = (['hacker', 'art', 'acg'] as UniverseType[]).filter(
    (u) => (explorationStats[u] || 0) > 0,
  ).length;

  const badges = [
    {
      id: 'first-warp',
      title: '初探异界',
      desc: '完成至少 1 次破茧跃迁',
      unlocked: warpsCount >= 1 || visitedUniversesCount >= 2,
    },
    {
      id: 'tri-walker',
      title: '三界行者',
      desc: '探索全部 3 个平行宇宙',
      unlocked: visitedUniversesCount >= 3,
    },
    {
      id: 'translator',
      title: '语义破壁者',
      desc: '使用 AI 跨界翻译解读卡片',
      unlocked: aiTranslationsCount >= 1,
    },
    {
      id: 'unlocker',
      title: '深水共鸣者',
      desc: '用破茧能量解锁深度档案',
      unlocked: unlockedCardIds.length >= 1,
    },
  ];

  const handleExportPassportSvg = () => {
    const hPct = Math.round(((explorationStats.hacker || 0) / totalExplored) * 100);
    const aPct = Math.round(((explorationStats.art || 0) / totalExplored) * 100);
    const cPct = Math.max(0, 100 - hPct - aPct);
    const holder = user?.username || 'Outbounds Explorer';
    const homeLabel = UNIVERSE_META.find((u) => u.id === homeUniverse)?.name || '极客宇宙';

    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#070911"/>
      <stop offset="55%" stop-color="#111424"/>
      <stop offset="100%" stop-color="#191021"/>
    </linearGradient>
  </defs>
  <rect width="960" height="540" rx="28" fill="url(#bg)"/>
  <rect x="24" y="24" width="912" height="492" rx="22" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.5"/>
  <text x="56" y="76" fill="#2de38e" font-family="monospace" font-size="14" letter-spacing="4">OUTBOUNDS // CROSS-UNIVERSE PASSPORT</text>
  <text x="56" y="132" fill="#ffffff" font-family="sans-serif" font-size="40" font-weight="700">界外跨界护照</text>
  <text x="56" y="168" fill="#94a3b8" font-family="sans-serif" font-size="16">持证探索者：${holder}  ·  母宇宙：${homeLabel}</text>
  <rect x="690" y="64" width="210" height="84" rx="18" fill="rgba(45,227,142,0.12)" stroke="rgba(45,227,142,0.4)"/>
  <text x="716" y="96" fill="#94a3b8" font-family="monospace" font-size="12">WARP ENERGY</text>
  <text x="716" y="132" fill="#2de38e" font-family="monospace" font-size="30" font-weight="700">⚡ ${warpEnergy}</text>
  <text x="56" y="232" fill="#cbd5e1" font-family="sans-serif" font-size="15">三宇宙探索分布（破茧 ${warpsCount} 次 · AI 翻译 ${aiTranslationsCount} 次 · 解锁 ${unlockedCardIds.length} 份）</text>
  <text x="56" y="274" fill="#2de38e" font-family="sans-serif" font-size="14">极客宇宙 HACKER ${hPct}%</text>
  <rect x="240" y="260" width="660" height="14" rx="7" fill="rgba(255,255,255,0.08)"/>
  <rect x="240" y="260" width="${Math.max(12, Math.round(6.6 * hPct))}" height="14" rx="7" fill="#2de38e"/>
  <text x="56" y="322" fill="#d6c5ad" font-family="sans-serif" font-size="14">静谧艺术馆 ART ${aPct}%</text>
  <rect x="240" y="308" width="660" height="14" rx="7" fill="rgba(255,255,255,0.08)"/>
  <rect x="240" y="308" width="${Math.max(12, Math.round(6.6 * aPct))}" height="14" rx="7" fill="#c8a97e"/>
  <text x="56" y="370" fill="#f472b6" font-family="sans-serif" font-size="14">二次元幻想 ACG ${cPct}%</text>
  <rect x="240" y="356" width="660" height="14" rx="7" fill="rgba(255,255,255,0.08)"/>
  <rect x="240" y="356" width="${Math.max(12, Math.round(6.6 * cPct))}" height="14" rx="7" fill="#ec4899"/>
  <line x1="56" y1="432" x2="904" y2="432" stroke="rgba(255,255,255,0.12)"/>
  <text x="56" y="476" fill="#64748b" font-family="monospace" font-size="14">https://hyxhhh.site/outbounds  ·  Crafted by 奕轩.Dev</text>
</svg>`;

    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `outbounds-passport-${new Date().toISOString().slice(0, 10)}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const panelSurface =
    currentUniverse === 'hacker'
      ? 'bg-[#0c0d12]/98 border-white/15 text-white'
      : currentUniverse === 'art'
        ? 'bg-[#fbf9f5]/98 border-black/15 text-[#1a1a1a]'
        : 'bg-[#fff7fa]/98 border-[#f472b6]/45 text-[#831843]';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="界外跨界护照"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            className={cn(
              'relative w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-3xl border p-6 sm:p-8 shadow-2xl custom-scrollbar',
              panelSurface,
            )}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-current/10">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.22em] opacity-65">
                  <Orbit className="w-3.5 h-3.5" />
                  <span>OUTBOUNDS // CROSS-UNIVERSE PASSPORT</span>
                </div>
                <h2 className="text-2xl font-black tracking-tight mt-1">我的跨界护照</h2>
                <p className="text-xs opacity-65 mt-1">
                  去异界探索、破茧或调用 AI 翻译赚取能量，免费解锁深度档案
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="关闭跨界护照"
                className="p-2 rounded-full border border-current/15 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Energy + Metrics Strip */}
            <div className="grid grid-cols-3 gap-3 mt-5">
              <div className="rounded-2xl p-3.5 border border-current/10 bg-current/[0.04]">
                <div className="flex items-center gap-1 text-[10px] font-mono uppercase opacity-65">
                  <Zap className="w-3 h-3" />
                  <span>破茧能量</span>
                </div>
                <p className="text-2xl font-black font-mono mt-1">{warpEnergy}</p>
              </div>
              <div className="rounded-2xl p-3.5 border border-current/10 bg-current/[0.04]">
                <div className="flex items-center gap-1 text-[10px] font-mono uppercase opacity-65">
                  <Compass className="w-3 h-3" />
                  <span>破茧次数</span>
                </div>
                <p className="text-2xl font-black font-mono mt-1">{warpsCount}</p>
              </div>
              <div className="rounded-2xl p-3.5 border border-current/10 bg-current/[0.04]">
                <div className="flex items-center gap-1 text-[10px] font-mono uppercase opacity-65">
                  <Sparkles className="w-3 h-3" />
                  <span>AI 破壁</span>
                </div>
                <p className="text-2xl font-black font-mono mt-1">{aiTranslationsCount}</p>
              </div>
            </div>

            {/* Home Universe Picker */}
            <div className="mt-6">
              <p className="text-xs font-bold tracking-wide mb-2.5">
                设定你的「母宇宙」（AI 跨界翻译将用你母宇宙的类比为你解读异界内容）
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                {UNIVERSE_META.map((u) => {
                  const Icon = u.icon;
                  const active = homeUniverse === u.id;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => setHomeUniverse(u.id)}
                      className={cn(
                        'p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-1',
                        active
                          ? cn(theme.colors.accent, currentUniverse === 'hacker' ? 'text-black border-transparent' : 'text-white border-transparent')
                          : 'border-current/15 bg-current/[0.03] hover:bg-current/[0.07]',
                      )}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-xs font-bold">{u.name}</span>
                      <span className="text-[9px] font-mono opacity-75">{active ? '当前母宇宙' : '设为母宇宙'}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3-Universe Exploration Ratios */}
            <div className="mt-6 space-y-3">
              <p className="text-xs font-bold tracking-wide">维度探索占比</p>
              {UNIVERSE_META.map((u) => {
                const count = explorationStats[u.id] || 0;
                const pct = Math.round((count / totalExplored) * 100);
                return (
                  <div key={u.id} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold">
                        {u.name} <span className="font-mono text-[10px] opacity-55">{u.tag}</span>
                      </span>
                      <span className="font-mono text-[11px] opacity-75">
                        {pct}% ({count})
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-current/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(4, pct)}%` }}
                        className={cn('h-full rounded-full', u.bar)}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Badges */}
            <div className="mt-6">
              <div className="flex items-center gap-1.5 text-xs font-bold mb-2.5">
                <Award className="w-3.5 h-3.5" />
                <span>跨界成就勋章</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {badges.map((b) => (
                  <div
                    key={b.id}
                    className={cn(
                      'p-3 rounded-2xl border transition-all',
                      b.unlocked
                        ? 'border-current/25 bg-current/[0.06]'
                        : 'border-dashed border-current/12 opacity-45',
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold">{b.title}</span>
                      <span className="text-[9px] font-mono uppercase">
                        {b.unlocked ? 'UNLOCKED' : 'LOCKED'}
                      </span>
                    </div>
                    <p className="text-[11px] opacity-70 mt-1">{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-6 pt-5 border-t border-current/10 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleExportPassportSvg}
                className="flex-1 min-w-[160px] py-3 px-4 rounded-xl border border-current/20 hover:bg-current/[0.06] text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>导出跨界护照卡</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  warp();
                }}
                className={cn(
                  'flex-1 min-w-[160px] py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all hover:brightness-110 cursor-pointer',
                  theme.colors.accent,
                  currentUniverse === 'hacker' ? 'text-black' : 'text-white',
                )}
              >
                <Sparkles className="w-4 h-4" />
                <span>立刻破茧赚 +15⚡</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
