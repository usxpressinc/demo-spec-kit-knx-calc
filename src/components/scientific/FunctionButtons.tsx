import { Box, Button, Grid } from '@mui/material';
import type { AngleUnit } from '../../types';

interface FunctionButtonsProps {
  onFunction: (fn: string) => void;
  angleUnit: AngleUnit;
}

interface FunctionKey {
  label: string;
  value: string;
  testId: string;
}

const FUNCTION_KEYS: FunctionKey[][] = [
  [
    { label: 'sin⁻¹', value: 'asin(', testId: 'key-asin' },
    { label: 'cos⁻¹', value: 'acos(', testId: 'key-acos' },
    { label: 'tan⁻¹', value: 'atan(', testId: 'key-atan' },
  ],
  [
    { label: 'x²', value: '^2', testId: 'key-square' },
    { label: 'x³', value: '^3', testId: 'key-cube' },
    { label: '|x|', value: 'abs(', testId: 'key-abs' },
  ],
  [
    { label: '10ˣ', value: '10^', testId: 'key-10power' },
    { label: 'eˣ', value: 'e^', testId: 'key-epower' },
    { label: 'mod', value: ' mod ', testId: 'key-mod' },
  ],
];

export function FunctionButtons({ onFunction, angleUnit }: FunctionButtonsProps) {
  return (
    <Box data-testid="function-buttons" sx={{ width: '100%' }}>
      <Box sx={{ mb: 1, fontSize: '0.75rem', color: 'text.secondary' }}>
        Mode: {angleUnit === 'radians' ? 'Radians' : 'Degrees'}
      </Box>
      {FUNCTION_KEYS.map((row, rowIndex) => (
        <Grid container spacing={0.5} key={rowIndex} sx={{ mb: 0.5 }}>
          {row.map((key) => (
            <Grid size={{ xs: 4 }} key={key.testId}>
              <Button
                fullWidth
                variant="outlined"
                size="small"
                onClick={() => onFunction(key.value)}
                data-testid={key.testId}
                sx={{
                  minHeight: 36,
                  fontSize: '0.875rem',
                }}
              >
                {key.label}
              </Button>
            </Grid>
          ))}
        </Grid>
      ))}
    </Box>
  );
}
