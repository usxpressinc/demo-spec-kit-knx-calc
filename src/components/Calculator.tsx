import { Box, Paper } from '@mui/material';
import Display from './Display';
import Keypad from './Keypad';
import { useCalculator } from '../hooks/useCalculator';

function Calculator() {
  const { state, dispatch } = useCalculator();

  const handleDigit = (digit: string) => {
    dispatch({ type: 'DIGIT', payload: digit });
  };

  const handleOperator = (operator: string) => {
    dispatch({ type: 'OPERATOR', payload: operator });
  };

  const handleDecimal = () => {
    dispatch({ type: 'DECIMAL' });
  };

  const handleEquals = () => {
    dispatch({ type: 'EQUALS' });
  };

  const handleClear = () => {
    dispatch({ type: 'CLEAR' });
  };

  return (
    <Paper
      elevation={8}
      sx={{
        p: 2,
        borderRadius: 2,
        minWidth: 320,
        maxWidth: 400,
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Display value={state.display} />
        <Keypad
          onDigit={handleDigit}
          onOperator={handleOperator}
          onDecimal={handleDecimal}
          onEquals={handleEquals}
          onClear={handleClear}
        />
      </Box>
    </Paper>
  );
}

export default Calculator;
