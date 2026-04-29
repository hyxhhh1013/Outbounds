'use client';

import { useUniverse } from '@/context/UniverseContext';
import { cn } from '@/lib/utils';
import { Message } from '@/types';

interface ChatMessagesProps {
  messages: Message[];
  messagesEndRef: React.RefObject<HTMLDivElement | null>;
}

export function ChatMessages({ messages, messagesEndRef }: ChatMessagesProps) {
  const { theme } = useUniverse();

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      <div className="text-center opacity-20 py-4 text-[10px] font-black uppercase tracking-widest">
        端到端加密传输
      </div>
      <div className="flex flex-col gap-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "max-w-[80%] flex flex-col",
              msg.sender === 'user' ? "self-end items-end" : "self-start items-start"
            )}
          >
            <div className={cn(
              "p-4 text-sm shadow-sm",
              theme.styles.borderRadius,
              msg.sender === 'user'
                ? cn(theme.colors.accent, theme.id === 'hacker' ? 'text-black' : 'text-white')
                : "bg-white/5 border border-white/10"
            )}>
              {msg.text}
            </div>
            <span className="text-[10px] opacity-30 mt-1 block">
              {new Date(msg.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
