import { motion } from 'framer-motion';
import { useGameLogic } from './hooks/useGameLogic';
import { GAME_STATUS } from './constants';
import ConfigPanel from './ConfigPanel';
import GameDisplay from './GameDisplay';
import NumberPad from './NumberPad';
import ResultPanel from './ResultPanel';

export default function Kettenrechner() {
  const {
    status,
    speed,
    setSpeed,
    targetSteps,
    setTargetSteps,
    fontSize,
    setFontSize,
    playBeepOnStep,
    setPlayBeepOnStep,
    display,
    total,
    history,
    userAnswer,
    isCorrect,
    showCelebration,
    currentStep,
    startGame,
    checkAnswer,
    appendDigit,
    clearInput,
  } = useGameLogic();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`w-full h-full bg-canvas flex flex-col items-center justify-center ${status === GAME_STATUS.CONFIG ? '' : 'fixed inset-0 z-40 bg-canvas'}`}
    >
      {/* Progress Bar (Visual flair) */}
      <div className="absolute top-0 left-0 w-full h-1 bg-action/50"></div>

      <div
        className={`w-full max-w-2xl bg-surface rounded-xl shadow-sm flex flex-col items-center relative overflow-hidden min-h-[500px] p-12 transition-all ${status === GAME_STATUS.CONFIG ? '' : 'h-full w-full max-w-none rounded-none'}`}
      >
        {status === GAME_STATUS.CONFIG && (
          <ConfigPanel
            speed={speed}
            setSpeed={setSpeed}
            targetSteps={targetSteps}
            setTargetSteps={setTargetSteps}
            playBeepOnStep={playBeepOnStep}
            setPlayBeepOnStep={setPlayBeepOnStep}
            startGame={startGame}
          />
        )}

        {status === GAME_STATUS.PLAYING && (
          <GameDisplay
            display={display}
            currentStep={currentStep}
            targetSteps={targetSteps}
            startGame={startGame}
            fontSize={fontSize}
            setFontSize={setFontSize}
          />
        )}

        {status === GAME_STATUS.PENDING && (
          <NumberPad
            userAnswer={userAnswer}
            appendDigit={appendDigit}
            clearInput={clearInput}
            checkAnswer={checkAnswer}
          />
        )}

        {status === GAME_STATUS.RESULT && (
          <ResultPanel
            total={total}
            history={history}
            isCorrect={isCorrect}
            showCelebration={showCelebration}
            startGame={startGame}
            fontSize={fontSize}
          />
        )}
      </div>
    </motion.div>
  );
}
