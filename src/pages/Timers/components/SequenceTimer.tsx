import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useTimer } from 'react-timer-hook';
import { playBeep, resumeAudioContext } from '../../../utils/audio';
import { Sequence } from '../types';
import { TIMER_CONSTANTS } from '../constants';
import { IconTrash, IconReset, IconLoop, IconList } from '../icons';

interface SequenceTimerProps {
  sequence: Sequence;
  onDelete: (id: string) => void;
}

const SequenceTimer: React.FC<SequenceTimerProps> = ({ sequence, onDelete }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [currentLoop, setCurrentLoop] = useState(1);
  const [isFinished, setIsFinished] = useState(false);

  // Refs to fix stale closure in handleExpire
  const currentStepIndexRef = useRef(currentStepIndex);
  const currentLoopRef = useRef(currentLoop);

  useEffect(() => {
    currentStepIndexRef.current = currentStepIndex;
    currentLoopRef.current = currentLoop;
  }, [currentStepIndex, currentLoop]);

  // Helper to calculate expiry timestamp
  const getExpiryTimestamp = useCallback((durationSeconds: number) => {
    const time = new Date();
    time.setSeconds(time.getSeconds() + durationSeconds);
    return time;
  }, []);

  // Defined before useTimer to avoid circular dependency issues or type errors if we tried to pass it directly
  const { totalSeconds, isRunning, pause, resume, restart } = useTimer({
    expiryTimestamp: getExpiryTimestamp(sequence.steps[0]?.duration || 0),
    autoStart: false,
    onExpire: () => handleExpire(),
  });

  const startNextStep = useCallback(
    (nextIndex: number, nextLoop: number) => {
      setCurrentStepIndex(nextIndex);
      setCurrentLoop(nextLoop);
      const { duration } = sequence.steps[nextIndex];
      restart(getExpiryTimestamp(duration));
    },
    [sequence.steps, restart, getExpiryTimestamp],
  );

  const handleExpire = useCallback(() => {
    playBeep(TIMER_CONSTANTS.BEEP_FREQUENCY, 0.3);

    const stepIndex = currentStepIndexRef.current;
    const loop = currentLoopRef.current;

    // Check for next step
    if (stepIndex < sequence.steps.length - 1) {
      startNextStep(stepIndex + 1, loop);
      return;
    }

    // Check for loop
    if (sequence.loop) {
      const maxLoops = sequence.loopCount || 0;
      const isInfinite = maxLoops === 0;

      if (isInfinite || loop < maxLoops) {
        startNextStep(0, loop + 1);
        return;
      }
    }

    // Finish
    setIsFinished(true);
  }, [sequence.loop, sequence.loopCount, sequence.steps.length, startNextStep]);

  const handleReset = () => {
    setIsFinished(false);
    setCurrentStepIndex(0);
    setCurrentLoop(1);
    const duration = sequence.steps[0]?.duration || 0;
    restart(getExpiryTimestamp(duration), false);
  };

  const toggle = async () => {
    if (isFinished) {
      handleReset();
      return;
    }
    if (isRunning) {
      pause();
    } else {
      await resumeAudioContext();
      resume();
    }
  };

  let btnClass = 'bg-mutedGreen hover:bg-[#7A997A]';
  let btnText = 'Start';
  if (isRunning) {
    btnClass = 'bg-mutedRed hover:bg-red-500';
    btnText = 'Stop';
  } else if (isFinished) {
    btnClass = 'bg-secondary';
    btnText = 'Done';
  }

  const isLastStep = currentStepIndex >= sequence.steps.length - 1;
  const willLoop =
    sequence.loop && (sequence.loopCount === 0 || currentLoop < (sequence.loopCount || 0));

  return (
    <div className="relative bg-surface rounded-xl overflow-hidden flex flex-col items-center justify-between min-h-[420px] pb-8 shadow-sm">
      <div className="absolute top-0 w-full h-1 opacity-60 bg-mutedGreen"></div>

      <div className="absolute top-2 right-2 flex gap-1 z-10">
        <button
          onClick={() => onDelete(sequence.id)}
          className="p-2 text-secondary hover:text-mutedRed transition-colors"
          title={`Delete ${sequence.name} sequence`}
          aria-label={`Delete ${sequence.name} sequence`}
        >
          <IconTrash />
        </button>
      </div>

      <div className="pt-10 text-center">
        <div className="inline-flex p-4 rounded-full bg-canvas mb-4 text-mutedGreen">
          <IconList />
        </div>
        <h3 className="text-xl font-bold text-primary">{sequence.name}</h3>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full px-8">
        <div className="flex flex-wrap gap-2 justify-center mb-6">
          <div className="bg-canvas px-4 py-1 rounded-full text-sm font-medium text-secondary">
            {isFinished
              ? 'Completed'
              : `Step ${currentStepIndex + 1}/${sequence.steps.length}`}
          </div>
          {sequence.loop && (
            <div className="bg-canvas px-4 py-1 rounded-full text-sm font-medium text-secondary flex items-center gap-1">
              <div className="w-3 h-3">
                <IconLoop />
              </div>
              <span>
                {sequence.loopCount
                  ? `${currentLoop}/${sequence.loopCount}`
                  : `${currentLoop}/∞`}
              </span>
            </div>
          )}
        </div>

        <div className="text-[4rem] font-bold font-mono tabular-nums text-primary leading-none my-auto">
          {totalSeconds}s
        </div>

        <div className="h-8 mb-4 text-sm text-secondary">
          {!isFinished && (
            <div>
              {!isLastStep && sequence.steps[currentStepIndex + 1] && (
                <span>Next: {sequence.steps[currentStepIndex + 1].duration}s</span>
              )}
              {isLastStep && willLoop && sequence.steps[0] && (
                <span>Next: {sequence.steps[0].duration}s (Loop)</span>
              )}
            </div>
          )}
        </div>

        <div className="flex gap-4 w-full mt-auto pt-6">
          <button
            onClick={toggle}
            className={`flex-1 py-3 rounded-lg font-medium text-white shadow-sm transition-all ${btnClass}`}
          >
            {btnText}
          </button>
          <button
            onClick={handleReset}
            aria-label="Reset sequence"
            className="w-14 flex items-center justify-center bg-canvas rounded-lg text-secondary hover:bg-subtle hover:text-primary transition-colors"
          >
            <IconReset />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SequenceTimer;
