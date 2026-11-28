'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, User, Bot, Sparkles, X, MessageSquare, Shield, Zap, Lock } from 'lucide-react';
import { useUniverse } from '@/context/UniverseContext';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { api } from '@/lib/api';

interface MessageData {
  id: string;
  text: string;
  sender: 'user' | 'system' | 'other';
  createdAt?: string | Date;
}

export function NeuralChat() {
  const { theme, currentUniverse } = useUniverse();
  const { joinedGuilds } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [activeChannel, setActiveChannel] = useState<'public' | 'guild'>('public');
  const [chatId, setChatId] = useState<string | null>(null);

  const isMember = joinedGuilds.includes(currentUniverse);

  const [publicMessages, setPublicMessages] = useState<MessageData[]>([]);
  const [guildMessages, setGuildMessages] = useState<MessageData[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Fetch neural chat messages on mount / open
  useEffect(() => {
    const fetchNeural = async () => {
      try {
        const res = await api.get<{ chatId: string; messages: MessageData[] }>('/api/neural');
        if (res.success && res.data) {
          setChatId(res.data.chatId);
          setPublicMessages(res.data.messages);
        }
      } catch (err) {
        console.error('Failed to fetch neural chat:', err);
      }
    };

    if (isOpen) {
      fetchNeural();
    }
  }, [isOpen]);

  // Set initial guild messages per universe
  useEffect(() => {
    setGuildMessages([
      {
        id: 'g-system-1',
        text: `身份验证成功。欢迎回来，${currentUniverse === 'hacker' ? '核心节点成员' : currentUniverse === 'art' ? '资深藏家' : '契约者'}。`,
        sender: 'system',
      },
      {
        id: 'g-system-2',
        text: currentUniverse === 'hacker' ? "今晚 22:00 有新的协议注入，记得同步。" :
              currentUniverse === 'art' ? "这批草图的线条感真不错，有达芬奇的味道。" :
              "团长，明天的副本还缺一个奶妈，有人来吗？",
        sender: 'other',
      },
    ]);
  }, [currentUniverse]);

  const messages = activeChannel === 'public' ? publicMessages : guildMessages;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const tempId = Date.now().toString();
    const newMessage: MessageData = {
      id: tempId,
      text: inputValue,
      sender: 'user',
    };

    if (activeChannel === 'public') {
      setPublicMessages(prev => [...prev, newMessage]);
    } else {
      setGuildMessages(prev => [...prev, newMessage]);
    }

    setInputValue('');
    setIsTyping(true);

    if (activeChannel === 'public' && chatId) {
      try {
        await api.post('/api/messages', {
          text: newMessage.text,
          sender: 'user',
          chatId,
        });
      } catch (err) {
        console.error('Failed to send message:', err);
      }
    }

    setTimeout(() => {
      const systemResponse: MessageData = {
        id: (Date.now() + 1).toString(),
        text: activeChannel === 'public' ? "同步成功。信息已广播至当前宇宙维度。" : "加密信息已存证至公会私有账本。",
        sender: 'system',
      };

      if (activeChannel === 'public') {
        setPublicMessages(prev => [...prev, systemResponse]);
      } else {
        setGuildMessages(prev => [...prev, systemResponse]);
      }
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      <motion.button
        type="button"
        aria-label={isOpen ? '关闭神经链接聊天' : '打开神经链接聊天'}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'fixed bottom-24 md:bottom-8 right-5 md:right-8 z-40 w-13 h-13 md:w-14 md:h-14 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-300 border backdrop-blur-xl group cursor-pointer',
          currentUniverse === 'hacker'
            ? 'bg-[#0d0d10]/85 border-white/15 text-white hover:border-[#2de38e]/60'
            : currentUniverse === 'art'
              ? 'bg-white/90 border-black/15 text-[#1a1a1a] hover:border-[#8c7e6a]'
              : 'bg-white/90 border-[#ff94b4]/40 text-[#d83f79] hover:border-[#ff6b9d]',
        )}
      >
        {isOpen ? <X className="w-6 h-6" /> : (
          <div className="relative">
            <MessageSquare className="w-6 h-6" />
            <span className={cn(
              "absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-black animate-pulse",
              theme.colors.accent
            )} />
          </div>
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={cn(
              'fixed bottom-28 right-5 md:right-8 z-[110] w-[340px] sm:w-[360px] h-[500px] flex flex-col overflow-hidden border shadow-2xl rounded-3xl backdrop-blur-2xl px-2',
              currentUniverse === 'hacker'
                ? 'bg-[#0d0e13]/96 border-white/15 text-white'
                : currentUniverse === 'art'
                  ? 'bg-[#fbf9f5]/98 border-black/15 text-[#1a1a1a]'
                  : 'bg-[#fff7fa]/98 border-[#f472b6]/45 text-[#831843]',
            )}
          >
            <div className="flex border-b border-white/5">
              <button
                onClick={() => setActiveChannel('public')}
                className={cn(
                  "flex-1 py-4 text-[10px] font-black uppercase tracking-widest transition-all relative overflow-hidden",
                  activeChannel === 'public' ? "opacity-100" : "opacity-30 hover:opacity-50"
                )}
              >
                公共波段
                {activeChannel === 'public' && (
                  <motion.div layoutId="activeTab" className={cn("absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5", theme.id === 'hacker' ? "bg-[#2de38e]" : "bg-current")} />
                )}
              </button>
              <button
                onClick={() => setActiveChannel('guild')}
                className={cn(
                  "flex-1 py-4 text-[10px] font-black uppercase tracking-widest transition-all relative overflow-hidden",
                  activeChannel === 'guild' ? "opacity-100" : "opacity-30 hover:opacity-50"
                )}
              >
                {theme.id === 'hacker' ? '极客节点' : theme.id === 'art' ? '艺术沙龙' : '契约公会'}
                {activeChannel === 'guild' && (
                  <motion.div layoutId="activeTab" className={cn("absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5", theme.id === 'hacker' ? "bg-[#2de38e]" : "bg-current")} />
                )}
              </button>
            </div>

            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-1.5 h-1.5 rounded-full animate-pulse",
                  activeChannel === 'public' ? "bg-blue-400" : theme.colors.accent
                )} />
                <h3 className="text-xs font-bold tracking-tight opacity-50 uppercase">
                  {activeChannel === 'public' ? 'Global Link' : 'Universe Link'}
                </h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg hover:bg-white/5 transition-opacity opacity-40 hover:opacity-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide"
            >
              {messages.map((msg, idx) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex flex-col max-w-[85%]",
                    msg.sender === 'user' ? "ml-auto items-end" : "items-start"
                  )}
                >
                  <div className={cn(
                    "px-4 py-3 rounded-2xl text-xs leading-relaxed",
                    msg.sender === 'user'
                      ? cn(theme.colors.primary, "rounded-tr-none")
                      : "bg-white/5 border border-white/5 rounded-tl-none"
                  )}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 text-[10px] opacity-40 italic ml-1">
                  正在输入...
                </div>
              )}
            </div>

            <div className="p-6">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="发送消息..."
                  className={cn(
                    'w-full border rounded-2xl py-3.5 pl-5 pr-14 text-xs focus:outline-none transition-all',
                    currentUniverse === 'hacker'
                      ? 'bg-white/[0.06] border-white/10 focus:bg-white/10 text-white placeholder:text-white/40'
                      : 'bg-black/[0.04] border-black/10 focus:bg-black/[0.06] placeholder:opacity-50',
                  )}
                />
                <button
                  type="button"
                  aria-label="发送消息"
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className={cn(
                    "absolute right-2 p-2.5 rounded-xl transition-opacity",
                    inputValue.trim() ? "opacity-100" : "opacity-20 pointer-events-none"
                  )}
                >
                  <Send className={cn("w-4 h-4", theme.colors.accent.replace('bg-', 'text-'))} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
}
