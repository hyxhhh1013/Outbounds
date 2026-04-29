'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { X, Search, MessageCircle, ChevronLeft } from 'lucide-react';
import { ChatList, ChatMessages, ChatInput } from './chat';
import { api } from '@/lib/api';
import { Chat, Message } from '@/types';

interface ChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ChatDrawer({ isOpen, onClose }: ChatDrawerProps) {
  const { theme } = useUniverse();
  const {
    activeChatUser, setActiveChatUser,
    activeChatId, setActiveChatId,
    initialChatMessage, setInitialChatMessage
  } = useApp();

  const [chats, setChats] = useState<Chat[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const fetchChats = async () => {
    try {
      const res = await api.get<Chat[]>('/api/chats');
      if (res.success && res.data) setChats(res.data);
    } catch (err) {
      console.error('Failed to fetch chats:', err);
    }
  };

  useEffect(() => {
    if (isOpen) fetchChats();
  }, [isOpen]);

  useEffect(() => {
    if (activeChatId && isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [activeChatId, isOpen]);

  const fetchMessages = async () => {
    if (!activeChatId) return;
    try {
      const res = await api.get<Message[]>(`/api/messages?chatId=${activeChatId}`);
      if (res.success && res.data) setMessages(res.data);
    } catch (err) {
      console.error('Failed to fetch messages:', err);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, [activeChatId]);

  const sendMessageToChat = async (chatId: string, text: string) => {
    return api.post<Message>('/api/messages', {
      text,
      sender: 'user',
      chatId,
    });
  };

  const handleSendMessage = async (textOverride?: string) => {
    const textToSend = textOverride || inputValue;
    if (!textToSend.trim() || !activeChatId || isSending) return;

    setIsSending(true);
    try {
      const result = await sendMessageToChat(activeChatId, textToSend);
      if (result.success) {
        if (!textOverride) setInputValue('');
        fetchMessages();
        fetchChats();
      }
    } catch (err) {
      console.error('Failed to send message:', err);
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    if (isOpen && activeChatUser) {
      const handleExternalInitiation = async () => {
        let targetChatId: string | null = null;

        let existingChat = chats.find(c => c.name === activeChatUser);

        if (existingChat) {
          targetChatId = existingChat.id;
        } else {
          try {
            const res = await api.get<Chat[]>('/api/chats');
            if (res.success && res.data) {
              setChats(res.data);
              const foundChat = res.data.find((c) => c.name === activeChatUser);
              if (foundChat) {
                targetChatId = foundChat.id;
              }
            }
          } catch (err) {
            console.error('Failed to sync chats:', err);
          }
        }

        if (!targetChatId) {
          try {
            const res = await api.post<Chat>('/api/chats', {
              name: activeChatUser,
              avatar: activeChatUser[0],
              online: true
            });
            if (res.success && res.data) {
              targetChatId = res.data.id;
              await fetchChats();
            }
          } catch (err) {
            console.error('Failed to create chat:', err);
          }
        }

        if (targetChatId) {
          setActiveChatId(targetChatId);

          if (initialChatMessage) {
            setTimeout(async () => {
              try {
                setIsSending(true);
                const result = await sendMessageToChat(targetChatId!, initialChatMessage);
                if (result.success) {
                  await fetchMessages();
                  await fetchChats();
                }
              } catch (err) {
                console.error('Failed to send initial private message:', err);
              } finally {
                setInitialChatMessage(null);
                setIsSending(false);
              }
            }, 300);
          }
        }
      };

      handleExternalInitiation();
    }
  }, [isOpen, activeChatUser]);

  const activeChatData = chats.find(c => c.id === activeChatId);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (messages.length > 0) {
      scrollToBottom();
    }
  }, [messages]);

  const handleClose = () => {
    setActiveChatId(null);
    setActiveChatUser(null);
    onClose();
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
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={cn(
              "absolute right-0 top-0 bottom-0 w-full max-w-md border-l",
              theme.colors.card,
              theme.colors.foreground,
              theme.colors.border,
              "flex flex-col shadow-2xl"
            )}
          >
            <div className="p-6 border-b border-current/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {activeChatId ? (
                  <button
                    onClick={() => setActiveChatId(null)}
                    className="p-2 -ml-2 hover:bg-white/5 rounded-lg transition-colors group"
                  >
                    <ChevronLeft className="w-6 h-6 opacity-60 group-hover:opacity-100 pointer-events-none" />
                  </button>
                ) : (
                  <MessageCircle className={cn("w-6 h-6", theme.colors.accent.split(' ')[0])} />
                )}
                <h3 className="text-xl font-black uppercase tracking-tighter italic">
                  {activeChatId ? `@${activeChatData?.name}` : '消息'}
                </h3>
              </div>
              <button
                onClick={handleClose}
                className="p-2 hover:bg-white/5 rounded-full transition-colors"
              >
                <X className="w-6 h-6 opacity-40 pointer-events-none" />
              </button>
            </div>

            {!activeChatId ? (
              <>
                <div className="p-6">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-30" />
                    <input
                      type="text"
                      placeholder="搜索联系人..."
                      className={cn(
                        "w-full bg-white/5 border border-white/10 pl-12 pr-4 py-3 outline-none focus:border-current/30 transition-colors",
                        theme.styles.borderRadius,
                        "text-sm"
                      )}
                    />
                  </div>
                </div>

                <ChatList
                  chats={chats}
                  activeChatId={activeChatId}
                  onSelectChat={setActiveChatId}
                />
              </>
            ) : (
              <ChatMessages
                messages={messages}
                messagesEndRef={messagesEndRef}
              />
            )}

            {activeChatId ? (
              <ChatInput
                value={inputValue}
                onChange={setInputValue}
                onSend={() => handleSendMessage()}
                isSending={isSending}
                inputRef={inputRef}
              />
            ) : (
              <div className="p-8 text-center opacity-20 border-t border-current/10">
                <p className="text-[10px] font-black uppercase tracking-widest">选择一个会话开始聊天</p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
