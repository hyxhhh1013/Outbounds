'use client';

import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from 'react';
import { UniverseType } from '@/constants/themes';
import { Card } from '@/types';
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

export type NeuralActionMode = 'translate' | 'icebreaker' | 'slang' | 'chat';

export interface NeuralTrigger {
  mode: NeuralActionMode;
  card?: Card | null;
  nonce: number;
}

export interface EnergyToast {
  delta: number;
  reason: string;
  nonce: number;
}

interface PassportPersist {
  homeUniverse: UniverseType;
  warpEnergy: number;
  warpsCount: number;
  aiTranslationsCount: number;
  explorationStats: Record<UniverseType, number>;
  unlockedCardIds: string[];
}

const PASSPORT_STORAGE_KEY = 'outbounds_passport_v2';

const DEFAULT_PASSPORT: PassportPersist = {
  homeUniverse: 'hacker',
  warpEnergy: 40,
  warpsCount: 0,
  aiTranslationsCount: 0,
  explorationStats: { hacker: 1, art: 0, acg: 0 },
  unlockedCardIds: [],
};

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

  // v2.0 Cross-Universe Passport & Warp Energy Loop
  homeUniverse: UniverseType;
  setHomeUniverse: (u: UniverseType) => void;
  warpEnergy: number;
  warpsCount: number;
  aiTranslationsCount: number;
  explorationStats: Record<UniverseType, number>;
  sameUniverseStreak: number;
  unlockedCardIds: string[];
  activeCard: Card | null;
  setActiveCard: (card: Card | null) => void;
  neuralTrigger: NeuralTrigger | null;
  triggerNeural: (mode: NeuralActionMode, card?: Card | null) => void;
  energyToast: EnergyToast | null;
  recordCardSwipe: (universe: UniverseType, liked: boolean) => void;
  recordUniverseWarp: (targetUniverse: UniverseType) => void;
  recordAiTranslation: (foreignUniverse: boolean) => void;
  unlockCardWithEnergy: (cardId: string, cost?: number) => boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null);
  const [activeChatUser, setActiveChatUser] = useState<string | null>(null);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [initialChatMessage, setInitialChatMessage] = useState<string | null>(null);
  const [joinedGuilds, setJoinedGuilds] = useState<UniverseType[]>([]);
  const [cardsVersion, setCardsVersion] = useState(0);

  // v2.0 Passport & AI Context
  const [passport, setPassport] = useState<PassportPersist>(DEFAULT_PASSPORT);
  const [sameUniverseStreak, setSameUniverseStreak] = useState(0);
  const [lastSwipedUniverse, setLastSwipedUniverse] = useState<UniverseType | null>(null);
  const [activeCard, setActiveCard] = useState<Card | null>(null);
  const [neuralTrigger, setNeuralTrigger] = useState<NeuralTrigger | null>(null);
  const [energyToast, setEnergyToast] = useState<EnergyToast | null>(null);

  const persistPassport = useCallback((next: PassportPersist) => {
    try {
      localStorage.setItem(PASSPORT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }, []);

  const flashEnergy = useCallback((delta: number, reason: string) => {
    setEnergyToast({ delta, reason, nonce: Date.now() });
    setTimeout(() => {
      setEnergyToast((prev) => (prev && Date.now() - prev.nonce >= 2300 ? null : prev));
    }, 2400);
  }, []);

  const refreshCards = useCallback(() => {
    setCardsVersion((v) => v + 1);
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

  useEffect(() => {
    reloadUser();

    try {
      const savedGuilds = localStorage.getItem('outbounds_guilds');
      if (savedGuilds) {
        setJoinedGuilds(JSON.parse(savedGuilds) as UniverseType[]);
      }
      const savedPassport = localStorage.getItem(PASSPORT_STORAGE_KEY);
      if (savedPassport) {
        const parsed = JSON.parse(savedPassport) as Partial<PassportPersist>;
        setPassport({
          ...DEFAULT_PASSPORT,
          ...parsed,
          explorationStats: {
            ...DEFAULT_PASSPORT.explorationStats,
            ...(parsed.explorationStats || {}),
          },
          unlockedCardIds: Array.isArray(parsed.unlockedCardIds) ? parsed.unlockedCardIds : [],
        });
      }
    } catch {
      // ignore malformed storage
    }
  }, [reloadUser]);

  const setHomeUniverse = useCallback(
    (u: UniverseType) => {
      setPassport((prev) => {
        const next = { ...prev, homeUniverse: u };
        persistPassport(next);
        return next;
      });
    },
    [persistPassport],
  );

  const recordCardSwipe = useCallback(
    (universe: UniverseType, liked: boolean) => {
      setSameUniverseStreak((prev) => (lastSwipedUniverse === universe ? prev + 1 : 1));
      setLastSwipedUniverse(universe);

      setPassport((prev) => {
        const isForeign = universe !== prev.homeUniverse;
        const gain = isForeign ? (liked ? 12 : 6) : liked ? 4 : 2;
        const next: PassportPersist = {
          ...prev,
          warpEnergy: prev.warpEnergy + gain,
          explorationStats: {
            ...prev.explorationStats,
            [universe]: (prev.explorationStats[universe] || 0) + 1,
          },
        };
        persistPassport(next);
        if (isForeign && liked) {
          flashEnergy(gain, '异界共鸣奖励');
        }
        return next;
      });
    },
    [lastSwipedUniverse, persistPassport, flashEnergy],
  );

  const recordUniverseWarp = useCallback(
    (targetUniverse: UniverseType) => {
      setSameUniverseStreak(0);
      setLastSwipedUniverse(targetUniverse);

      setPassport((prev) => {
        const gain = 15;
        const next: PassportPersist = {
          ...prev,
          warpEnergy: prev.warpEnergy + gain,
          warpsCount: prev.warpsCount + 1,
          explorationStats: {
            ...prev.explorationStats,
            [targetUniverse]: (prev.explorationStats[targetUniverse] || 0) + 1,
          },
        };
        persistPassport(next);
        return next;
      });
      flashEnergy(15, '破茧跃迁成功');
    },
    [persistPassport, flashEnergy],
  );

  const recordAiTranslation = useCallback(
    (foreignUniverse: boolean) => {
      setPassport((prev) => {
        const gain = foreignUniverse ? 15 : 5;
        const next: PassportPersist = {
          ...prev,
          warpEnergy: prev.warpEnergy + gain,
          aiTranslationsCount: prev.aiTranslationsCount + 1,
        };
        persistPassport(next);
        return next;
      });
      flashEnergy(foreignUniverse ? 15 : 5, foreignUniverse ? 'AI 跨界翻译奖励' : 'AI 深度洞察');
    },
    [persistPassport, flashEnergy],
  );

  const unlockCardWithEnergy = useCallback(
    (cardId: string, cost = 20): boolean => {
      let succeeded = false;
      setPassport((prev) => {
        if (prev.unlockedCardIds.includes(cardId)) {
          succeeded = true;
          return prev;
        }
        if (prev.warpEnergy < cost) {
          succeeded = false;
          return prev;
        }
        succeeded = true;
        const next: PassportPersist = {
          ...prev,
          warpEnergy: prev.warpEnergy - cost,
          unlockedCardIds: [...prev.unlockedCardIds, cardId],
        };
        persistPassport(next);
        return next;
      });
      if (succeeded) {
        flashEnergy(-cost, '破茧能量解锁成功');
      }
      return succeeded;
    },
    [persistPassport, flashEnergy],
  );

  const triggerNeural = useCallback((mode: NeuralActionMode, card?: Card | null) => {
    if (card) setActiveCard(card);
    setNeuralTrigger({ mode, card: card ?? undefined, nonce: Date.now() });
  }, []);

  const joinGuild = useCallback(
    async (universe: UniverseType) => {
      setJoinedGuilds((prev) => {
        if (prev.includes(universe)) return prev;
        const updated = [...prev, universe];
        localStorage.setItem('outbounds_guilds', JSON.stringify(updated));
        return updated;
      });

      if (user) {
        try {
          await api.post('/api/guilds/join', { userId: user.id, universeId: universe });
        } catch {
          // fail silently
        }
      }
    },
    [user],
  );

  const leaveGuild = useCallback((universe: UniverseType) => {
    setJoinedGuilds((prev) => {
      const updated = prev.filter((g) => g !== universe);
      localStorage.setItem('outbounds_guilds', JSON.stringify(updated));
      return updated;
    });
  }, []);

  useEffect(() => {
    if (!user) return;
    const fetchGuilds = async () => {
      try {
        const res = await api.get<any[]>(`/api/guilds/mine?userId=${user.id}`);
        if (res.success && res.data) {
          const universeIds = res.data.map((g: any) => g.universeId).filter(Boolean) as UniverseType[];
          setJoinedGuilds((prev) => {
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

  const value = useMemo(
    () => ({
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
      homeUniverse: passport.homeUniverse,
      setHomeUniverse,
      warpEnergy: passport.warpEnergy,
      warpsCount: passport.warpsCount,
      aiTranslationsCount: passport.aiTranslationsCount,
      explorationStats: passport.explorationStats,
      sameUniverseStreak,
      unlockedCardIds: passport.unlockedCardIds,
      activeCard,
      setActiveCard,
      neuralTrigger,
      triggerNeural,
      energyToast,
      recordCardSwipe,
      recordUniverseWarp,
      recordAiTranslation,
      unlockCardWithEnergy,
    }),
    [
      user,
      activeChatUser,
      activeChatId,
      initialChatMessage,
      joinedGuilds,
      joinGuild,
      leaveGuild,
      cardsVersion,
      refreshCards,
      reloadUser,
      passport,
      setHomeUniverse,
      sameUniverseStreak,
      activeCard,
      neuralTrigger,
      triggerNeural,
      energyToast,
      recordCardSwipe,
      recordUniverseWarp,
      recordAiTranslation,
      unlockCardWithEnergy,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
