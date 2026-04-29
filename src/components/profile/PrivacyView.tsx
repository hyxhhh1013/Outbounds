'use client';

import { useUniverse } from '@/context/UniverseContext';
import { cn } from '@/lib/utils';
import { Eye, MessageSquare, ShieldAlert } from 'lucide-react';

export function PrivacyView() {
  const { theme } = useUniverse();

  const items = [
    { icon: Eye, title: '空间可见性', desc: '允许其他旅行者查看我的主页', defaultChecked: true },
    { icon: MessageSquare, title: '私信权限', desc: '接收非好友发来的消息', defaultChecked: false },
    { icon: ShieldAlert, title: '内容防火墙', desc: '自动过滤可能引起不适的内容', defaultChecked: true }
  ];

  return (
    <div className="space-y-6">
      {items.map((item, i) => (
        <div key={i} className={cn(
          "p-5 rounded-2xl border bg-white/5 flex items-center justify-between",
          theme.colors.border
        )}>
          <div className="flex items-center gap-4">
            <div className={cn("p-2 rounded-lg bg-white/10", theme.colors.accent.split(' ')[0])}>
              <item.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm">{item.title}</p>
              <p className="text-[10px] opacity-50">{item.desc}</p>
            </div>
          </div>
          <div className={cn(
            "w-12 h-6 rounded-full border-2 transition-colors relative cursor-pointer",
            item.defaultChecked ? theme.colors.accent : "border-white/20 bg-transparent"
          )}>
            <div className={cn(
              "absolute top-0.5 w-4 h-4 rounded-full bg-current transition-transform",
              item.defaultChecked ? "translate-x-6" : "translate-x-1"
            )} />
          </div>
        </div>
      ))}
    </div>
  );
}
