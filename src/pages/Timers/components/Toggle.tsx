import React from 'react';

interface ToggleProps {
  enabled: boolean;
  onChange: (enabled: boolean) => void;
  activeClass?: string;
  label?: string; // For accessibility
}

const Toggle: React.FC<ToggleProps> = ({
  enabled,
  onChange,
  activeClass = 'bg-action',
  label,
}) => {
  return (
    <button
      role="switch"
      aria-checked={enabled}
      aria-label={label}
      onClick={() => onChange(!enabled)}
      className={`w-12 h-7 rounded-full transition-colors relative ${
        enabled ? activeClass : 'bg-subtle'
      }`}
    >
      <div
        className={`w-5 h-5 bg-white rounded-full shadow-sm absolute top-1 transition-transform ${
          enabled ? 'left-6' : 'left-1'
        }`}
      />
    </button>
  );
};

export default Toggle;
