'use client';

import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { UniverseType } from '@/constants/themes';

interface AppContextType {
  activeChatUser: string | null;
  setActiveChatUser: (user: string | null) => void;
  activeChatId: string | null;
  setActiveChatId: (id: string | null) => void;
  initialChatMessage: string | null;
  setInitialChatMessage: (msg: string | null) => void;
  joinedGuilds: UniverseType[];
  joinGuild: (universe: UniverseType) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [activeChatUser, setActiveChatUser] = useState<string | null>(null);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [initialChatMessage, setInitialChatMessage] = useState<string | null>(null);
  const [joinedGuilds, setJoinedGuilds] = useState<UniverseType[]>([]);

  const joinGuild = useCallback((universe: UniverseType) => {
    setJoinedGuilds(prev => {
      if (prev.includes(universe)) return prev;
      return [...prev, universe];
    });
  }, []);

  const value = useMemo(() => ({
    activeChatUser,
    setActiveChatUser,
    activeChatId,
    setActiveChatId,
    initialChatMessage,
    setInitialChatMessage,
    joinedGuilds,
    joinGuild,
  }), [activeChatUser, activeChatId, initialChatMessage, joinedGuilds, joinGuild]);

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
