import { useState, useCallback } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import type { GraphFunction, IntegralConfig, IntegralResult } from '../../types/graph';

interface IntegralPanelProps {
  functions: GraphFunction[];
  onCalculate: (config: IntegralConfig) => IntegralResult;
  result: IntegralResult | null;
  onClear: () => void;
}

export function IntegralPanel({
  functions,
  onCalculate,
  result,
  onClear,
}: IntegralPanelProps) {
  const [selectedFunctionId, setSelectedFunctionId] = useState<string>('');
  const [lowerBound, setLowerBound] = useState<string>('');
  const [upperBound, setUpperBound] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const validFunctions = functions.filter((fn) => fn.isValid && fn.visible);

  const handleCalculate = useCallback(() => {
    setError(null);

    const lower = parseFloat(lowerBound);
    const upper = parseFloat(upperBound);

    if (isNaN(lower) || isNaN(upper)) {
      setError('Please enter valid numeric bounds');
      return;
    }

    if (lower >= upper) {
      setError('Lower bound must be less than upper bound');
      return;
    }

    const selectedFunction = functions.find((fn) => fn.id === selectedFunctionId);
    if (!selectedFunction) {
      setError('Please select a function');
      return;
    }

    const config: IntegralConfig = {
      functionId: selectedFunctionId,
      expression: selectedFunction.expression,
      lowerBound: lower,
      upperBound: upper,
      isActive: true,
    };

    const calcResult = onCalculate(config);
    if (calcResult.isError) {
      setError(calcResult.errorMessage || 'Calculation failed');
    }
  }, [lowerBound, upperBound, selectedFunctionId, functions, onCalculate]);

  const handleClear = useCallback(() => {
    setLowerBound('');
    setUpperBound('');
    setError(null);
    onClear();
  }, [onClear]);

  return (
    <Box data-testid="integral-panel" sx={{ p: 1 }}>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        Definite Integral
      </Typography>

      <FormControl fullWidth size="small" sx={{ mb: 1 }}>
        <InputLabel>Function</InputLabel>
        <Select
          value={selectedFunctionId}
          label="Function"
          onChange={(e) => setSelectedFunctionId(e.target.value)}
          data-testid="integral-function-select"
        >
          {validFunctions.map((fn, index) => (
            <MenuItem key={fn.id} value={fn.id}>
              y{index + 1} = {fn.expression}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
        <TextField
          size="small"
          label="Lower (a)"
          value={lowerBound}
          onChange={(e) => setLowerBound(e.target.value)}
          data-testid="integral-lower-bound"
          sx={{ flex: 1 }}
        />
        <TextField
          size="small"
          label="Upper (b)"
          value={upperBound}
          onChange={(e) => setUpperBound(e.target.value)}
          data-testid="integral-upper-bound"
          sx={{ flex: 1 }}
        />
      </Box>

      <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
        <Button
          variant="contained"
          size="small"
          onClick={handleCalculate}
          disabled={!selectedFunctionId || !lowerBound || !upperBound}
          data-testid="calculate-integral-button"
        >
          Calculate
        </Button>
        <Button
          variant="outlined"
          size="small"
          onClick={handleClear}
          data-testid="clear-integral-button"
        >
          Clear
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 1 }} data-testid="integral-error">
          {error}
        </Alert>
      )}

      {result && !result.isError && (
        <Box sx={{ bgcolor: 'background.paper', p: 1, borderRadius: 1 }}>
          <Typography variant="body2">
            ∫ f(x) dx ={' '}
            <Typography
              component="span"
              variant="body1"
              fontWeight="bold"
              data-testid="integral-result"
            >
              {result.value.toFixed(4)}
            </Typography>
          </Typography>
        </Box>
      )}
    </Box>
  );
}
