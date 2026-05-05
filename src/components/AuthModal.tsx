'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { useApp } from '@/context/AppContext';
import { registerUser, loginUser, getMe } from '@/constants/user';
import { cn } from '@/lib/utils';
import { X, User, Mail, Lock, LogIn, UserPlus } from 'lucide-react';
import { useUI } from '@/context/UIContext';

export function AuthModal() {
  const { theme } = useUniverse();
  const { setUser, reloadUser } = useApp();
  const { isAuthOpen, setIsAuthOpen } = useUI();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let userData;
      if (mode === 'login') {
        userData = await loginUser(username, password);
      } else {
        userData = await registerUser(username, email, password);
      }
      setUser(userData);
      await reloadUser();
      setIsAuthOpen(false);
      resetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async () => {
    setError('');
    setLoading(true);
    try {
      const demoName = `Voyager_${Math.floor(Math.random() * 10000)}`;
      const userData = await registerUser(demoName, `${demoName}@outbounds.local`, 'demo123456');
      setUser(userData);
      await reloadUser();
      setIsAuthOpen(false);
      resetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Quick start failed');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setUsername('');
    setEmail('');
    setPassword('');
    setError('');
  };

  const handleClose = () => {
    setIsAuthOpen(false);
    resetForm();
  };

  return (
    <AnimatePresence>
      {isAuthOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className={cn(
              "relative w-full max-w-md overflow-hidden",
              theme.colors.card,
              theme.colors.foreground,
              theme.styles.borderRadius,
              theme.styles.borderWidth,
              theme.colors.primary,
              "shadow-2xl"
            )}
          >
            <div className="p-6 border-b border-current/10 flex items-center justify-between">
              <h3 className="text-xl font-black uppercase tracking-tighter italic">
                {mode === 'login' ? '登录 / Login' : '注册 / Register'}
              </h3>
              <button onClick={handleClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <X className="w-5 h-5 opacity-40" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-5">
              {error && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest opacity-40 flex items-center gap-2">
                  <User className="w-3 h-3" /> 用户名
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  className={cn(
                    "w-full bg-white/5 border border-white/10 p-4 outline-none focus:border-current/30 transition-colors",
                    theme.styles.borderRadius,
                    "text-sm font-bold"
                  )}
                  required
                />
              </div>

              {mode === 'register' && (
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest opacity-40 flex items-center gap-2">
                    <Mail className="w-3 h-3" /> 邮箱
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className={cn(
                      "w-full bg-white/5 border border-white/10 p-4 outline-none focus:border-current/30 transition-colors",
                      theme.styles.borderRadius,
                      "text-sm font-bold"
                    )}
                    required
                  />
                </div>
              )}

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest opacity-40 flex items-center gap-2">
                  <Lock className="w-3 h-3" /> 密码
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={cn(
                    "w-full bg-white/5 border border-white/10 p-4 outline-none focus:border-current/30 transition-colors",
                    theme.styles.borderRadius,
                    "text-sm font-bold"
                  )}
                  minLength={6}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading || !username || !password}
                className={cn(
                  "w-full py-5 flex items-center justify-center gap-3 font-black uppercase tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100",
                  theme.colors.accent,
                  theme.id === 'hacker' ? 'text-black' : 'text-white',
                  theme.styles.buttonShape
                )}
              >
                {mode === 'login' ? <LogIn className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
                {loading ? '处理中...' : mode === 'login' ? '登录' : '注册'}
              </button>

              <div className="text-center space-y-3">
                <button
                  type="button"
                  onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}
                  className="text-xs opacity-50 hover:opacity-100 transition-opacity font-bold uppercase tracking-widest"
                >
                  {mode === 'login' ? '没有账号？立即注册' : '已有账号？立即登录'}
                </button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/10" />
                  </div>
                  <div className="relative flex justify-center text-[10px] uppercase tracking-widest">
                    <span className="px-3 bg-card text-white/30 font-bold">或</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleQuickLogin}
                  disabled={loading}
                  className="text-xs opacity-40 hover:opacity-80 transition-opacity font-bold uppercase tracking-widest disabled:opacity-20"
                >
                  快速开始（自动创建体验账号）
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
