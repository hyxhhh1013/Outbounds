'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#020203] text-white flex items-center justify-center p-8">
      <div className="max-w-md text-center space-y-6">
        <div className="w-16 h-16 mx-auto rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
          <AlertTriangle className="w-8 h-8 text-red-400" />
        </div>
        <h1 className="text-2xl font-black uppercase tracking-tighter">系统波动</h1>
        <p className="text-sm opacity-60 leading-relaxed">
          当前维度发生未知扰动，神经链接暂时中断。
        </p>
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2de38e] text-black font-bold text-sm uppercase tracking-widest hover:brightness-110 transition-all active:scale-95"
        >
          <RefreshCw className="w-4 h-4" />
          重新同步
        </button>
      </div>
    </div>
  );
}
