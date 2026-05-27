import React from 'react';
import { Plus } from 'lucide-react';

interface FabProps {
  onClick: () => void;
  className?: string;
  disabled?: boolean;
}

export function Fab({ onClick, className, disabled }: FabProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`fab ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className || ''}`}
      aria-label="Create new confession"
    >
      <Plus className="h-6 w-6" />
    </button>
  );
}
