'use client';

import { useUniverse } from '@/context/UniverseContext';
import { cn } from '@/lib/utils';
import { Chat } from '@/types';

interface ChatListProps {
  chats: Chat[];
  activeChatId: string | null;
  onSelectChat: (chatId: string) => void;
}

export function ChatList({ chats, activeChatId, onSelectChat }: ChatListProps) {
  const { theme } = useUniverse();

  if (chats.length === 0) {
    return (
      <div className="py-20 text-center opacity-20">
        <div className="w-12 h-12 mx-auto mb-4 opacity-10">💬</div>
        <p className="text-[10px] font-black uppercase tracking-widest">暂无活跃会话</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-2">
      {chats.map((chat) => (
        <button
          key={chat.id}
          onClick={() => onSelectChat(chat.id)}
          className={cn(
            "w-full p-4 flex items-center gap-4 transition-all hover:bg-white/5 group relative",
            theme.styles.borderRadius,
            activeChatId === chat.id && "bg-white/10"
          )}
        >
          <div className="relative">
            <div className={cn(
              "w-12 h-12 flex items-center justify-center border text-sm font-bold",
              theme.styles.borderRadius,
              theme.colors.primary
            )}>
              {chat.avatar || chat.name[0]}
            </div>
            {chat.online && (
              <div className={cn(
                "absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-black",
                theme.colors.accent
              )} />
            )}
          </div>
          <div className="flex-1 text-left">
            <div className="flex justify-between items-center mb-1">
              <span className="font-bold text-sm tracking-tight">@{chat.name}</span>
              <span className="text-[10px] opacity-30 font-bold uppercase">{chat.time}</span>
            </div>
            <p className="text-xs opacity-50 truncate pr-4">{chat.lastMsg}</p>
          </div>
        </button>
      ))}
    </div>
  );
}
