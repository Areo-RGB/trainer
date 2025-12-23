import { useState } from 'react';

interface ConfigPanelProps {
  speed: number;
  setSpeed: (speed: number) => void;
  targetSteps: number;
  setTargetSteps: (steps: number) => void;
  playBeepOnStep: boolean;
  setPlayBeepOnStep: (play: boolean) => void;
  startGame: (speed?: number, steps?: number) => void;
}

export default function ConfigPanel({
  speed,
  setSpeed,
  targetSteps,
  setTargetSteps,
  playBeepOnStep,
  setPlayBeepOnStep,
  startGame,
}: ConfigPanelProps) {
  const [levelsOpen, setLevelsOpen] = useState(false);

  return (
    <div className="w-full flex flex-col gap-6 items-center flex-1 justify-center">
      <h2 className="text-3xl font-bold text-primary">Ready?</h2>

      {/* Levels Accordion */}
      <div className="w-full bg-canvas rounded-xl overflow-hidden">
        <button
          onClick={() => setLevelsOpen(!levelsOpen)}
          className="w-full flex items-center justify-between p-4 hover:bg-subtle/50 transition-colors font-semibold"
        >
          <span>Levels</span>
          <div
            className={`transition-transform duration-300 ${levelsOpen ? 'rotate-180' : ''}`}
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
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
        </button>
        <div
          className={`transition-all duration-300 overflow-hidden ${levelsOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}
        >
          <div className="p-4 grid grid-cols-1 gap-3 border-t border-black/5">
            <button
              onClick={() => startGame(5, 5)}
              className="p-3 bg-surface rounded-lg hover:border-action border-2 border-transparent transition-all text-left group"
            >
              <div className="font-bold text-action group-hover:text-action">Level 1</div>
              <div className="text-xs text-secondary">Speed: 5s, Steps: 5</div>
            </button>
            <button
              onClick={() => startGame(5, 10)}
              className="p-3 bg-surface rounded-lg hover:border-action border-2 border-transparent transition-all text-left group"
            >
              <div className="font-bold text-action group-hover:text-action">Level 2</div>
              <div className="text-xs text-secondary">Speed: 5s, Steps: 10</div>
            </button>
            <button
              onClick={() => startGame(4, 5)}
              className="p-3 bg-surface rounded-lg hover:border-action border-2 border-transparent transition-all text-left group"
            >
              <div className="font-bold text-action group-hover:text-action">Level 3</div>
              <div className="text-xs text-secondary">Speed: 4s, Steps: 5</div>
            </button>
          </div>
        </div>
      </div>

      {/* Manual Config */}
      <div className="w-full bg-canvas rounded-xl p-6 flex flex-col gap-6">
        <div className="flex flex-col items-center">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
            Speed (Seconds)
          </span>
          <div className="flex items-center gap-6">
            <button
              onClick={() => setSpeed(Math.max(1, speed - 1))}
              className="w-10 h-10 rounded-full bg-surface hover:bg-subtle font-bold text-xl"
            >
              -
            </button>
            <span className="text-2xl font-black w-16 text-center">{speed}s</span>
            <button
              onClick={() => setSpeed(Math.min(30, speed + 1))}
              className="w-10 h-10 rounded-full bg-surface hover:bg-subtle font-bold text-xl"
            >
              +
            </button>
          </div>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
            Steps
          </span>
          <div className="flex items-center gap-6">
            <button
              onClick={() => setTargetSteps(Math.max(1, targetSteps - 1))}
              className="w-10 h-10 rounded-full bg-surface hover:bg-subtle font-bold text-xl"
            >
              -
            </button>
            <input
              type="number"
              value={targetSteps}
              onChange={(e) => setTargetSteps(parseInt(e.target.value, 10) || 1)}
              className="w-24 text-center text-xl font-bold bg-surface rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-action/50"
            />
            <button
              onClick={() => setTargetSteps(targetSteps + 1)}
              className="w-10 h-10 rounded-full bg-surface hover:bg-subtle font-bold text-xl"
            >
              +
            </button>
          </div>
        </div>

        {/* Beep Toggle */}
        <div className="w-full border-t border-black/5 pt-4 mt-2">
          <div className="flex items-center justify-between w-full px-4 py-3 bg-surface rounded-lg">
            <div className="flex items-center gap-3 text-secondary">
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
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              </svg>
              <span className="font-semibold text-sm">Beep on Step</span>
            </div>
            <button
              onClick={() => setPlayBeepOnStep(!playBeepOnStep)}
              className={`w-12 h-7 rounded-full transition-colors relative ${playBeepOnStep ? 'bg-action' : 'bg-subtle'}`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full shadow-sm absolute top-1 transition-transform ${playBeepOnStep ? 'left-6' : 'left-1'}`}
              ></div>
            </button>
          </div>
        </div>
      </div>

      <button
        onClick={() => startGame()}
        className="bg-action text-white px-8 py-4 rounded-xl text-lg font-medium shadow-sm hover:bg-[#406085] hover:shadow-md hover:-translate-y-px transition-all mt-6"
      >
        Start
      </button>
    </div>
  );
}
