'use client';

import { useState, useEffect, useCallback } from 'react';
import { api } from '@/lib/api';
import { Card, ApiResponse } from '@/types';
import { UniverseType } from '@/constants/themes';

interface UseCardsReturn {
  cards: Card[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  createCard: (data: CreateCardData) => Promise<ApiResponse<Card>>;
}

interface CreateCardData {
  title: string;
  type: 'trade' | 'knowledge' | 'social';
  universeId: UniverseType;
  preview?: string;
  content?: string;
  author: string;
  price?: number | null;
  image?: string | null;
}

export function useCards(universeId?: UniverseType): UseCardsReturn {
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCards = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const url = universeId ? `/api/cards?universeId=${universeId}` : '/api/cards';
      const response = await api.get<Card[]>(url);
      if (response.success && response.data) {
        setCards(response.data);
      } else {
        setError(response.error || 'Failed to fetch cards');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [universeId]);

  const createCard = useCallback(async (data: CreateCardData): Promise<ApiResponse<Card>> => {
    try {
      const response = await api.post<Card>('/api/cards', data);
      if (response.success && response.data) {
        setCards(prev => [response.data!, ...prev]);
      }
      return response;
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : 'Failed to create card',
      };
    }
  }, []);

  useEffect(() => {
    fetchCards();
  }, [fetchCards]);

  return { cards, loading, error, refetch: fetchCards, createCard };
}
