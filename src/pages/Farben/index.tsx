import { useCallback, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTimer } from 'react-timer-hook';
import { motion } from 'framer-motion';

import {
  IconArrowLeft,
  IconPause,
  IconPlay,
  IconSettings,
} from '../../components/Icons';
import { playBeep, resumeAudioContext } from '../../utils/audio';

import { ColorType, ColorTypeValue } from './types';
import { COLORS, COLOR_KEYS } from './constants';
import ConfigPanel from './ConfigPanel';
import PlayingMode from './PlayingMode';

const Farben = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState<'config' | 'playing'>('config');
  const [currentColor, setCurrentColor] = useState<ColorTypeValue>(ColorType.White);
  const [intervalMs, setIntervalMs] = useState<number>(1000);
  const [noColors, setNoColors] = useState<boolean>(false);
  const [preventDuplicateWords, setPreventDuplicateWords] = useState<boolean>(false);
  const [playSoundOnChange, setPlaySoundOnChange] = useState<boolean>(false);
  const [customLabels, setCustomLabels] = useState<string[]>(['']);
  const [currentLabel, setCurrentLabel] = useState<string>('');

  // Optimization: Cache the valid labels list so it isn't recalculated on every interval tick
  const validLabels = useMemo(
    () => customLabels.filter((l) => l.trim().length > 0),
    [customLabels],
  );

  const getNextColor = useCallback((prev: ColorTypeValue): ColorTypeValue => {
    const availableColors = COLOR_KEYS.filter((c) => c !== prev);
    const randomIndex = Math.floor(Math.random() * availableColors.length);
    return availableColors[randomIndex];
  }, []);

  const getNextLabel = useCallback(
    (prevLabel = '') => {
      if (validLabels.length === 0) return '';

      let pool = validLabels;
      // Filter out previous label if setting is enabled and we have alternatives
      if (preventDuplicateWords && prevLabel && validLabels.length > 1) {
        pool = validLabels.filter((l) => l !== prevLabel);
      }

      const randomIndex = Math.floor(Math.random() * pool.length);
      return pool[randomIndex];
    },
    [validLabels, preventDuplicateWords],
  );

  // Helper to get expiry timestamp
  const getExpiryTimestamp = (ms: number) => {
    const time = new Date();
    time.setMilliseconds(time.getMilliseconds() + ms);
    return time;
  };

  const { restart, pause, resume, isRunning } = useTimer({
    expiryTimestamp: getExpiryTimestamp(intervalMs),
    autoStart: false,
    onExpire: () => {
      if (playSoundOnChange) {
        playBeep(600, 0.1);
      }
      setCurrentColor((prev) => getNextColor(prev));
      setCurrentLabel((prev) => getNextLabel(prev));
      restart(getExpiryTimestamp(intervalMs));
    },
  });

  const activeColorConfig = COLORS[currentColor];
  const displayConfig = noColors
    ? { ...activeColorConfig, bgClass: 'bg-slate-900', textClass: 'text-white' }
    : activeColorConfig;

  const handleLabelChange = (index: number, value: string) => {
    const newLabels = [...customLabels];
    newLabels[index] = value;
    // Auto-add new empty line if editing last one
    if (index === newLabels.length - 1 && value.trim() !== '') newLabels.push('');
    setCustomLabels(newLabels);
  };

  const removeLabel = (index: number) => {
    const newLabels = customLabels.filter((_, i) => i !== index);
    if (newLabels.length === 0) newLabels.push('');
    setCustomLabels(newLabels);
  };

  const startGame = async () => {
    await resumeAudioContext();
    setStatus('playing');
    // Initial tick immediately
    setCurrentColor((prev) => getNextColor(prev));
    setCurrentLabel((prev) => getNextLabel(prev));
    restart(getExpiryTimestamp(intervalMs));
  };

  const stopGame = () => {
    pause();
    setStatus('config');
  };

  const togglePause = () => {
    if (status === 'playing') {
      if (isRunning) {
        pause();
      } else {
        resume();
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`fixed inset-0 z-50 flex flex-col h-full transition-colors duration-300 ${status === 'playing' ? displayConfig.bgClass : 'bg-canvas'}`}
    >
      {/* Progress Bar (Visual flair for config) */}
      {status === 'config' && <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500/50"></div>}

      {/* Top Bar */}
      <div className="absolute top-4 left-4 z-10">
        <button
          onClick={() => navigate('/')}
          className={`p-3 backdrop-blur-md bg-white/20 hover:bg-white/30 border border-white/10 rounded-full transition-colors ${status === 'playing' ? displayConfig.textClass : 'text-slate-900 bg-gray-100 hover:bg-gray-200 border-gray-200'}`}
        >
          <IconArrowLeft />
        </button>
      </div>

      {status === 'playing' && (
        <div className="absolute top-4 right-4 flex gap-2 z-10">
          <button
            className={`p-3 backdrop-blur-md bg-white/20 hover:bg-white/30 border border-white/10 rounded-full transition-colors ${displayConfig.textClass}`}
            onClick={stopGame}
          >
            <IconSettings />
          </button>
          <button
            className={`p-3 backdrop-blur-md bg-white/20 hover:bg-white/30 border border-white/10 rounded-full transition-colors ${displayConfig.textClass}`}
            onClick={togglePause}
          >
            {isRunning ? <IconPause /> : <IconPlay />}
          </button>
        </div>
      )}

      {/* CONFIG MODE */}
      {status === 'config' && (
        <ConfigPanel
          noColors={noColors}
          setNoColors={setNoColors}
          preventDuplicateWords={preventDuplicateWords}
          setPreventDuplicateWords={setPreventDuplicateWords}
          playSoundOnChange={playSoundOnChange}
          setPlaySoundOnChange={setPlaySoundOnChange}
          intervalMs={intervalMs}
          setIntervalMs={setIntervalMs}
          customLabels={customLabels}
          handleLabelChange={handleLabelChange}
          removeLabel={removeLabel}
          onStart={startGame}
        />
      )}

      {/* PLAYING MODE */}
      {status === 'playing' && (
        <PlayingMode
          currentLabel={currentLabel}
          currentColor={currentColor}
          displayConfig={displayConfig}
        />
      )}
    </motion.div>
  );
};

export default Farben;
