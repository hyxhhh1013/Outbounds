'use client';

import React, { createContext, useContext, useState, useMemo } from 'react';

interface UIContextType {
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;
  isPostOpen: boolean;
  setIsPostOpen: (open: boolean) => void;
  isProfileOpen: boolean;
  setIsProfileOpen: (open: boolean) => void;
  isNotifOpen: boolean;
  setIsNotifOpen: (open: boolean) => void;
  isAuthOpen: boolean;
  setIsAuthOpen: (open: boolean) => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isPostOpen, setIsPostOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const value = useMemo(() => ({
    isChatOpen,
    setIsChatOpen,
    isPostOpen,
    setIsPostOpen,
    isProfileOpen,
    setIsProfileOpen,
    isNotifOpen,
    setIsNotifOpen,
    isAuthOpen,
    setIsAuthOpen,
  }), [isChatOpen, isPostOpen, isProfileOpen, isNotifOpen, isAuthOpen]);

  return (
    <UIContext.Provider value={value}>
      {children}
    </UIContext.Provider>
  );
}

export const useUI = () => {
  const context = useContext(UIContext);
  if (context === undefined) {
    throw new Error('useUI must be used within a UIProvider');
  }
  return context;
};
