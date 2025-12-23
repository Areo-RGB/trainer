import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ColorConfig, ColorTypeValue } from './types';

interface PlayingModeProps {
  currentLabel: string;
  currentColor: ColorTypeValue;
  displayConfig: ColorConfig;
}

const PlayingMode: React.FC<PlayingModeProps> = ({ currentLabel, currentColor, displayConfig }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 overflow-hidden relative">
      <AnimatePresence mode="wait">
        <motion.h1
          key={currentLabel + currentColor} // Key triggers animation on change
          initial={{ opacity: 0, scale: 0.5, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 1.5, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className={`text-6xl md:text-9xl font-black tracking-tighter uppercase select-none text-center ${displayConfig.textClass}`}
        >
          {currentLabel}
        </motion.h1>
      </AnimatePresence>

      {!currentLabel && (
        <div
          className={`mt-8 px-6 py-2 rounded-full bg-black/10 backdrop-blur-sm ${displayConfig.textClass}`}
        >
          Ready
        </div>
      )}
    </div>
  );
};

export default PlayingMode;
