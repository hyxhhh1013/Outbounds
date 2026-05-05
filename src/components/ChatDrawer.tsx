'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { X, Search, MessageCircle, ChevronLeft, User } from 'lucide-react';
import { ChatList, ChatMessages, ChatInput } from './chat';
import { api } from '@/lib/api';
import { Chat, Message } from '@/types';
import { useChats, useMessages } from '@/hooks';

interface SearchUser {
  id: string;
  username: string;
  avatar: string | null;
}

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

  const { chats, refetch: refetchChats, createChat } = useChats();
  const { messages, refetch: refetchMessages, sendMessage } = useMessages(activeChatId);

  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchUser[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Refetch chats when the drawer opens
  useEffect(() => {
    if (isOpen) refetchChats();
  }, [isOpen, refetchChats]);

  // Focus input when a chat is selected
  useEffect(() => {
    if (activeChatId && isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [activeChatId, isOpen]);

  const handleSendMessage = async (textOverride?: string) => {
    const textToSend = textOverride || inputValue;
    if (!textToSend.trim() || !activeChatId || isSending) return;

    setIsSending(true);
    try {
      const result = await sendMessage({
        text: textToSend,
        sender: 'user',
        chatId: activeChatId,
      });
      if (result.success) {
        if (!textOverride) setInputValue('');
        refetchMessages();
        refetchChats();
      }
    } catch (err) {
      console.error('Failed to send message:', err);
    } finally {
      setIsSending(false);
    }
  };

  // Search users
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await api.get<SearchUser[]>(`/api/users/search?q=${encodeURIComponent(searchQuery)}`);
        if (res.success && res.data) {
          setSearchResults(res.data.filter(u => !chats.find(c => c.name === u.username)));
        }
      } catch (err) {
        console.error('Failed to search users:', err);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, chats]);

  // Initiate chat with searched user
  const handleStartChatWithUser = async (searchUser: SearchUser) => {
    setSearchQuery('');
    setSearchResults([]);

    let existingChat = chats.find(c => c.name === searchUser.username);

    if (existingChat) {
      setActiveChatId(existingChat.id);
    } else {
      try {
        const res = await createChat({
          name: searchUser.username,
          avatar: searchUser.avatar || searchUser.username[0],
          online: true,
        });
        if (res.success && res.data) {
          setActiveChatId(res.data.id);
        }
      } catch (err) {
        console.error('Failed to create chat:', err);
      }
    }
  };

  // External chat initiation (from DetailModal contact button)
  useEffect(() => {
    if (isOpen && activeChatUser) {
      const handleExternalInitiation = async () => {
        let targetChatId: string | null = null;

        // Check if a chat with this user already exists in state
        let existingChat = chats.find(c => c.name === activeChatUser);

        if (existingChat) {
          targetChatId = existingChat.id;
        } else {
          // Fallback: fetch directly from API for fresh data
          try {
            const res = await api.get<Chat[]>('/api/chats');
            if (res.success && res.data) {
              const foundChat = res.data.find((c) => c.name === activeChatUser);
              if (foundChat) {
                targetChatId = foundChat.id;
                await refetchChats(); // sync the hook state
              }
            }
          } catch (err) {
            console.error('Failed to sync chats:', err);
          }
        }

        // If no existing chat found, create a new one
        if (!targetChatId) {
          try {
            const res = await createChat({
              name: activeChatUser,
              avatar: activeChatUser[0],
              online: true
            });
            if (res.success && res.data) {
              targetChatId = res.data.id;
            }
          } catch (err) {
            console.error('Failed to create chat:', err);
          }
        }

        // Switch to the target chat and optionally send the initial message
        if (targetChatId) {
          setActiveChatId(targetChatId);

          if (initialChatMessage) {
            setTimeout(async () => {
              try {
                setIsSending(true);
                const result = await sendMessage({
                  text: initialChatMessage,
                  sender: 'user',
                  chatId: targetChatId!,
                });
                if (result.success) {
                  await refetchMessages();
                  await refetchChats();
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    setSearchQuery('');
    setSearchResults([]);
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
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="搜索联系人..."
                      className={cn(
                        "w-full bg-white/5 border border-white/10 pl-12 pr-4 py-3 outline-none focus:border-current/30 transition-colors",
                        theme.styles.borderRadius,
                        "text-sm"
                      )}
                    />
                  </div>

                  {/* Search results */}
                  {searchQuery.trim() && (
                    <div className="mt-2 max-h-48 overflow-y-auto space-y-1">
                      {isSearching ? (
                        <div className="p-3 text-center text-[10px] opacity-40 font-bold uppercase tracking-widest">
                          搜索中...
                        </div>
                      ) : searchResults.length > 0 ? (
                        searchResults.map(user => (
                          <button
                            key={user.id}
                            onClick={() => handleStartChatWithUser(user)}
                            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors"
                          >
                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold">
                              {user.avatar || user.username[0]}
                            </div>
                            <span className="text-sm font-bold">@{user.username}</span>
                          </button>
                        ))
                      ) : (
                        <div className="p-3 text-center text-[10px] opacity-30 font-bold uppercase tracking-widest">
                          未找到用户
                        </div>
                      )}
                    </div>
                  )}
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
