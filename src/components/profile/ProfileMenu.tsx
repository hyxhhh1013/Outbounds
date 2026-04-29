'use client';

import { useUniverse } from '@/context/UniverseContext';
import { cn } from '@/lib/utils';
import { User, Settings, Shield, CreditCard, Users } from 'lucide-react';
import { UniverseType } from '@/constants/themes';

type ViewState = 'main' | 'profile' | 'privacy' | 'wallet' | 'settings' | 'guilds';

interface MenuItem {
  id: ViewState;
  icon: typeof User;
  label: string;
  desc: string;
}

interface ProfileMenuProps {
  joinedGuilds: UniverseType[];
  onSelectItem: (id: ViewState) => void;
}

export function ProfileMenu({ joinedGuilds, onSelectItem }: ProfileMenuProps) {
  const { theme } = useUniverse();

  const menuItems: MenuItem[] = [
    { id: 'profile', icon: User, label: '个人资料', desc: '修改头像、昵称和介绍' },
    { id: 'guilds', icon: Users, label: '我的公会', desc: '查看已加入的宇宙节点' },
    { id: 'privacy', icon: Shield, label: '隐私设置', desc: '管理你的可见性和权限' },
    { id: 'wallet', icon: CreditCard, label: '我的钱包', desc: '查看余额和交易记录' },
    { id: 'settings', icon: Settings, label: '系统设置', desc: '偏好设置与通知管理' },
  ];

  return (
    <div className="space-y-2">
      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 opacity-40">偏好设置</h4>
      {menuItems.map((item, idx) => (
        <button
          key={idx}
          onClick={() => onSelectItem(item.id)}
          className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors text-left group"
        >
          <div className={cn(
            "p-3 rounded-lg bg-white/5 group-hover:scale-110 transition-transform",
            theme.colors.accent.split(' ')[0]
          )}>
            <item.icon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-bold">{item.label}</p>
            <p className="text-[10px] opacity-50">{item.desc}</p>
          </div>
        </button>
      ))}
    </div>
  );
}
