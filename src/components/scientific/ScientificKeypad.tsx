import { Box, Button, Grid } from '@mui/material';

interface ScientificKeypadProps {
  onInput: (value: string) => void;
  onEvaluate: () => void;
  onClear: () => void;
  onBackspace: () => void;
  disabled?: boolean;
}

interface KeyConfig {
  label: string;
  value: string;
  testId: string;
  color?: 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success';
  variant?: 'contained' | 'outlined' | 'text';
}

const KEYS: KeyConfig[][] = [
  [
    { label: 'sin', value: 'sin(', testId: 'key-sin' },
    { label: 'cos', value: 'cos(', testId: 'key-cos' },
    { label: 'tan', value: 'tan(', testId: 'key-tan' },
    { label: '(', value: '(', testId: 'key-open-paren' },
    { label: ')', value: ')', testId: 'key-close-paren' },
  ],
  [
    { label: 'log', value: 'log10(', testId: 'key-log' },
    { label: 'ln', value: 'log(', testId: 'key-ln' },
    { label: 'xʸ', value: '^', testId: 'key-power' },
    { label: '√', value: 'sqrt(', testId: 'key-sqrt' },
    { label: '!', value: '!', testId: 'key-factorial' },
  ],
  [
    { label: '7', value: '7', testId: 'key-7' },
    { label: '8', value: '8', testId: 'key-8' },
    { label: '9', value: '9', testId: 'key-9' },
    { label: '÷', value: '/', testId: 'key-divide' },
    { label: 'C', value: 'clear', testId: 'key-clear', color: 'error' },
  ],
  [
    { label: '4', value: '4', testId: 'key-4' },
    { label: '5', value: '5', testId: 'key-5' },
    { label: '6', value: '6', testId: 'key-6' },
    { label: '×', value: '*', testId: 'key-multiply' },
    { label: '⌫', value: 'backspace', testId: 'key-backspace' },
  ],
  [
    { label: '1', value: '1', testId: 'key-1' },
    { label: '2', value: '2', testId: 'key-2' },
    { label: '3', value: '3', testId: 'key-3' },
    { label: '−', value: '-', testId: 'key-minus' },
    { label: 'π', value: 'pi', testId: 'key-pi' },
  ],
  [
    { label: '0', value: '0', testId: 'key-0' },
    { label: '.', value: '.', testId: 'key-decimal' },
    { label: 'e', value: 'e', testId: 'key-e' },
    { label: '+', value: '+', testId: 'key-plus' },
    { label: '=', value: 'equals', testId: 'key-equals', color: 'primary', variant: 'contained' },
  ],
];

export function ScientificKeypad({
  onInput,
  onEvaluate,
  onClear,
  onBackspace,
  disabled = false,
}: ScientificKeypadProps) {
  const handleKeyPress = (key: KeyConfig) => {
    if (key.value === 'clear') {
      onClear();
    } else if (key.value === 'backspace') {
      onBackspace();
    } else if (key.value === 'equals') {
      onEvaluate();
    } else {
      onInput(key.value);
    }
  };

  return (
    <Box data-testid="scientific-keypad" sx={{ width: '100%' }}>
      {KEYS.map((row, rowIndex) => (
        <Grid container spacing={0.5} key={rowIndex} sx={{ mb: 0.5 }}>
          {row.map((key) => (
            <Grid size={{ xs: 12 / row.length }} key={key.testId}>
              <Button
                fullWidth
                variant={key.variant || 'outlined'}
                color={key.color || 'inherit'}
                onClick={() => handleKeyPress(key)}
                disabled={disabled}
                data-testid={key.testId}
                sx={{
                  minHeight: 48,
                  fontSize: '1rem',
                  fontWeight: 500,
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
