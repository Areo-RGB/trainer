import { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Sequence } from './types';
import { STORAGE_KEYS } from './constants';
import TimerInstance from './components/TimerInstance';
import SequenceTimer from './components/SequenceTimer';
import SequenceBuilder from './components/SequenceBuilder';
import ConfirmDialog from './components/ConfirmDialog';
import { IconPlus } from './icons';

export default function Timers() {
  const [sequences, setSequences] = useLocalStorage<Sequence[]>(
    STORAGE_KEYS.SEQUENCES,
    [],
  );
  const [showBuilder, setShowBuilder] = useState(false);
  const [sequenceToDelete, setSequenceToDelete] = useState<string | null>(null);

  const addSequence = (seq: Sequence) => {
    setSequences((prev) => [...prev, seq]);
    setShowBuilder(false);
  };

  const confirmDelete = () => {
    if (sequenceToDelete) {
      setSequences((prev) => prev.filter((s) => s.id !== sequenceToDelete));
      setSequenceToDelete(null);
    }
  };

  return (
    <div>
      <div className="flex flex-col items-center mb-12 relative animate-[fadeIn_0.3s_ease-out]">
        <h1 className="text-3xl font-bold text-center text-primary">Timers</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto animate-[fadeIn_0.4s_ease-out]">
        {/* Standard Timers */}
        <TimerInstance title="Custom Timer" color="blue" defaultDuration={60} />
        <TimerInstance
          title="Presets"
          color="orange"
          defaultDuration={30}
          presets={[15, 30, 45, 60]}
        />

        {/* Saved Sequences */}
        {sequences.map((seq) => (
          <SequenceTimer
            key={seq.id}
            sequence={seq}
            onDelete={(id) => setSequenceToDelete(id)}
          />
        ))}

        {/* Add Sequence Card */}
        <button
          onClick={() => setShowBuilder(true)}
          className="relative bg-canvas border-2 border-dashed border-subtle rounded-xl flex flex-col items-center justify-center min-h-[420px] text-secondary hover:border-action hover:text-action hover:bg-subtle/30 transition-all group"
          aria-label="Create new sequence"
        >
          <div className="w-16 h-16 rounded-full bg-subtle group-hover:bg-white flex items-center justify-center mb-4 transition-colors">
            <div className="w-8 h-8">
              <IconPlus />
            </div>
          </div>
          <h3 className="text-xl font-bold">Create Sequence</h3>
          <p className="text-sm opacity-70 mt-2">Build a custom loop of timers</p>
        </button>
      </div>

      {/* Builder Modal */}
      {showBuilder && (
        <SequenceBuilder onClose={() => setShowBuilder(false)} onSave={addSequence} />
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!sequenceToDelete}
        title="Delete Sequence"
        message="Are you sure you want to delete this timer sequence? This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => setSequenceToDelete(null)}
      />
    </div>
  );
}
