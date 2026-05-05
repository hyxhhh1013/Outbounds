'use client';

import { useState, useEffect } from 'react';
import { useUniverse } from '@/context/UniverseContext';
import { cn } from '@/lib/utils';
import { Eye, MessageSquare, ShieldAlert } from 'lucide-react';
import { api } from '@/lib/api';
import { getAuthUserId } from '@/constants/user';

interface PrivacyItem {
  key: string;
  icon: typeof Eye;
  title: string;
  desc: string;
  defaultChecked: boolean;
}

export function PrivacyView() {
  const { theme } = useUniverse();
  const [settings, setSettings] = useState<Record<string, boolean>>({});

  const items: PrivacyItem[] = [
    { key: 'profileVisible', icon: Eye, title: '空间可见性', desc: '允许其他旅行者查看我的主页', defaultChecked: true },
    { key: 'allowDMs', icon: MessageSquare, title: '私信权限', desc: '接收非好友发来的消息', defaultChecked: false },
    { key: 'contentFilter', icon: ShieldAlert, title: '内容防火墙', desc: '自动过滤可能引起不适的内容', defaultChecked: true },
  ];

  useEffect(() => {
    const userId = getAuthUserId();
    if (!userId) return;

    const fetchSettings = async () => {
      try {
        const res = await api.get<Record<string, boolean>>(`/api/user/privacy?userId=${userId}`);
        if (res.success && res.data) {
          setSettings(res.data);
        }
      } catch (err) {
        console.error('Failed to fetch privacy settings:', err);
      }
    };

    fetchSettings();
  }, []);

  const handleToggle = async (key: string) => {
    const newValue = !(settings[key] ?? items.find(i => i.key === key)?.defaultChecked ?? false);
    const updated = { ...settings, [key]: newValue };
    setSettings(updated);

    const userId = getAuthUserId();
    if (!userId) return;

    try {
      await api.patch('/api/user/privacy', {
        userId,
        privacySettings: { [key]: newValue },
      });
    } catch (err) {
      console.error('Failed to update privacy setting:', err);
      // revert on failure
      setSettings(settings);
    }
  };

  const getValue = (key: string, defaultChecked: boolean): boolean => {
    if (key in settings) return settings[key];
    return defaultChecked;
  };

  return (
    <div className="space-y-6">
      {items.map((item) => (
        <div key={item.key} className={cn(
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
          <div
            onClick={() => handleToggle(item.key)}
            className={cn(
              "w-12 h-6 rounded-full border-2 transition-colors relative cursor-pointer",
              getValue(item.key, item.defaultChecked) ? theme.colors.accent : "border-white/20 bg-transparent"
            )}
          >
            <div className={cn(
              "absolute top-0.5 w-4 h-4 rounded-full bg-current transition-transform",
              getValue(item.key, item.defaultChecked) ? "translate-x-6" : "translate-x-1"
            )} />
          </div>
        </div>
      ))}
    </div>
  );
}
