export const WIN_SOUND = '/sounds/brass-fanfare-with-timpani-and-winchimes-reverberated-146260.mp3';
export const LOSE_SOUND = '/sounds/error-mistake-sound-effect-incorrect-answer-437420.mp3';

export const CONFETTI_COLORS: string[] = [
  '#ff6347',
  '#ffa500',
  '#32cd32',
  '#1e90ff',
  '#ff69b4',
  '#8BAA8B',
  '#5076A3',
];

export const GAME_STATUS = {
  CONFIG: 'config',
  PLAYING: 'playing',
  PENDING: 'pending',
  RESULT: 'result',
} as const;

export type GameStatus = typeof GAME_STATUS[keyof typeof GAME_STATUS];
