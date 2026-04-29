'use client';

import { useUniverse } from '@/context/UniverseContext';
import { cn } from '@/lib/utils';
import { Zap } from 'lucide-react';
import { UniverseType } from '@/constants/themes';

interface GuildsViewProps {
  joinedGuilds: UniverseType[];
  onEnterChannel: () => void;
}

export function GuildsView({ joinedGuilds, onEnterChannel }: GuildsViewProps) {
  const { theme } = useUniverse();

  const guildNames: Record<string, string> = {
    hacker: '极客波段 // GEEK BAND',
    art: '艺术沙龙 // ART SALON',
    acg: '契约公会 // CONTRACT GUILD'
  };

  const guildDescriptions: Record<string, string> = {
    hacker: '高频代码流转中心，分布式量子纠缠架构。',
    art: '数字时代的废土美学与沉浸式光影共创。',
    acg: '跨次元羁绊连接点，隐藏剧情探索基地。'
  };

  if (joinedGuilds.length === 0) {
    return (
      <div className="py-20 text-center space-y-4 opacity-30 border-2 border-dashed border-white/10 rounded-2xl">
        <div className="w-12 h-12 mx-auto">⬡</div>
        <p className="text-sm font-bold uppercase tracking-widest">尚未加入任何公会</p>
        <p className="text-[10px]">在探索中解锁内容并加入他们吧</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {joinedGuilds.map((guild) => (
        <div key={guild} className={cn(
          "p-6 rounded-2xl border bg-white/5 relative overflow-hidden group hover:bg-white/10 transition-all",
          theme.colors.border
        )}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={cn("p-2 rounded-lg bg-white/10", theme.colors.accent.split(' ')[0])}>
                <Zap className="w-5 h-5" />
              </div>
              <h5 className="font-black text-sm tracking-tight">{guildNames[guild]}</h5>
            </div>
            <span className="text-[10px] font-bold opacity-30 uppercase">已接入</span>
          </div>
          <p className="text-xs opacity-50 mb-6 leading-relaxed">
            {guildDescriptions[guild]}
          </p>
          <button
            onClick={onEnterChannel}
            className={cn(
              "w-full py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all",
              "bg-white/10 hover:bg-white/20 border border-white/10"
            )}
          >
            进入频道 / ENTER CHANNEL
          </button>
        </div>
      ))}
    </div>
  );
}
