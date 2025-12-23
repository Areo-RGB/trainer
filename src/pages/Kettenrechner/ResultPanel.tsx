interface ResultPanelProps {
  total: number;
  history: string[];
  isCorrect: boolean | null;
  showCelebration: boolean;
  startGame: () => void;
  fontSize: number;
}

export default function ResultPanel({
  total,
  history,
  isCorrect,
  showCelebration,
  startGame,
  fontSize,
}: ResultPanelProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center w-full text-center">
      {showCelebration && (
        <div className="text-6xl mb-4 animate-[celebrate_0.8s_ease-out]">🎉</div>
      )}
      {isCorrect === false && <div className="text-6xl mb-4">❌</div>}

      <h2 className="text-secondary font-medium text-sm uppercase tracking-widest mb-4 mt-4">
        Result
      </h2>
      <div
        style={{ fontSize: `${fontSize}rem` }}
        className={`font-bold leading-none mb-8 tabular-nums ${showCelebration ? 'text-success' : 'text-action'}`}
      >
        {total}
      </div>
      <div className="bg-canvas px-6 py-3 rounded-full font-mono text-base text-secondary">
        0 {history.join(' ')} = {total}
      </div>

      <div className="mt-12">
        <button
          onClick={() => startGame()}
          className="bg-action text-white px-8 py-4 rounded-xl text-lg font-medium shadow-sm hover:bg-[#406085] hover:shadow-md transition-all"
        >
          Restart
        </button>
      </div>
    </div>
  );
}
