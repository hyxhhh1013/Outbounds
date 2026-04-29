'use client';

import { useState, useEffect, useCallback } from 'react';
import { api } from '@/lib/api';
import { Chat, Message, ApiResponse } from '@/types';

interface UseChatsReturn {
  chats: Chat[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  createChat: (data: CreateChatData) => Promise<ApiResponse<Chat>>;
}

interface CreateChatData {
  name: string;
  avatar?: string | null;
  online?: boolean;
}

export function useChats(): UseChatsReturn {
  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchChats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get<Chat[]>('/api/chats');
      if (response.success && response.data) {
        setChats(response.data);
      } else {
        setError(response.error || 'Failed to fetch chats');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, []);

  const createChat = useCallback(async (data: CreateChatData): Promise<ApiResponse<Chat>> => {
    try {
      const response = await api.post<Chat>('/api/chats', data);
      if (response.success && response.data) {
        setChats(prev => [response.data!, ...prev]);
      }
      return response;
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : 'Failed to create chat',
      };
    }
  }, []);

  useEffect(() => {
    fetchChats();
  }, [fetchChats]);

  return { chats, loading, error, refetch: fetchChats, createChat };
}

interface UseMessagesReturn {
  messages: Message[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  sendMessage: (data: SendMessageData) => Promise<ApiResponse<Message>>;
}

interface SendMessageData {
  text: string;
  sender: string;
  chatId: string;
}

export function useMessages(chatId: string | null): UseMessagesReturn {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMessages = useCallback(async () => {
    if (!chatId) {
      setMessages([]);
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      const response = await api.get<Message[]>(`/api/messages?chatId=${chatId}`);
      if (response.success && response.data) {
        setMessages(response.data);
      } else {
        setError(response.error || 'Failed to fetch messages');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [chatId]);

  const sendMessage = useCallback(async (data: SendMessageData): Promise<ApiResponse<Message>> => {
    try {
      const response = await api.post<Message>('/api/messages', data);
      if (response.success && response.data) {
        setMessages(prev => [...prev, response.data!]);
      }
      return response;
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : 'Failed to send message',
      };
    }
  }, []);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  return { messages, loading, error, refetch: fetchMessages, sendMessage };
}
