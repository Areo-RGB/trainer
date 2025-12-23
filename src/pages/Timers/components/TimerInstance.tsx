import React, { useState } from 'react';
import { useTimer } from 'react-timer-hook';
import { playBeep, resumeAudioContext } from '../../../utils/audio';
import { THEMES, TIMER_CONSTANTS } from '../constants';
import { IconClock, IconReset } from '../icons';

interface TimerInstanceProps {
  title: string;
  color: 'blue' | 'orange';
  defaultDuration: number;
  presets?: number[];
}

const TimerInstance: React.FC<TimerInstanceProps> = ({
  title,
  color,
  defaultDuration,
  presets,
}) => {
  const [duration, setDuration] = useState(defaultDuration);
  const theme = THEMES[color];

  // Helper to get expiry timestamp
  const getExpiryTimestamp = (seconds: number) => {
    const time = new Date();
    time.setSeconds(time.getSeconds() + seconds);
    return time;
  };

  const {
    seconds,
    minutes,
    hours,
    isRunning,
    start,
    pause,
    restart,
    totalSeconds,
  } = useTimer({
    expiryTimestamp: getExpiryTimestamp(duration),
    autoStart: false,
    onExpire: () => {
      playBeep(TIMER_CONSTANTS.BEEP_FREQUENCY, TIMER_CONSTANTS.BEEP_DURATION);
      restart(getExpiryTimestamp(duration));
    },
  });

  const updateDuration = (val: number) => {
    const newDur = Math.max(TIMER_CONSTANTS.MIN_DURATION, val);
    setDuration(newDur);
    if (!isRunning) {
      restart(getExpiryTimestamp(newDur), false);
    }
  };

  const handleToggle = async () => {
    if (!isRunning) await resumeAudioContext();
    if (isRunning) {
      pause();
    } else {
      start();
    }
  };

  const handleReset = () => {
    restart(getExpiryTimestamp(duration), false);
  };

  // Format time display
  const formatTime = () => {
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return totalSeconds.toString(); // Just seconds if under a minute, typically expected for this app
  };

  return (
    <div className="relative bg-surface rounded-xl overflow-hidden flex flex-col items-center justify-between min-h-[420px] pb-8 shadow-sm">
      <div className={`absolute top-0 w-full h-1 opacity-60 ${theme.bar}`}></div>

      <div className="pt-10 text-center">
        <div className={`inline-flex p-4 rounded-full bg-canvas mb-4 ${theme.icon}`}>
          <IconClock />
        </div>
        <h3 className="text-xl font-bold text-primary">{title}</h3>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full px-8">
        {presets ? (
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {presets.map((p) => (
              <button
                key={p}
                onClick={() => updateDuration(p)}
                className={`px-3 py-2 text-sm bg-canvas text-secondary rounded-lg hover:bg-subtle hover:text-primary transition-colors ${
                  duration === p ? 'ring-2 ring-black/5 font-semibold' : ''
                }`}
              >
                {p}s
              </button>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={() => updateDuration(duration - 5)}
              className="w-10 h-10 rounded-full bg-canvas hover:bg-subtle font-bold text-secondary hover:text-primary transition-colors"
              aria-label="Decrease duration"
            >
              -
            </button>
            <input
              type="number"
              value={duration}
              onChange={(e) => updateDuration(parseInt(e.target.value, 10) || 0)}
              className="w-20 text-center text-2xl font-bold bg-transparent border-b-2 border-subtle focus:border-action outline-none text-primary"
              aria-label="Duration in seconds"
            />
            <button
              onClick={() => updateDuration(duration + 5)}
              className="w-10 h-10 rounded-full bg-canvas hover:bg-subtle font-bold text-secondary hover:text-primary transition-colors"
              aria-label="Increase duration"
            >
              +
            </button>
          </div>
        )}

        <div className="text-[4rem] font-bold font-mono tabular-nums text-primary leading-none my-auto">
          {totalSeconds}s
        </div>

        <div className="flex gap-4 w-full mt-auto pt-6">
          <button
            onClick={handleToggle}
            className={`flex-1 py-3 rounded-lg font-medium text-white shadow-sm transition-all ${
              isRunning ? 'bg-mutedRed hover:bg-red-500' : `${theme.btn} ${theme.btnHover}`
            }`}
          >
            {isRunning ? 'Stop' : 'Start'}
          </button>
          <button
            onClick={handleReset}
            aria-label="Reset timer"
            className="w-14 flex items-center justify-center bg-canvas rounded-lg text-secondary hover:bg-subtle hover:text-primary transition-colors"
          >
            <IconReset />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimerInstance;
