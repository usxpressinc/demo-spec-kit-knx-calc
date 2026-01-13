import { ToggleButtonGroup, ToggleButton } from '@mui/material';
import type { CalculatorMode } from '../../types';

interface ModeToggleProps {
  currentMode: CalculatorMode;
  onModeChange: (mode: CalculatorMode) => void;
}

export function ModeToggle({ currentMode, onModeChange }: ModeToggleProps) {
  const handleChange = (_: React.MouseEvent<HTMLElement>, newMode: CalculatorMode | null) => {
    if (newMode !== null) {
      onModeChange(newMode);
    }
  };

  return (
    <ToggleButtonGroup
      value={currentMode}
      exclusive
      onChange={handleChange}
      aria-label="calculator mode"
      data-testid="mode-toggle"
    >
      <ToggleButton value="scientific" aria-label="scientific mode">
        Scientific
      </ToggleButton>
      <ToggleButton value="graphing" aria-label="graphing mode">
        Graphing
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
