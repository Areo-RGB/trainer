import { motion, AnimatePresence } from 'framer-motion';

interface GameDisplayProps {
  display: string;
  currentStep: number;
  targetSteps: number;
  startGame: () => void;
  fontSize: number;
  setFontSize: (size: number) => void;
}

export default function GameDisplay({
  display,
  currentStep,
  targetSteps,
  startGame,
  fontSize,
  setFontSize,
}: GameDisplayProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center w-full">
      <div className="flex flex-col items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={display}
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.2, y: -10 }}
            transition={{ duration: 0.15 }}
            style={{ fontSize: `${fontSize}rem` }}
            className={`font-bold tracking-tighter tabular-nums ${['3', '2', '1'].includes(display) ? 'text-action' : 'text-primary'}`}
          >
            {display}
          </motion.div>
        </AnimatePresence>

        {/* Step Counter */}
        {/* Only show step counter if we are not in countdown */}
        {!['3', '2', '1'].includes(display) && (
          <div className="mt-4 text-3xl font-bold text-secondary tabular-nums">
            {currentStep}/{targetSteps}
          </div>
        )}
      </div>

      <div className="mt-12 flex flex-col items-center gap-4">
        <button
          onClick={() => startGame()}
          className="bg-secondary text-white px-8 py-4 rounded-xl text-lg font-medium shadow-sm hover:opacity-90 transition-all"
        >
          Restart
        </button>
        <div className="flex items-center gap-2 opacity-30 hover:opacity-100 transition-opacity">
          <button
            onClick={() => setFontSize(Math.max(2, fontSize - 1))}
            className="p-2 rounded-full bg-canvas hover:bg-subtle text-secondary hover:text-primary transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
          <button
            onClick={() => setFontSize(Math.min(20, fontSize + 1))}
            className="p-2 rounded-full bg-canvas hover:bg-subtle text-secondary hover:text-primary transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
