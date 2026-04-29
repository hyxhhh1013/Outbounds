'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { cn } from '@/lib/utils';
import { X, Image as ImageIcon, Link as LinkIcon, Type, Hash, Send, Sparkles, Plus, DollarSign } from 'lucide-react';

interface PostModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PostModal({ isOpen, onClose }: PostModalProps) {
  const { theme, currentUniverse } = useUniverse();
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [type, setType] = useState<'knowledge' | 'trade' | 'social'>('social');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const types = [
    { id: 'social', label: '动态', icon: Type },
    { id: 'knowledge', label: '知识', icon: Sparkles },
    { id: 'trade', label: '交易', icon: LinkIcon },
  ];

  const handleSubmit = async () => {
    if (!title.trim() || !content.trim()) return;
    
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/cards', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          type,
          universeId: currentUniverse,
          preview: content.slice(0, 100) + (content.length > 100 ? '...' : ''),
          content,
          price: (type === 'knowledge' || type === 'trade') ? price : null,
          author: 'Voyager_' + Math.floor(Math.random() * 10000), // Mock user for now
        }),
      });
      
      const result = await response.json();
      if (result.success) {
        setTitle('');
        setContent('');
        setPrice('');
        onClose();
        // For now, reloading is the only way to refresh the parent CardStack easily
        // but we'll try to make it feel better by adding a small delay or just closing the modal first.
        setTimeout(() => {
          window.location.reload();
        }, 500);
      } else {
        alert('发布失败: ' + result.error);
      }
    } catch (error) {
      console.error('Error submitting post:', error);
      alert('发布出错，请检查网络');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 lg:p-0">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className={cn(
              "relative w-full max-w-xl overflow-hidden max-h-[85vh] flex flex-col",
              theme.colors.card,
              theme.colors.foreground,
              theme.styles.borderRadius,
              theme.styles.borderWidth,
              theme.colors.primary,
              "shadow-2xl"
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-current/10 shrink-0">
              <div className="flex items-center gap-3">
                <div className={cn("p-2 rounded-lg", theme.colors.accent, "bg-opacity-20")}>
                  <Plus className={cn("w-5 h-5", theme.id === 'hacker' ? 'text-[#2de38e]' : 'text-current')} />
                </div>
                <h3 className="text-xl font-black uppercase tracking-tighter italic">创建内容</h3>
              </div>
              <button 
                onClick={onClose} 
                className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-all hover:scale-110 active:scale-95"
              >
                <X className="w-5 h-5 opacity-60" />
              </button>
            </div>

            {/* Content */}
            <div className="p-8 space-y-8 overflow-y-auto custom-scrollbar">
              {/* Type Selector */}
              <div className="flex gap-4">
                {types.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setType(t.id as any)}
                    className={cn(
                      "flex-1 flex flex-col items-center gap-2 p-4 border transition-all",
                      theme.styles.borderRadius,
                      type === t.id 
                        ? cn(theme.colors.accent, theme.id === 'hacker' ? 'text-black' : 'text-white', "border-transparent")
                        : "bg-white/5 border-white/10 opacity-40 hover:opacity-100"
                    )}
                  >
                    <t.icon className="w-6 h-6" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{t.label}</span>
                  </button>
                ))}
              </div>

              {/* Form */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest opacity-40">Title</label>
                  <input 
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="给你的灵感起个名字..."
                    className={cn(
                      "w-full bg-white/5 border border-white/10 p-4 outline-none focus:border-current/30 transition-colors",
                      theme.styles.borderRadius,
                      "text-lg font-bold"
                    )}
                  />
                </div>

                {(type === 'knowledge' || type === 'trade') && (
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest opacity-40">
                      {type === 'knowledge' ? 'Access Cost (¥)' : 'Price (¥)'}
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-30" />
                      <input 
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="0.00"
                        className={cn(
                          "w-full bg-white/5 border border-white/10 pl-12 pr-4 py-4 outline-none focus:border-current/30 transition-colors",
                          theme.styles.borderRadius,
                          "text-base font-mono"
                        )}
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest opacity-40">Content</label>
                  <textarea 
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder={type === 'knowledge' ? "分享你的独到见解..." : type === 'trade' ? "描述你的宝贝细节..." : "此刻你在想什么？"}
                    rows={6}
                    className={cn(
                      "w-full bg-white/5 border border-white/10 p-4 outline-none focus:border-current/30 transition-colors resize-none",
                      theme.styles.borderRadius,
                      "text-base"
                    )}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 shrink-0">
                <div className="flex gap-2">
                  <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors opacity-60">
                    <ImageIcon className="w-5 h-5" />
                  </button>
                  <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors opacity-60">
                    <Hash className="w-5 h-5" />
                  </button>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting || !title.trim() || !content.trim()}
                  className={cn(
                    "flex items-center gap-3 px-8 py-4 font-black uppercase tracking-widest italic transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 disabled:active:scale-100",
                    theme.colors.accent,
                    theme.id === 'hacker' ? 'text-black' : 'text-white',
                    theme.styles.buttonShape
                  )}
                >
                  <Send className="w-5 h-5" />
                  {isSubmitting ? 'Publishing...' : 'Publish'}
                </button>
              </div>
            </div>

            {/* Decoration */}
            <div className="absolute top-0 right-0 p-12 -mt-12 -mr-12 opacity-[0.03] pointer-events-none">
              <Plus className="w-64 h-64" />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
