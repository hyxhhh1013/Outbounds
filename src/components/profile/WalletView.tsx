'use client';

import { useState, useEffect } from 'react';
import { useUniverse } from '@/context/UniverseContext';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { api } from '@/lib/api';
import { getAuthUserId } from '@/constants/user';

export function WalletView() {
  const { theme } = useUniverse();
  const { user, reloadUser } = useApp();
  const [transactions, setTransactions] = useState<{ name: string; amount: string; time: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = getAuthUserId();
    if (!userId) {
      setLoading(false);
      return;
    }

    const fetchWallet = async () => {
      try {
        const res = await api.get<{ coins: number; transactions: typeof transactions }>(`/api/wallet?userId=${userId}`);
        if (res.success && res.data) {
          setTransactions(res.data.transactions);
        }
      } catch (err) {
        console.error('Failed to fetch wallet:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchWallet();
  }, []);

  const handleEarn = async () => {
    const userId = getAuthUserId();
    if (!userId) return;
    try {
      await api.post('/api/wallet/earn', { userId, amount: 100 });
      await reloadUser();
    } catch (err) {
      console.error('Failed to earn coins:', err);
    }
  };

  const balance = user?.coins ?? 2450;
  const balanceInt = Math.floor(balance);
  const balanceDec = (balance % 1).toFixed(2).slice(-2);

  if (loading) {
    return (
      <div className="py-20 text-center opacity-30">
        <p className="text-sm font-bold uppercase tracking-widest">加载中...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className={cn(
        "p-8 rounded-3xl border flex flex-col gap-4 relative overflow-hidden",
        theme.colors.primary,
        theme.colors.border
      )}>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
        <div className="flex justify-between items-center z-10">
          <span className="text-xs font-bold opacity-60 uppercase tracking-widest">当前结余 / Balance</span>
          <span className="w-6 h-6 opacity-40">⬡</span>
        </div>
        <div className="text-5xl font-black tracking-tighter z-10">
          {balanceInt.toLocaleString()}<span className="text-xl opacity-50 ml-1">.{balanceDec}</span>
        </div>
        <div className="flex gap-2 z-10 mt-4">
          <button className="flex-1 py-3 rounded-xl bg-white/10 font-bold text-sm hover:bg-white/20 transition-colors backdrop-blur-md border border-white/10">充值</button>
          <button onClick={handleEarn} className="flex-1 py-3 rounded-xl bg-white/5 font-bold text-sm hover:bg-white/10 transition-colors backdrop-blur-md border border-white/10">赚取</button>
        </div>
      </div>

      <div>
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 opacity-40">近期交易 / Transactions</h4>
        <div className="space-y-3">
          {transactions.length === 0 ? (
            <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-center opacity-40 text-xs">
              暂无交易记录
            </div>
          ) : (
            transactions.map((tx, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                <div>
                  <p className="font-bold text-sm">{tx.name}</p>
                  <p className="text-[10px] opacity-40">{tx.time}</p>
                </div>
                <span className={cn(
                  "font-mono font-black",
                  tx.amount.startsWith('+') ? "text-green-400" : "text-red-400"
                )}>{tx.amount}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
