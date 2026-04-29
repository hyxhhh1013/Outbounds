'use client';

import { useUniverse } from '@/context/UniverseContext';
import { cn } from '@/lib/utils';

export function WalletView() {
  const { theme } = useUniverse();

  const transactions = [
    { name: '解锁《赛博神域》', amount: '- 9.9', time: '2 小时前' },
    { name: '内容分发收益', amount: '+ 150', time: '昨天' },
    { name: '节点维护打赏', amount: '- 5.0', time: '3 天前' }
  ];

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
          2,450<span className="text-xl opacity-50 ml-1">.00</span>
        </div>
        <div className="flex gap-2 z-10 mt-4">
          <button className="flex-1 py-3 rounded-xl bg-white/10 font-bold text-sm hover:bg-white/20 transition-colors backdrop-blur-md border border-white/10">充值</button>
          <button className="flex-1 py-3 rounded-xl bg-white/5 font-bold text-sm hover:bg-white/10 transition-colors backdrop-blur-md border border-white/10">提现</button>
        </div>
      </div>

      <div>
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 opacity-40">近期交易 / Transactions</h4>
        <div className="space-y-3">
          {transactions.map((tx, i) => (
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
          ))}
        </div>
      </div>
    </div>
  );
}
