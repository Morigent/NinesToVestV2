import { useState } from 'react';

interface ToggleSwitchProps {
  initialChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export default function ToggleSwitch({ initialChecked = false, onChange }: ToggleSwitchProps) {
  const [checked, setChecked] = useState(initialChecked);

  const toggle = () => {
    const newChecked = !checked;
    setChecked(newChecked);
    if (onChange) onChange(newChecked);
  };

  if (checked) {
    return (
      <button 
        aria-checked="true" 
        className="relative w-11 h-6 rounded-full bg-primary shrink-0 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background" 
        role="switch"
        onClick={toggle}
      >
        <span className="absolute right-1 top-1 w-4 h-4 bg-on-primary rounded-full transition-transform transform"></span>
      </button>
    );
  }

  return (
    <button 
      aria-checked="false" 
      className="relative w-11 h-6 rounded-full bg-surface-container-highest border border-outline-variant/50 shrink-0 transition-colors focus:outline-none" 
      role="switch"
      onClick={toggle}
    >
      <span className="absolute left-1 top-1 w-4 h-4 bg-on-surface-variant rounded-full transition-transform transform"></span>
    </button>
  );
}
