'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface WarpTransitionProps {
  isWarping: boolean;
  onComplete: () => void;
}

export function WarpTransition({ isWarping, onComplete }: WarpTransitionProps) {
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (isWarping) {
      // Fallback to ensure transition completes even if animation fails
      timeout = setTimeout(() => {
        onComplete();
      }, 2000);
    }
    return () => clearTimeout(timeout);
  }, [isWarping, onComplete]);

  return (
    <AnimatePresence>
      {isWarping && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden"
        >
          {/* Glitch lines */}
          <div className="absolute inset-0 overflow-hidden opacity-50">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ left: '-100%' }}
                animate={{ left: '100%' }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                  ease: "linear"
                }}
                className="absolute h-[1px] w-full bg-green-500/30"
                style={{ top: `${Math.random() * 100}%` }}
              />
            ))}
          </div>

          {/* Central Warp Effect */}
          <motion.div
            initial={{ scale: 0, rotate: 0 }}
            animate={{ 
              scale: [0, 1.5, 50],
              rotate: [0, 90, 180],
              borderRadius: ["50%", "30%", "0%"]
            }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            onAnimationComplete={onComplete}
            className="w-24 h-24 bg-white shadow-[0_0_100px_rgba(255,255,255,0.8)]"
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.5 }}
            className="absolute text-white font-mono text-xl tracking-[1em] uppercase"
          >
            Entering New Universe
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
