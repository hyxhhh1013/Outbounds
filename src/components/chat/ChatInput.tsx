'use client';

import { useUniverse } from '@/context/UniverseContext';
import { cn } from '@/lib/utils';
import { Send } from 'lucide-react';
import { RefObject } from 'react';

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  isSending: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
}

export function ChatInput({ value, onChange, onSend, isSending, inputRef }: ChatInputProps) {
  const { theme } = useUniverse();

  return (
    <div className="p-6 border-t border-current/10 bg-white/5">
      <div className="flex items-center gap-3">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSend()}
          placeholder="发送消息..."
          className={cn(
            "flex-1 bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-current/30 transition-colors",
            theme.styles.borderRadius,
            "text-sm"
          )}
        />
        <button
          onClick={onSend}
          disabled={isSending || !value.trim()}
          className={cn(
            "p-3 rounded-xl transition-all hover:scale-105 active:scale-95 disabled:opacity-50",
            theme.colors.accent,
            theme.id === 'hacker' ? 'text-black' : 'text-white'
          )}
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
