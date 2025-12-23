import { useState, useRef, useEffect } from 'react';
import { CountdownCircleTimer } from 'react-countdown-circle-timer';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { playBeep, resumeAudioContext } from '../../utils/audio';

import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardFooter 
} from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Switch } from '../../components/ui/switch';
import { Play, Pause, RotateCcw, Volume2 } from 'lucide-react';

export default function Intervall() {
  const [intervalSec, setIntervalSec] = useState<number>(2);
  const [limitSec, setLimitSec] = useState<string>('');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [volumeBoost, setVolumeBoost] = useState<boolean>(false);
  const [timerKey, setTimerKey] = useState<number>(0);

  const limitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  
  // Use refs to avoid stale closures in callbacks
  const volumeBoostRef = useRef(volumeBoost);
  const isRunningRef = useRef(isRunning);
  
  useEffect(() => {
    volumeBoostRef.current = volumeBoost;
  }, [volumeBoost]);
  
  useEffect(() => {
    isRunningRef.current = isRunning;
  }, [isRunning]);

  useEffect(() => {
    return () => {
      if (limitTimerRef.current) clearTimeout(limitTimerRef.current);
    };
  }, []);

  const stop = () => {
    setIsRunning(false);
    if (limitTimerRef.current) clearTimeout(limitTimerRef.current);
    setTimerKey((prev) => prev + 1); // Reset the timer display
  };

  const startTimer = async () => {
    await resumeAudioContext();
    setIsRunning(true);
    setTimerKey((prev) => prev + 1); // Fresh start
    
    const vol = volumeBoost ? 0.8 : 0.15;
    playBeep(600, 0.15, vol);

    if (limitSec && parseInt(limitSec, 10) > 0) {
      limitTimerRef.current = setTimeout(() => {
        stop();
      }, parseInt(limitSec, 10) * 1000);
    }
  };

  const toggle = () => {
    if (isRunning) stop();
    else startTimer();
  };

  // Handle timer completion
  const handleComplete = () => {
    // Check if still running (prevents beep after stop)
    if (!isRunningRef.current) {
      return { shouldRepeat: false };
    }
    
    const vol = volumeBoostRef.current ? 0.8 : 0.15;
    playBeep(600, 0.15, vol);
    
    return { shouldRepeat: true, delay: 0 };
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-col items-center justify-center min-h-[60vh] max-w-md mx-auto"
    >
      <Card className="w-full shadow-lg border-black/5">
        <CardHeader className="text-center pb-2">
           <div className="flex justify-center mb-6">
            {isRunning ? (
              <div className="relative">
                <CountdownCircleTimer
                  key={timerKey}
                  isPlaying={isRunning}
                  duration={intervalSec}
                  colors={['#406085', '#F7B801', '#A30000']}
                  colorsTime={[intervalSec, intervalSec * 0.3, 0]}
                  size={140}
                  strokeWidth={10}
                  trailColor="#e2e8f0"
                  onComplete={handleComplete}
                >
                  {({ remainingTime }) => (
                    <div className="text-3xl font-bold text-primary">{remainingTime}s</div>
                  )}
                </CountdownCircleTimer>
              </div>
            ) : (
              <div className="w-32 h-32 bg-secondary/10 rounded-full flex items-center justify-center text-primary shadow-inner">
                <RotateCcw size={48} className="opacity-50" />
              </div>
            )}
          </div>
          <CardTitle className="text-2xl font-bold text-primary">Intervall</CardTitle>
          <CardDescription>Periodic audio cues for training.</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 uppercase tracking-wider text-muted-foreground">
              Interval (Seconds)
            </label>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setIntervalSec(Math.max(1, intervalSec - 0.5))}
                disabled={isRunning}
                className="h-12 w-12 rounded-xl text-xl font-bold"
              >
                -
              </Button>
              <Input
                type="number"
                value={intervalSec}
                onChange={(e) => setIntervalSec(Math.max(0.1, parseFloat(e.target.value)))}
                disabled={isRunning}
                className="h-12 text-center text-2xl font-bold border-2 focus-visible:ring-offset-0 focus-visible:ring-primary/20"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => setIntervalSec(intervalSec + 0.5)}
                disabled={isRunning}
                className="h-12 w-12 rounded-xl text-xl font-bold"
              >
                +
              </Button>
            </div>
            
             <div className="flex gap-2 justify-center pt-2">
              {[2, 5, 10, 30].map(val => (
                 <Button 
                   key={val} 
                   variant="secondary" 
                   size="sm" 
                   onClick={() => setIntervalSec(val)}
                   disabled={isRunning}
                   className={intervalSec === val ? "bg-primary text-white hover:bg-primary/90" : ""}
                 >
                   {val}s
                 </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
             <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 uppercase tracking-wider text-muted-foreground">
              Auto-Stop Limit
            </label>
            <Input
              type="number"
              value={limitSec}
              onChange={(e) => setLimitSec(e.target.value)}
              placeholder="Optional (e.g. 60s)"
              disabled={isRunning}
              className="h-12 text-lg font-medium border-2"
            />
          </div>

          <div className="flex items-center justify-between p-4 border rounded-xl bg-card/50">
            <div className="flex items-center gap-2">
              <Volume2 className="h-4 w-4 text-primary" />
              <label htmlFor="volume-boost" className="text-sm font-medium cursor-pointer">
                Volume Boost
              </label>
            </div>
            <Switch
              id="volume-boost"
              checked={volumeBoost}
              onCheckedChange={setVolumeBoost}
            />
          </div>
        </CardContent>

        <CardFooter>
          <Button
            onClick={toggle}
            size="lg"
              className={cn(
              "w-full h-14 text-lg font-bold shadow-md transition-all",
              isRunning 
                ? "bg-mutedRed hover:bg-mutedRed/90 text-white" 
                : "bg-action hover:bg-action/90 text-white"
            )}
          >
             {isRunning ? (
               <>
                 <Pause className="mr-2 h-5 w-5" /> Stop
               </>
             ) : (
               <>
                 <Play className="mr-2 h-5 w-5" /> Start Timer
               </>
             )}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
