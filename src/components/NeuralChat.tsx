'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, X, MessageSquare, Shield, Lock, Languages, MessageCircleHeart, BookOpenText } from 'lucide-react';
import { useUniverse } from '@/context/UniverseContext';
import { useApp, NeuralActionMode } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { api } from '@/lib/api';
import { Card } from '@/types';

interface MessageData {
  id: string;
  text: string;
  sender: 'user' | 'system' | 'other';
  createdAt?: string | Date;
}

const UNIVERSE_CN: Record<'hacker' | 'art' | 'acg', string> = {
  hacker: '极客',
  art: '艺术',
  acg: '二次元',
};

export function NeuralChat() {
  const { theme, currentUniverse } = useUniverse();
  const {
    joinedGuilds,
    homeUniverse,
    activeCard,
    neuralTrigger,
    recordAiTranslation,
  } = useApp();

  const [isOpen, setIsOpen] = useState(false);
  const [activeChannel, setActiveChannel] = useState<'public' | 'guild'>('public');
  const [chatId, setChatId] = useState<string | null>(null);

  const isMember = joinedGuilds.includes(currentUniverse);

  const [publicMessages, setPublicMessages] = useState<MessageData[]>([]);
  const [guildMessages, setGuildMessages] = useState<MessageData[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastHandledNonce = useRef<number>(0);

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

    if (isOpen && publicMessages.length === 0) {
      fetchNeural();
    }
  }, [isOpen, publicMessages.length]);

  useEffect(() => {
    setGuildMessages([
      {
        id: 'g-system-1',
        text: `身份验证成功。欢迎回来，${
          currentUniverse === 'hacker' ? '核心节点成员' : currentUniverse === 'art' ? '资深藏家' : '契约者'
        }。`,
        sender: 'system',
      },
      {
        id: 'g-system-2',
        text:
          currentUniverse === 'hacker'
            ? '今晚 22:00 有新的协议注入，记得同步。'
            : currentUniverse === 'art'
              ? '这批草图的线条感真不错，光影层次极克制。'
              : '团长，明天的跨界企划副本还缺一名美术支援！',
        sender: 'other',
      },
    ]);
  }, [currentUniverse]);

  const messages = activeChannel === 'public' ? publicMessages : guildMessages;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isTyping]);

  const askNeuralAi = useCallback(
    async (userText: string, mode: NeuralActionMode = 'chat', targetCard?: Card | null) => {
      const cardCtx = targetCard ?? activeCard;
      const userMsg: MessageData = {
        id: `u-${Date.now()}`,
        text: userText,
        sender: 'user',
      };

      if (activeChannel === 'public') {
        setPublicMessages((prev) => [...prev, userMsg]);
      } else {
        setGuildMessages((prev) => [...prev, userMsg]);
      }

      setIsTyping(true);

      // Persist user message to public neural stream when available (fire & forget)
      if (activeChannel === 'public' && chatId && mode === 'chat') {
        api.post('/api/messages', { text: userText, sender: 'user', chatId }).catch(() => {});
      }

      try {
        const res = await api.post<{ reply: string; model: string }>('/api/neural/chat', {
          message: userText,
          currentUniverse,
          homeUniverse,
          mode,
          card: cardCtx
            ? {
                id: cardCtx.id,
                title: cardCtx.title,
                type: cardCtx.type,
                universeId: cardCtx.universeId,
                preview: cardCtx.preview,
                content: cardCtx.content,
                author: cardCtx.author,
              }
            : null,
        });

        const replyText =
          res.success && res.data?.reply
            ? res.data.reply
            : '神经信号轻微抖动，请稍后再试一次。';

        const aiMsg: MessageData = {
          id: `ai-${Date.now()}`,
          text: replyText,
          sender: 'system',
        };

        if (activeChannel === 'public') {
          setPublicMessages((prev) => [...prev, aiMsg]);
        } else {
          setGuildMessages((prev) => [...prev, aiMsg]);
        }

        if (mode === 'translate' || mode === 'icebreaker' || mode === 'slang') {
          const isForeign = (cardCtx?.universeId || currentUniverse) !== homeUniverse;
          recordAiTranslation(isForeign);
        }
      } catch {
        const errMsg: MessageData = {
          id: `err-${Date.now()}`,
          text: '神经链接响应超时，请稍后再试。',
          sender: 'system',
        };
        if (activeChannel === 'public') {
          setPublicMessages((prev) => [...prev, errMsg]);
        } else {
          setGuildMessages((prev) => [...prev, errMsg]);
        }
      } finally {
        setIsTyping(false);
      }
    },
    [activeCard, activeChannel, chatId, currentUniverse, homeUniverse, recordAiTranslation],
  );

  // React to external AI translate / icebreaker triggers (e.g. from DetailModal or CardStack)
  useEffect(() => {
    if (!neuralTrigger || neuralTrigger.nonce === lastHandledNonce.current) return;
    lastHandledNonce.current = neuralTrigger.nonce;
    setIsOpen(true);
    setActiveChannel('public');

    const card = neuralTrigger.card ?? activeCard;
    const title = card?.title || '当前卡片';
    const prompt =
      neuralTrigger.mode === 'translate'
        ? `请用我熟悉的「${UNIVERSE_CN[homeUniverse]}」视角，帮我跨界翻译《${title}》的核心看点。`
        : neuralTrigger.mode === 'icebreaker'
          ? `围绕《${title}》，帮我生成 2 条给作者 @${card?.author || '创作者'} 的不尴尬跨界破冰开场白。`
          : `帮我拆解当前「${UNIVERSE_CN[currentUniverse]}」宇宙里外圈人容易看不懂的 3 个黑话。`;

    askNeuralAi(prompt, neuralTrigger.mode, card);
  }, [neuralTrigger, activeCard, askNeuralAi, currentUniverse, homeUniverse]);

  const handleSend = async () => {
    const trimmed = inputValue.trim();
    if (!trimmed || isTyping) return;
    setInputValue('');
    await askNeuralAi(trimmed, 'chat', activeCard);
  };

  return (
    <>
      <motion.button
        type="button"
        aria-label={isOpen ? '关闭 AI 跨界神经链接' : '打开 AI 跨界神经链接'}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'fixed bottom-24 md:bottom-8 right-5 md:right-8 z-40 w-13 h-13 md:w-14 md:h-14 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-300 border backdrop-blur-xl group cursor-pointer',
          currentUniverse === 'hacker'
            ? 'bg-[#0d0d10]/90 border-white/15 text-white hover:border-[#2de38e]/60'
            : currentUniverse === 'art'
              ? 'bg-white/95 border-black/15 text-[#1a1a1a] hover:border-[#8c7e6a]'
              : 'bg-white/95 border-[#f472b6]/45 text-[#831843] hover:border-[#ec4899]',
        )}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <div className="relative">
            <MessageSquare className="w-6 h-6" />
            <span
              className={cn(
                'absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-black animate-pulse',
                theme.colors.accent,
              )}
            />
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
              'fixed bottom-28 right-5 md:right-8 z-[115] w-[340px] sm:w-[385px] h-[540px] flex flex-col overflow-hidden border shadow-2xl rounded-3xl backdrop-blur-2xl px-2',
              currentUniverse === 'hacker'
                ? 'bg-[#0d0e13]/97 border-white/15 text-white'
                : currentUniverse === 'art'
                  ? 'bg-[#fbf9f5]/98 border-black/15 text-[#1a1a1a]'
                  : 'bg-[#fff7fa]/98 border-[#f472b6]/45 text-[#831843]',
            )}
          >
            {/* 顶部频道切换 */}
            <div className="flex border-b border-current/10">
              <button
                type="button"
                onClick={() => setActiveChannel('public')}
                className={cn(
                  'flex-1 py-3.5 text-[11px] font-bold tracking-wider transition-all relative cursor-pointer',
                  activeChannel === 'public' ? 'opacity-100' : 'opacity-45 hover:opacity-75',
                )}
              >
                AI 跨界翻译官
                {activeChannel === 'public' && (
                  <motion.div layoutId="neuralTab" className={cn('absolute bottom-0 inset-x-6 h-0.5', theme.colors.accent)} />
                )}
              </button>
              <button
                type="button"
                onClick={() => setActiveChannel('guild')}
                className={cn(
                  'flex-1 py-3.5 text-[11px] font-bold tracking-wider transition-all relative flex items-center justify-center gap-1 cursor-pointer',
                  activeChannel === 'guild' ? 'opacity-100' : 'opacity-45 hover:opacity-75',
                )}
              >
                <Shield className="w-3 h-3" />
                <span>公会频道</span>
                {!isMember && <Lock className="w-2.5 h-2.5 opacity-60" />}
                {activeChannel === 'guild' && (
                  <motion.div layoutId="neuralTab" className={cn('absolute bottom-0 inset-x-6 h-0.5', theme.colors.accent)} />
                )}
              </button>
            </div>

            {/* 当前挂载卡片上下文 & 一键跨界快捷动作 */}
            {activeChannel === 'public' && (
              <div className="px-3 pt-3 pb-2 border-b border-current/8 space-y-2">
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono opacity-75">
                  <span className="truncate">
                    {activeCard ? `当前挂载：《${activeCard.title}》` : `母宇宙：${UNIVERSE_CN[homeUniverse]} → ${UNIVERSE_CN[currentUniverse]}`}
                  </span>
                  <span className="shrink-0 px-1.5 py-0.5 rounded bg-current/8">GLM-4</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    disabled={isTyping}
                    onClick={() =>
                      askNeuralAi(
                        `请用我熟悉的「${UNIVERSE_CN[homeUniverse]}」视角，帮我跨界翻译《${activeCard?.title || '当前卡片'}》的核心看点。`,
                        'translate',
                        activeCard,
                      )
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold border border-current/15 bg-current/[0.04] hover:bg-current/10 transition-colors cursor-pointer disabled:opacity-40"
                  >
                    <Languages className="w-3 h-3" />
                    <span>{UNIVERSE_CN[homeUniverse]}视角翻译</span>
                  </button>
                  <button
                    type="button"
                    disabled={isTyping}
                    onClick={() =>
                      askNeuralAi(
                        `围绕《${activeCard?.title || '当前卡片'}》，帮我生成 2 条给作者 @${activeCard?.author || '创作者'} 的不尴尬跨界破冰开场白。`,
                        'icebreaker',
                        activeCard,
                      )
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold border border-current/15 bg-current/[0.04] hover:bg-current/10 transition-colors cursor-pointer disabled:opacity-40"
                  >
                    <MessageCircleHeart className="w-3 h-3" />
                    <span>破冰开场白</span>
                  </button>
                  <button
                    type="button"
                    disabled={isTyping}
                    onClick={() =>
                      askNeuralAi(
                        `帮我拆解当前「${UNIVERSE_CN[currentUniverse]}」宇宙里外圈人最容易看不懂的 3 个黑话。`,
                        'slang',
                        activeCard,
                      )
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold border border-current/15 bg-current/[0.04] hover:bg-current/10 transition-colors cursor-pointer disabled:opacity-40"
                  >
                    <BookOpenText className="w-3 h-3" />
                    <span>圈层黑话</span>
                  </button>
                </div>
              </div>
            )}

            {/* 消息流 */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 py-3 space-y-3 custom-scrollbar">
              {activeChannel === 'guild' && !isMember ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 opacity-70">
                  <Lock className="w-8 h-8 mb-3 opacity-50" />
                  <p className="text-xs font-bold mb-1">尚未加入当前宇宙公会</p>
                  <p className="text-[11px] opacity-70">解锁任意一张卡片后即可加入本宇宙私有频道</p>
                </div>
              ) : (
                <>
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={cn('flex flex-col', msg.sender === 'user' ? 'items-end' : 'items-start')}
                    >
                      <div
                        className={cn(
                          'max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap',
                          msg.sender === 'user'
                            ? cn(theme.colors.accent, currentUniverse === 'hacker' ? 'text-black font-semibold' : 'text-white')
                            : 'bg-current/[0.06] border border-current/10',
                        )}
                      >
                        {msg.sender === 'system' && (
                          <div className="flex items-center gap-1 text-[9px] font-mono uppercase tracking-wider opacity-60 mb-1">
                            <Sparkles className="w-2.5 h-2.5" />
                            <span>NEURAL TRANSLATOR</span>
                          </div>
                        )}
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex items-center gap-2 text-[11px] font-mono opacity-65 px-2">
                      <Sparkles className="w-3.5 h-3.5 animate-spin" />
                      <span>正在跨越维度翻译语义...</span>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* 底部输入框 */}
            <div className="p-3 border-t border-current/10">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="问问 AI 这张卡片，或输入任何跨界疑问..."
                  className={cn(
                    'w-full border rounded-2xl py-3 pl-4 pr-12 text-xs focus:outline-none transition-all',
                    currentUniverse === 'hacker'
                      ? 'bg-white/[0.06] border-white/12 focus:bg-white/10 text-white placeholder:text-white/45'
                      : 'bg-black/[0.04] border-black/12 focus:bg-black/[0.07] placeholder:opacity-55',
                  )}
                />
                <button
                  type="button"
                  aria-label="发送消息"
                  onClick={handleSend}
                  disabled={!inputValue.trim() || isTyping}
                  className={cn(
                    'absolute right-2 p-2 rounded-xl transition-opacity cursor-pointer',
                    inputValue.trim() && !isTyping ? 'opacity-100' : 'opacity-25 pointer-events-none',
                  )}
                >
                  <Send className={cn('w-4 h-4', theme.colors.accent.replace('bg-', 'text-'))} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
