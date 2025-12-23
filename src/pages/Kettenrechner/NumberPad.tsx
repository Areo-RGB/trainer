interface NumberPadProps {
  userAnswer: string;
  appendDigit: (digit: string) => void;
  clearInput: () => void;
  checkAnswer: () => void;
}

export default function NumberPad({
  userAnswer,
  appendDigit,
  clearInput,
  checkAnswer,
}: NumberPadProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center w-full">
      <div className="flex flex-col items-center w-full max-w-xs">
        <div className="w-full bg-canvas rounded-xl p-4 mb-6 text-center min-h-[4rem] flex items-center justify-center shadow-inner">
          <span className="text-4xl font-bold tabular-nums text-primary">
            {userAnswer || '?'}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 w-full mb-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
            <button
              key={digit}
              onClick={() => appendDigit(digit.toString())}
              className="p-4 text-2xl font-bold bg-gradient-to-b from-white to-surface rounded-xl shadow-[0_4px_0_0_#ccc,0_6px_8px_rgba(0,0,0,0.1)] hover:shadow-[0_2px_0_0_#ccc,0_3px_4px_rgba(0,0,0,0.1)] hover:translate-y-[2px] active:shadow-none active:translate-y-[4px] transition-all"
            >
              {digit}
            </button>
          ))}
          <button
            onClick={() => appendDigit('0')}
            className="p-4 text-2xl font-bold bg-gradient-to-b from-white to-surface rounded-xl shadow-[0_4px_0_0_#ccc,0_6px_8px_rgba(0,0,0,0.1)] hover:shadow-[0_2px_0_0_#ccc,0_3px_4px_rgba(0,0,0,0.1)] hover:translate-y-[2px] active:shadow-none active:translate-y-[4px] transition-all"
          >
            0
          </button>
          <button
            onClick={clearInput}
            className="p-4 text-xl font-bold bg-gradient-to-b from-red-100 to-red-200 text-mutedRed rounded-xl shadow-[0_4px_0_0_#d4a0a0,0_6px_8px_rgba(0,0,0,0.1)] hover:shadow-[0_2px_0_0_#d4a0a0,0_3px_4px_rgba(0,0,0,0.1)] hover:translate-y-[2px] active:shadow-none active:translate-y-[4px] transition-all"
          >
            C
          </button>
        </div>

        <button
          onClick={checkAnswer}
          className="w-full bg-gradient-to-b from-success to-[#709970] text-white px-8 py-4 rounded-xl text-lg font-medium shadow-[0_4px_0_0_#5e8a5e,0_6px_8px_rgba(0,0,0,0.15)] hover:shadow-[0_2px_0_0_#5e8a5e,0_3px_4px_rgba(0,0,0,0.1)] hover:translate-y-[2px] active:shadow-none active:translate-y-[4px] transition-all"
        >
          Enter
        </button>
      </div>
    </div>
  );
}
