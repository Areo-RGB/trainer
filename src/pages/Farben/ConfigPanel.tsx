import React from 'react';
import { IconPalette, IconRepeat, IconTrash } from '../../components/Icons';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Switch } from '../../components/ui/switch';
import { Slider } from '../../components/ui/slider';
import { Label } from '../../components/ui/label';
import { Volume2 } from 'lucide-react';

interface ConfigPanelProps {
  noColors: boolean;
  setNoColors: (value: boolean) => void;
  preventDuplicateWords: boolean;
  setPreventDuplicateWords: (value: boolean) => void;
  playSoundOnChange: boolean;
  setPlaySoundOnChange: (value: boolean) => void;
  intervalMs: number;
  setIntervalMs: (value: number) => void;
  customLabels: string[];
  handleLabelChange: (index: number, value: string) => void;
  removeLabel: (index: number) => void;
  onStart: () => void;
}

const ConfigPanel: React.FC<ConfigPanelProps> = ({
  noColors,
  setNoColors,
  preventDuplicateWords,
  setPreventDuplicateWords,
  playSoundOnChange,
  setPlaySoundOnChange,
  intervalMs,
  setIntervalMs,
  customLabels,
  handleLabelChange,
  removeLabel,
  onStart,
}) => {
  return (
    <div className="w-full h-full overflow-y-auto bg-canvas p-4 md:p-8 flex items-center justify-center">
      <Card className="w-full max-w-2xl shadow-lg border-black/5">
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-3xl font-black text-primary mb-2">Farben Setup</CardTitle>
          <CardDescription>Configure your color training session</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* No Colors Toggle */}
          <div className="flex items-center justify-between p-4 bg-card/50 rounded-xl border border-border/40">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-surface rounded-lg border border-border/50 text-secondary">
                <div className="w-5 h-5">
                  <IconPalette />
                </div>
              </div>
              <div>
                <Label className="text-base font-semibold text-primary block">No Colors</Label>
                <p className="text-xs text-secondary">Only text on dark background</p>
              </div>
            </div>
            <Switch checked={noColors} onCheckedChange={setNoColors} />
          </div>

          {/* No Duplicates Toggle */}
          <div className="flex items-center justify-between p-4 bg-card/50 rounded-xl border border-border/40">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-surface rounded-lg border border-border/50 text-secondary">
                <div className="w-5 h-5">
                  <IconRepeat />
                </div>
              </div>
              <div>
                <Label className="text-base font-semibold text-primary block">No Duplicates</Label>
                <p className="text-xs text-secondary">Prevent same word appearing twice in a row</p>
              </div>
            </div>
            <Switch checked={preventDuplicateWords} onCheckedChange={setPreventDuplicateWords} />
          </div>

          {/* Sound on Change Toggle */}
          <div className="flex items-center justify-between p-4 bg-card/50 rounded-xl border border-border/40">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-surface rounded-lg border border-border/50 text-secondary">
                <div className="w-5 h-5 flex items-center justify-center">
                  <Volume2 size={20} />
                </div>
              </div>
              <div>
                <Label className="text-base font-semibold text-primary block">Sound on Change</Label>
                <p className="text-xs text-secondary">Play a beep when color changes</p>
              </div>
            </div>
            <Switch checked={playSoundOnChange} onCheckedChange={setPlaySoundOnChange} />
          </div>

          {/* Interval Slider */}
          <div className="space-y-4 pt-2">
            <div className="flex justify-between items-center">
              <Label className="text-base font-semibold text-primary">Interval Speed</Label>
              <span className="text-sm font-mono bg-subtle px-2 py-1 rounded text-primary">
                {intervalMs}ms
              </span>
            </div>
            <Slider
              min={250}
              max={5000}
              step={250}
              value={[intervalMs]}
              onValueChange={(vals) => setIntervalMs(vals[0])}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-secondary">
              <span>Fast (0.25s)</span>
              <span>Slow (5s)</span>
            </div>
          </div>

          {/* Custom Words */}
          <div className="space-y-4 pt-2">
            <Label className="text-base font-semibold text-primary block">Custom Words</Label>
            <p className="text-xs text-secondary -mt-3 mb-2">
              Enter words to display (e.g., Left, Right).
            </p>
            <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
              {customLabels.map((label, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={label}
                    onChange={(e) => handleLabelChange(index, e.target.value)}
                    placeholder={index === customLabels.length - 1 ? 'Add new word...' : 'Word'}
                    className="flex-1"
                  />
                  {index < customLabels.length - 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeLabel(index)}
                      className="text-secondary hover:text-destructive hover:bg-destructive/10"
                    >
                      <IconTrash />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <Button
            onClick={onStart}
            className="w-full h-14 text-lg font-bold bg-action hover:bg-action/90 text-white shadow-md mt-4"
          >
            Start Training
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ConfigPanel;
