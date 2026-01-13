import { Box } from '@mui/material';
import Button from './Button';

interface KeypadProps {
  onDigit: (digit: string) => void;
  onOperator: (operator: string) => void;
  onDecimal: () => void;
  onEquals: () => void;
  onClear: () => void;
}

function Keypad({ onDigit, onOperator, onDecimal, onEquals, onClear }: KeypadProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 1,
      }}
    >
      <Button label="C" variant="clear" onClick={onClear} />
      <Button label="±" disabled />
      <Button label="%" disabled />
      <Button label="/" variant="operator" onClick={() => onOperator('/')} />
      <Button label="7" onClick={() => onDigit('7')} />
      <Button label="8" onClick={() => onDigit('8')} />
      <Button label="9" onClick={() => onDigit('9')} />
      <Button label="*" variant="operator" onClick={() => onOperator('*')} />
      <Button label="4" onClick={() => onDigit('4')} />
      <Button label="5" onClick={() => onDigit('5')} />
      <Button label="6" onClick={() => onDigit('6')} />
      <Button label="-" variant="operator" onClick={() => onOperator('-')} />
      <Button label="1" onClick={() => onDigit('1')} />
      <Button label="2" onClick={() => onDigit('2')} />
      <Button label="3" onClick={() => onDigit('3')} />
      <Button label="+" variant="operator" onClick={() => onOperator('+')} />
      <Button label="0" gridSpan={2} onClick={() => onDigit('0')} />
      <Button label="." onClick={onDecimal} />
      <Button label="=" variant="equals" onClick={onEquals} />
    </Box>
  );
}

export default Keypad;
