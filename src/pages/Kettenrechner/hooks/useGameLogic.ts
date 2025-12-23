import { useState, useRef, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { playBeep, resumeAudioContext, stopBeep } from '../../../utils/audio';
import { WIN_SOUND, LOSE_SOUND, CONFETTI_COLORS, GAME_STATUS, GameStatus } from '../constants';

export const useGameLogic = () => {
  // Config State
  const [status, setStatus] = useState<GameStatus>(GAME_STATUS.CONFIG);
  const [speed, setSpeed] = useState<number>(() =>
    parseInt(localStorage.getItem('kettenrechner_speed') || '5', 10)
  );
  const [targetSteps, setTargetSteps] = useState<number>(() =>
    parseInt(localStorage.getItem('kettenrechner_targetSteps') || '5', 10)
  );
  const [fontSize, setFontSize] = useState<number>(() =>
    parseInt(localStorage.getItem('kettenrechner_fontSize') || '6', 10)
  );
  const [playBeepOnStep, setPlayBeepOnStep] = useState<boolean>(
    () => localStorage.getItem('kettenrechner_playBeepOnStep') === 'true'
  );

  // Game State
  const [display, setDisplay] = useState<string>('Ready?');
  const [total, setTotal] = useState<number>(0);
  const [history, setHistory] = useState<string[]>([]);
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showCelebration, setShowCelebration] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(0);

  // Refs
  const timerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const currentAudioRef = useRef<HTMLAudioElement | null>(null);

  // Persist settings
  useEffect(() => {
    localStorage.setItem('kettenrechner_speed', speed.toString());
  }, [speed]);
  useEffect(() => {
    localStorage.setItem('kettenrechner_targetSteps', targetSteps.toString());
  }, [targetSteps]);
  useEffect(() => {
    localStorage.setItem('kettenrechner_fontSize', fontSize.toString());
  }, [fontSize]);
  useEffect(() => {
    localStorage.setItem('kettenrechner_playBeepOnStep', String(playBeepOnStep));
  }, [playBeepOnStep]);

  const stopSound = useCallback(() => {
    if (currentAudioRef.current) {
      currentAudioRef.current.pause();
      currentAudioRef.current.currentTime = 0;
      currentAudioRef.current = null;
    }
  }, []);

  const playSound = useCallback((src: string) => {
    stopSound();
    stopBeep();
    const audio = new Audio(src);
    audio.volume = 0.5;
    audio.play().catch(() => {});
    currentAudioRef.current = audio;
    audio.onended = () => {
      currentAudioRef.current = null;
    };
  }, [stopSound]);

  const finishGame = useCallback((finalTotal: number) => {
    clearInterval(timerRef.current);
    setStatus(GAME_STATUS.PENDING);
    setDisplay('?');
    setUserAnswer('');
    setIsCorrect(null);
    setShowCelebration(false);
    setTotal(finalTotal);
  }, []);

  const startLogic = useCallback((activeSpeed: number, activeSteps: number) => {
    clearInterval(timerRef.current);
    setCurrentStep(0);
    let currentTotal = 0;
    let steps = 0;
    let lastOpStr: string | null = null;

    const tick = () => {
      if (activeSteps > 0 && steps >= activeSteps) {
        finishGame(currentTotal);
        return;
      }

      let n: number;
      let add: boolean;
      let opStr: string;
      let attempts = 0;

      // prevent exact same operation twice in a row
      do {
        n = Math.floor(Math.random() * 9) + 1;
        add = Math.random() > 0.5;
        // fallback if result would be negative
        if (!add && currentTotal - n < 0) add = true;

        opStr = add ? `+${n}` : `-${n}`;
        attempts++;
      } while (opStr === lastOpStr && attempts < 10);

      lastOpStr = opStr;
      currentTotal = add ? currentTotal + n : currentTotal - n;

      if (playBeepOnStep) {
        playBeep(600, 0.1);
      }

      setDisplay(opStr);
      setTotal(currentTotal);
      setHistory((prev) => [...prev, opStr]);
      setCurrentStep((prev) => prev + 1);
      steps++;
    };

    tick();
    timerRef.current = setInterval(tick, activeSpeed * 1000);
  }, [playBeepOnStep, finishGame]);

  const runCountdown = useCallback((activeSpeed: number, activeSteps: number) => {
    const seq = ['3', '2', '1'];
    let idx = 0;
    setDisplay(seq[0]);

    timerRef.current = setInterval(() => {
      idx++;
      if (idx < seq.length) {
        setDisplay(seq[idx]);
      } else {
        clearInterval(timerRef.current);
        startLogic(activeSpeed, activeSteps);
      }
    }, 1000);
  }, [startLogic]);

  const startGame = useCallback(async (overrideSpeed: number | null = null, overrideSteps: number | null = null) => {
    clearInterval(timerRef.current);

    const activeSpeed = overrideSpeed ?? speed;
    const activeSteps = overrideSteps ?? targetSteps;

    if (overrideSpeed !== null) setSpeed(overrideSpeed);
    if (overrideSteps !== null) setTargetSteps(activeSteps);

    await resumeAudioContext();
    stopSound();
    stopBeep();

    setStatus(GAME_STATUS.PLAYING);
    setTotal(0);
    setHistory([]);

    runCountdown(activeSpeed, activeSteps);
  }, [speed, targetSteps, runCountdown, stopSound]);

  const checkAnswer = useCallback(() => {
    const trimmed = userAnswer.trim();
    if (trimmed === '') {
      setShowCelebration(false);
      setIsCorrect(null);
    } else {
      const userNum = parseInt(trimmed, 10);
      const correct = userNum === total;
      setIsCorrect(correct);
      setShowCelebration(correct);

      if (correct) {
        playSound(WIN_SOUND);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: CONFETTI_COLORS,
        });
      } else {
        playSound(LOSE_SOUND);
      }
    }
    setStatus(GAME_STATUS.RESULT);
  }, [userAnswer, total, playSound]);

  const appendDigit = useCallback((digit: string) => {
    setUserAnswer((prev) => prev + digit);
  }, []);

  const clearInput = useCallback(() => {
    setUserAnswer('');
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      stopSound();
      stopBeep();
    };
  }, [stopSound]);

  return {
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
  };
};
