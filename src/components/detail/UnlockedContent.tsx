'use client';

import { motion } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { cn } from '@/lib/utils';
import { CheckCircle2 } from 'lucide-react';
import { Card } from '@/types';

interface UnlockedContentProps {
  card: Card;
  isMember: boolean;
  isJoining: boolean;
  onJoinGuild: () => void;
}

export function UnlockedContent({ card, isMember, isJoining, onJoinGuild }: UnlockedContentProps) {
  const { theme, currentUniverse } = useUniverse();

  return (
    <motion.div
      key="unlocked-content"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className={cn("p-6 rounded-2xl border", theme.colors.primary, "bg-white/5")}>
        <h5 className={cn("text-[10px] font-black uppercase tracking-[0.3em] mb-4", theme.colors.foreground)}>
          {currentUniverse === 'hacker' ? '// 完整传输已接收' :
            currentUniverse === 'art' ? '— 杰作已揭晓 —' :
              '★ 秘密情报已解锁 ★'}
        </h5>
        <div className="space-y-4 text-sm lg:text-base opacity-85 leading-relaxed font-medium">
          <p className="whitespace-pre-line">
            {card.content || "该节点内容已损坏或尚未填充。"}
          </p>
          {currentUniverse === 'hacker' && (
            <p>
              核心数据点如下：
              <br />
              • 吞吐量：1.2 PB/s
              <br />
              • 延迟：&lt; 0.001 ms
              <br />
              • 架构：分布式量子纠缠
            </p>
          )}
          {currentUniverse === 'art' && (
            <p>
              核心艺术解析：
              <br />
              • 构图：黄金分割 / 留白比例 1:1.618
              <br />
              • 色彩：低饱和莫兰迪色系 / 强调对比
              <br />
              • 材质：布面油画 / 亚克力混合媒介
            </p>
          )}
          {currentUniverse === 'acg' && (
            <p>
              核心情报解析：
              <br />
              • 属性：限定版 / 绝版复刻
              <br />
              • 稀有度：SSR 级（极高）
              <br />
              • 阵营：异世界特遣队
            </p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
            <div className="p-3.5 rounded-xl bg-current/[0.04] border border-current/12 flex flex-col min-w-0">
              <span className="text-[10px] font-bold opacity-45 uppercase mb-1">附件</span>
              <span className="text-xs font-mono font-black truncate">
                {currentUniverse === 'hacker' ? 'CORE_SPEC.pdf' :
                  currentUniverse === 'art' ? 'EXHIBITION_MAP.pdf' :
                    'CHARACTER_SET.zip'}
              </span>
            </div>
            <div className="p-3.5 rounded-xl bg-current/[0.04] border border-current/12 flex flex-col min-w-0">
              <span className="text-[10px] font-bold opacity-45 uppercase mb-1">访问令牌</span>
              <span className={cn("text-xs font-mono font-black truncate", theme.colors.foreground)}>
                {currentUniverse === 'hacker' ? 'X-882-KJ' :
                  currentUniverse === 'art' ? 'ART-991-A' :
                    'ACG-001-SSR'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 mt-8">
        <button
          onClick={onJoinGuild}
          disabled={isJoining}
          className={cn(
            "w-full py-5 flex items-center justify-center gap-3 font-black uppercase tracking-[0.2em] transition-all border shadow-lg",
            isMember
              ? cn(theme.colors.accent, theme.id === 'hacker' ? 'text-black' : 'text-white', "border-transparent")
              : cn("bg-white/5 hover:bg-white/10", theme.colors.border),
            theme.styles.buttonShape,
            isJoining && "opacity-50 cursor-not-allowed"
          )}
        >
          {isJoining ? '同步中...' : (
            isMember ? (
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                {currentUniverse === 'hacker' ? '已接入节点频道 / ENTER CHANNEL' :
                  currentUniverse === 'art' ? '已进入沙龙 / ENTER SALON' :
                    '已加入公会 / ENTER GUILD'}
              </span>
            ) : (
              currentUniverse === 'hacker' ? '申请接入节点频道 / JOIN CHANNEL' :
                currentUniverse === 'art' ? '加入艺术沙龙 / JOIN SALON' :
                  '申请加入公会 / JOIN GUILD'
            )
          )}
        </button>
      </div>
    </motion.div>
  );
}
