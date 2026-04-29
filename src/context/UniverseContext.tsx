'use client';

import React, { createContext, useContext, useState, useMemo } from 'react';
import { THEMES, UniverseType, ThemeConfig } from '@/constants/themes';
import { WarpTransition } from '@/components/WarpTransition';

interface UniverseContextType {
  currentUniverse: UniverseType;
  theme: ThemeConfig;
  switchUniverse: (type: UniverseType) => void;
  warp: () => void;
}

const UniverseContext = createContext<UniverseContextType | undefined>(undefined);

export function UniverseProvider({ children }: { children: React.ReactNode }) {
  const [currentUniverse, setCurrentUniverse] = useState<UniverseType>('hacker');
  const [isWarping, setIsWarping] = useState(false);
  const [pendingUniverse, setPendingUniverse] = useState<UniverseType | null>(null);

  const switchUniverse = (type: UniverseType) => {
    setCurrentUniverse(type);
  };

  const warp = () => {
    const universes: UniverseType[] = ['hacker', 'art', 'acg'];
    const otherUniverses = universes.filter(u => u !== currentUniverse);
    const randomUniverse = otherUniverses[Math.floor(Math.random() * otherUniverses.length)];
    setPendingUniverse(randomUniverse);
    setIsWarping(true);
  };

  const handleWarpComplete = () => {
    if (pendingUniverse) {
      setCurrentUniverse(pendingUniverse);
      setPendingUniverse(null);
    }
    setIsWarping(false);
  };

  const theme = THEMES[currentUniverse];

  const value = useMemo(() => ({
    currentUniverse,
    theme,
    switchUniverse,
    warp,
  }), [currentUniverse, theme]);

  return (
    <UniverseContext.Provider value={value}>
      <div className={`${theme.colors.background} ${theme.colors.foreground} min-h-screen transition-colors duration-700`}>
        {children}
        <WarpTransition isWarping={isWarping} onComplete={handleWarpComplete} />
      </div>
    </UniverseContext.Provider>
  );
}

export const useUniverse = () => {
  const context = useContext(UniverseContext);
  if (context === undefined) {
    throw new Error('useUniverse must be used within a UniverseProvider');
  }
  return context;
};
