'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { useUI } from '@/context/UIContext';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { X, User, LogOut, ChevronLeft, Zap, Key, Smartphone, Palette, Globe, ShieldCheck, CreditCard, Users, Settings } from 'lucide-react';
import { ProfileMenu, GuildsView, PrivacyView, WalletView } from './profile';

type ViewState = 'main' | 'profile' | 'privacy' | 'wallet' | 'settings' | 'guilds';

interface ProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProfileDrawer({ isOpen, onClose }: ProfileDrawerProps) {
  const { theme, currentUniverse } = useUniverse();
  const { setIsChatOpen } = useUI();
  const { joinedGuilds } = useApp();
  const [activeView, setActiveView] = useState<ViewState>('main');

  const guildNames: Record<string, string> = {
    hacker: '极客波段 // GEEK BAND',
    art: '艺术沙龙 // ART SALON',
    acg: '契约公会 // CONTRACT GUILD'
  };

  const handleClose = () => {
    setActiveView('main');
    onClose();
  };

  const handleEnterChannel = () => {
    setIsChatOpen(true);
    handleClose();
  };

  const renderSubView = () => {
    switch (activeView) {
      case 'guilds':
        return (
          <div className="space-y-6">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 opacity-40">已加入的宇宙节点</h4>
            <GuildsView joinedGuilds={joinedGuilds} onEnterChannel={handleEnterChannel} />
          </div>
        );
      case 'profile':
        return (
          <div className="space-y-6">
            <div className="flex justify-center mb-8">
              <div className="relative group cursor-pointer">
                <div className={cn(
                  "w-24 h-24 flex items-center justify-center border-4 text-3xl font-black transition-transform group-hover:scale-105",
                  theme.styles.borderRadius,
                  theme.colors.primary,
                  theme.colors.accent,
                  theme.id === 'hacker' ? 'text-black' : 'text-white'
                )}>
                  A
                </div>
                <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold opacity-50 uppercase tracking-widest">代号 / Nickname</label>
                <input type="text" defaultValue="User_Alpha" className={cn(
                  "w-full p-4 bg-white/5 border rounded-xl outline-none focus:ring-2 focus:ring-white/20 transition-all font-black text-lg",
                  theme.colors.border,
                  theme.colors.foreground
                )} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold opacity-50 uppercase tracking-widest">个人宣言 / Bio</label>
                <textarea rows={3} defaultValue="Explore the boundaries of the digital universe." className={cn(
                  "w-full p-4 bg-white/5 border rounded-xl outline-none focus:ring-2 focus:ring-white/20 transition-all text-sm resize-none",
                  theme.colors.border,
                  theme.colors.foreground
                )} />
              </div>
            </div>
            <button className={cn(
              "w-full py-4 mt-8 rounded-xl font-black uppercase tracking-widest shadow-lg transition-transform hover:scale-[1.02] active:scale-95",
              theme.colors.accent,
              theme.id === 'hacker' ? 'text-black' : 'text-white'
            )}>
              保存设定 / Save Profile
            </button>
          </div>
        );
      case 'privacy':
        return <PrivacyView />;
      case 'wallet':
        return <WalletView />;
      case 'settings':
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 opacity-40">外观与体验</h4>
              {[
                { icon: Palette, title: '强制覆盖主题', desc: '覆盖圈层默认主题（开发中）' },
                { icon: Globe, title: '语言区域', desc: '简体中文 (zh-CN)' }
              ].map((item, i) => (
                <div key={i} className="w-full flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                  <div className="p-2 rounded-lg bg-white/10"><item.icon className="w-5 h-5 opacity-70" /></div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">{item.title}</p>
                    <p className="text-[10px] opacity-50">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-6 border-t border-white/10">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 opacity-40">账号安全</h4>
              {[
                { icon: Key, title: '修改密码', desc: '上次修改于 30 天前' },
                { icon: Smartphone, title: '两步验证 (2FA)', desc: '已开启' }
              ].map((item, i) => (
                <div key={i} className="w-full flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                  <div className="p-2 rounded-lg bg-white/10"><item.icon className="w-5 h-5 opacity-70" /></div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">{item.title}</p>
                    <p className="text-[10px] opacity-50">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={cn(
              "absolute bottom-0 left-0 right-0 h-[85vh] lg:h-full lg:right-0 lg:left-auto lg:w-full lg:max-w-md border-t lg:border-t-0 lg:border-l rounded-t-3xl lg:rounded-none",
              theme.colors.card,
              theme.colors.foreground,
              theme.colors.border,
              "flex flex-col shadow-2xl"
            )}
          >
            <div className="p-6 border-b border-current/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {activeView !== 'main' && (
                  <button
                    onClick={() => setActiveView('main')}
                    className="p-1 -ml-2 hover:bg-white/10 rounded-full transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                )}
                {activeView === 'main' ? (
                  <div className={cn("w-6 h-6", theme.colors.accent.split(' ')[0])}>⬡</div>
                ) : (
                  <div className={cn("p-1.5 rounded-md bg-white/10", theme.colors.accent.split(' ')[0])}>
                    {React.createElement(
                      activeView === 'profile' ? User :
                        activeView === 'privacy' ? ShieldCheck :
                          activeView === 'wallet' ? CreditCard :
                            activeView === 'guilds' ? Users : Settings,
                      { className: "w-4 h-4" }
                    )}
                  </div>
                )}
                <h3 className="text-xl font-black uppercase tracking-tighter italic">
                  {activeView === 'main' ? '我的空间' :
                    activeView === 'profile' ? '个人资料' :
                      activeView === 'privacy' ? '隐私设置' :
                        activeView === 'wallet' ? '我的钱包' :
                          activeView === 'guilds' ? '我的公会' : '系统设置'}
                </h3>
              </div>
              <button onClick={handleClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <X className="w-6 h-6 opacity-40" />
              </button>
            </div>

            <div className="flex-1 overflow-x-hidden relative">
              <AnimatePresence mode="wait" initial={false}>
                {activeView === 'main' ? (
                  <motion.div
                    key="main-view"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 overflow-y-auto p-6 space-y-8"
                  >
                    <div className={cn(
                      "p-6 rounded-2xl border bg-white/5 relative overflow-hidden",
                      theme.colors.border
                    )}>
                      <div className="absolute top-0 right-0 p-8 -mt-8 -mr-8 opacity-[0.03] pointer-events-none">
                        <User className="w-32 h-32" />
                      </div>

                      <div className="flex items-center gap-6">
                        <div className={cn(
                          "w-20 h-20 flex items-center justify-center border-2 text-2xl font-black",
                          theme.styles.borderRadius,
                          theme.colors.primary,
                          theme.colors.accent,
                          theme.id === 'hacker' ? 'text-black' : 'text-white'
                        )}>
                          A
                        </div>
                        <div>
                          <h2 className="text-2xl font-black tracking-tight mb-1">User_Alpha</h2>
                          <p className="text-xs opacity-50 font-mono">ID: 0x9f82...3a1b</p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <span className={cn("text-[10px] px-2 py-1 rounded-md bg-white/10 font-bold uppercase", theme.colors.accent.split(' ')[0])}>旅行者</span>
                            <span className="text-[10px] px-2 py-1 rounded-md bg-white/10 font-bold uppercase opacity-60">Lv. 12</span>
                            {joinedGuilds.map(guild => (
                              <span key={guild} className="text-[10px] px-2 py-1 rounded-md bg-white/5 border border-white/10 font-bold uppercase flex items-center gap-1">
                                <Zap className="w-2.5 h-2.5 opacity-60" />
                                {guildNames[guild].split(' // ')[0]}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <ProfileMenu joinedGuilds={joinedGuilds} onSelectItem={setActiveView} />

                    <div className="pt-8 mt-8 border-t border-current/10">
                      <button className="w-full flex items-center justify-center gap-2 p-4 rounded-xl text-red-500 hover:bg-red-500/10 transition-colors font-bold text-sm">
                        <LogOut className="w-4 h-4" />
                        退出登录
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="sub-view"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 overflow-y-auto p-6"
                  >
                    {renderSubView()}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
