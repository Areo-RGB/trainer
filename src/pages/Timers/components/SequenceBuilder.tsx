import React, { useState, useEffect, useId } from 'react';
import { Sequence, Step } from '../types';
import { TIMER_CONSTANTS } from '../constants';
import { IconClose, IconPlus, IconTrash, IconLoop } from '../icons';
import Toggle from './Toggle';

interface SequenceBuilderProps {
  onClose: () => void;
  onSave: (seq: Sequence) => void;
}

const SequenceBuilder: React.FC<SequenceBuilderProps> = ({ onClose, onSave }) => {
  const [name, setName] = useState('');
  const [currentDuration, setCurrentDuration] = useState(TIMER_CONSTANTS.DEFAULT_DURATION);
  const [steps, setSteps] = useState<Step[]>([]);
  const [loop, setLoop] = useState(false);
  const [loopCount, setLoopCount] = useState<string>('');

  const nameId = useId();
  const loopCountId = useId();

  // Trap escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden'; // Prevent background scroll

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const addStep = () => {
    if (currentDuration < TIMER_CONSTANTS.MIN_DURATION) return;
    setSteps((prev) => [
      ...prev,
      { id: crypto.randomUUID(), duration: currentDuration },
    ]);
  };

  const removeStep = (idx: number) => {
    setSteps((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSave = () => {
    if (!name.trim() || steps.length === 0) return;
    onSave({
      id: crypto.randomUUID(),
      name,
      steps,
      loop,
      loopCount: loop && loopCount ? parseInt(loopCount, 10) : undefined,
    });
    onClose();
  };

  const updateDuration = (val: number) => {
    setCurrentDuration(Math.max(TIMER_CONSTANTS.MIN_STEP_DURATION, val));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-[fadeIn_0.2s_ease-out]">
      <div className="w-full max-w-lg bg-surface rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-black/5 flex justify-between items-center bg-canvas">
          <h2 className="text-xl font-bold">Create Sequence</h2>
          <button
            onClick={onClose}
            className="text-secondary hover:text-primary"
            aria-label="Close modal"
          >
            <IconClose />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          <div className="mb-6">
            <label
              htmlFor={nameId}
              className="block text-sm font-semibold text-secondary mb-2"
            >
              Sequence Name
            </label>
            <input
              id={nameId}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. HIIT Workout"
              className="w-full p-3 rounded-xl bg-canvas border border-transparent focus:border-action focus:ring-0 outline-none transition-all"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-secondary mb-2">
              Add Timer Step
            </label>
            <div className="flex gap-4 items-center bg-canvas p-3 rounded-xl">
              <button
                onClick={() => updateDuration(currentDuration - 5)}
                className="w-10 h-10 rounded-lg bg-surface hover:bg-subtle font-bold text-xl"
                aria-label="Decrease step duration"
              >
                -
              </button>
              <div className="flex-1 text-center font-mono text-2xl font-bold">
                {currentDuration}s
              </div>
              <button
                onClick={() => updateDuration(currentDuration + 5)}
                className="w-10 h-10 rounded-lg bg-surface hover:bg-subtle font-bold text-xl"
                aria-label="Increase step duration"
              >
                +
              </button>
              <button
                onClick={addStep}
                className="bg-action text-white p-3 rounded-lg hover:bg-[#406085] transition-colors flex items-center gap-2"
              >
                <div className="w-5 h-5">
                  <IconPlus />
                </div>
                <span className="text-sm font-bold">Add</span>
              </button>
            </div>
          </div>

          <div className="mb-6 bg-canvas p-4 rounded-xl flex flex-col gap-4 transition-all">
            <div
              className="flex items-center justify-between cursor-pointer"
              onClick={() => setLoop(!loop)}
            >
              <div className="flex items-center gap-2">
                <div className="text-secondary">
                  <IconLoop />
                </div>
                <span className="font-semibold text-secondary">Loop Sequence</span>
              </div>
              <Toggle enabled={loop} onChange={setLoop} label="Loop Sequence" />
            </div>

            {loop && (
              <div className="animate-[fadeIn_0.2s_ease-out] border-t border-black/5 pt-4">
                <label
                  htmlFor={loopCountId}
                  className="block text-sm font-semibold text-secondary mb-2"
                >
                  Loop Count (empty = infinite)
                </label>
                <input
                  id={loopCountId}
                  type="number"
                  min="1"
                  value={loopCount}
                  onChange={(e) => setLoopCount(e.target.value)}
                  placeholder="∞"
                  className="w-full p-3 rounded-xl bg-surface border border-transparent focus:border-action focus:ring-0 outline-none transition-all"
                />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-secondary">
              Sequence Steps ({steps.length})
            </label>
            {steps.length === 0 && (
              <div className="text-center py-8 text-secondary bg-canvas/50 rounded-xl border-2 border-dashed border-black/5">
                No steps added yet
              </div>
            )}
            {steps.map((step, idx) => (
              <div
                key={step.id}
                className="flex items-center justify-between p-3 bg-canvas rounded-xl animate-[fadeIn_0.2s_ease-out]"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-subtle flex items-center justify-center text-xs font-bold text-secondary">
                    {idx + 1}
                  </span>
                  <span className="font-mono font-bold text-lg">{step.duration}s</span>
                </div>
                <button
                  onClick={() => removeStep(idx)}
                  className="text-secondary hover:text-mutedRed p-2"
                  aria-label={`Remove step ${idx + 1}`}
                >
                  <IconTrash />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border-t border-black/5 bg-canvas flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-3 rounded-xl font-medium text-secondary hover:bg-subtle transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!name.trim() || steps.length === 0}
            className="px-6 py-3 rounded-xl font-medium text-white bg-action hover:bg-[#406085] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            Save Sequence
          </button>
        </div>
      </div>
    </div>
  );
};

export default SequenceBuilder;
