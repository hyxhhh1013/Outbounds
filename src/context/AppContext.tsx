'use client';

import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from 'react';
import { UniverseType } from '@/constants/themes';
import { api, withBasePath } from '@/lib/api';

export interface UserData {
  id: string;
  username: string;
  email: string;
  avatar: string | null;
  coins: number;
  privacySettings: string | null;
  createdAt: string;
}

interface AppContextType {
  user: UserData | null;
  setUser: (user: UserData | null) => void;
  activeChatUser: string | null;
  setActiveChatUser: (user: string | null) => void;
  activeChatId: string | null;
  setActiveChatId: (id: string | null) => void;
  initialChatMessage: string | null;
  setInitialChatMessage: (msg: string | null) => void;
  joinedGuilds: UniverseType[];
  joinGuild: (universe: UniverseType) => void;
  leaveGuild: (universe: UniverseType) => void;
  cardsVersion: number;
  refreshCards: () => void;
  reloadUser: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null);
  const [activeChatUser, setActiveChatUser] = useState<string | null>(null);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [initialChatMessage, setInitialChatMessage] = useState<string | null>(null);
  const [joinedGuilds, setJoinedGuilds] = useState<UniverseType[]>([]);
  const [cardsVersion, setCardsVersion] = useState(0);

  const refreshCards = useCallback(() => {
    setCardsVersion(v => v + 1);
  }, []);

  const reloadUser = useCallback(async () => {
    if (typeof window === 'undefined') return;
    const stored = localStorage.getItem('outbounds_auth');
    if (!stored) return;
    try {
      const { userId } = JSON.parse(stored);
      const res = await fetch(withBasePath('/api/auth/me'), {
        headers: { 'x-user-id': userId },
      });
      const result = await res.json();
      if (result.success && result.data) {
        setUser(result.data);
      }
    } catch {
      // ignore
    }
  }, []);

  // Load saved user preferences from localStorage on mount
  useEffect(() => {
    reloadUser();

    const savedGuilds = localStorage.getItem('outbounds_guilds');
    if (savedGuilds) {
      try {
        const parsed = JSON.parse(savedGuilds) as UniverseType[];
        setJoinedGuilds(parsed);
      } catch {
        // ignore
      }
    }
  }, [reloadUser]);

  const joinGuild = useCallback(async (universe: UniverseType) => {
    setJoinedGuilds(prev => {
      if (prev.includes(universe)) return prev;
      const updated = [...prev, universe];
      localStorage.setItem('outbounds_guilds', JSON.stringify(updated));
      return updated;
    });

    // Persist to backend if logged in
    if (user) {
      try {
        await api.post('/api/guilds/join', { userId: user.id, universeId: universe });
      } catch {
        // fail silently
      }
    }
  }, [user]);

  const leaveGuild = useCallback((universe: UniverseType) => {
    setJoinedGuilds(prev => {
      const updated = prev.filter(g => g !== universe);
      localStorage.setItem('outbounds_guilds', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Sync guilds from backend when user logs in
  useEffect(() => {
    if (!user) return;
    const fetchGuilds = async () => {
      try {
        const res = await api.get<any[]>(`/api/guilds/mine?userId=${user.id}`);
        if (res.success && res.data) {
          const universeIds = res.data.map((g: any) => g.universeId).filter(Boolean) as UniverseType[];
          setJoinedGuilds(prev => {
            const merged = [...new Set([...prev, ...universeIds])];
            localStorage.setItem('outbounds_guilds', JSON.stringify(merged));
            return merged;
          });
        }
      } catch {
        // fail silently
      }
    };
    fetchGuilds();
  }, [user]);

  const value = useMemo(() => ({
    user,
    setUser,
    activeChatUser,
    setActiveChatUser,
    activeChatId,
    setActiveChatId,
    initialChatMessage,
    setInitialChatMessage,
    joinedGuilds,
    joinGuild,
    leaveGuild,
    cardsVersion,
    refreshCards,
    reloadUser,
  }), [user, activeChatUser, activeChatId, initialChatMessage, joinedGuilds, joinGuild, leaveGuild, cardsVersion, refreshCards, reloadUser]);

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
