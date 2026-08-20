'use client';

import { Direction } from '@/game/types';

interface ControlsProps {
  onDirection: (direction: Direction) => void;
}

interface DpadButtonProps {
  label: string;
  direction: Direction;
  onPress: (direction: Direction) => void;
}

function DpadButton({ label, direction, onPress }: DpadButtonProps) {
  return (
    <button
      className="dpad-button"
      onMouseDown={() => onPress(direction)}
      onTouchStart={(e) => {
        e.preventDefault();
        onPress(direction);
      }}
    >
      {label}
    </button>
  );
}

export function Controls({ onDirection }: ControlsProps) {
  return (
    <div className="mobile-only w-full flex flex-col items-center gap-2 mt-2">
      <div className="flex items-center justify-center">
        <DpadButton label="↑" direction="UP" onPress={onDirection} />
      </div>
      <div className="flex items-center justify-center gap-2">
        <DpadButton label="←" direction="LEFT" onPress={onDirection} />
        <DpadButton label="↓" direction="DOWN" onPress={onDirection} />
        <DpadButton label="→" direction="RIGHT" onPress={onDirection} />
      </div>
    </div>
  );
}
