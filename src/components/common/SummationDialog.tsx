import { useState, useCallback, useMemo } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
  Alert,
} from '@mui/material';
import { SummationCalculator } from '../../services/summationCalculator';
import type { SummationResult } from '../../types/graph';

interface SummationDialogProps {
  open: boolean;
  onClose: () => void;
  onUseResult: (result: number) => void;
}

export function SummationDialog({ open, onClose, onUseResult }: SummationDialogProps) {
  const [expression, setExpression] = useState('');
  const [indexVariable, setIndexVariable] = useState('i');
  const [lowerBound, setLowerBound] = useState('');
  const [upperBound, setUpperBound] = useState('');
  const [result, setResult] = useState<SummationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const calculator = useMemo(() => new SummationCalculator(), []);

  const handleClose = useCallback(() => {
    setExpression('');
    setIndexVariable('i');
    setLowerBound('');
    setUpperBound('');
    setResult(null);
    setError(null);
    onClose();
  }, [onClose]);

  const handleCalculate = useCallback(() => {
    setError(null);
    setResult(null);

    const lower = parseInt(lowerBound, 10);
    const upper = parseInt(upperBound, 10);

    if (isNaN(lower) || isNaN(upper)) {
      setError('Please enter valid integer bounds');
      return;
    }

    if (!expression.trim()) {
      setError('Please enter an expression');
      return;
    }

    if (!indexVariable.trim()) {
      setError('Please enter an index variable');
      return;
    }

    const calcResult = calculator.calculate({
      expression: expression.trim(),
      indexVariable: indexVariable.trim(),
      lowerBound: lower,
      upperBound: upper,
    });

    if (calcResult.isError) {
      setError(calcResult.errorMessage || 'Calculation failed');
    } else {
      setResult(calcResult);
    }
  }, [expression, indexVariable, lowerBound, upperBound, calculator]);

  const handleUseResult = useCallback(() => {
    if (result && !result.isError) {
      onUseResult(result.value);
      handleClose();
    }
  }, [result, onUseResult, handleClose]);

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      data-testid="summation-dialog"
    >
      <DialogTitle>
        Summation (Σ)
      </DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Calculate Σ expression from lower to upper bound
          </Typography>

          <TextField
            label="Expression"
            placeholder="e.g., i^2, 1/i, sin(i)"
            value={expression}
            onChange={(e) => setExpression(e.target.value)}
            fullWidth
            data-testid="summation-expression"
          />

          <TextField
            label="Index Variable"
            placeholder="e.g., i, n, k"
            value={indexVariable}
            onChange={(e) => setIndexVariable(e.target.value)}
            fullWidth
            data-testid="summation-index"
          />

          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              label="Lower Bound"
              placeholder="e.g., 1"
              value={lowerBound}
              onChange={(e) => setLowerBound(e.target.value)}
              type="number"
              fullWidth
              data-testid="summation-lower-bound"
            />
            <TextField
              label="Upper Bound"
              placeholder="e.g., 10"
              value={upperBound}
              onChange={(e) => setUpperBound(e.target.value)}
              type="number"
              fullWidth
              data-testid="summation-upper-bound"
            />
          </Box>

          {error && (
            <Alert severity="error" data-testid="summation-error">
              {error}
            </Alert>
          )}

          {result && !result.isError && (
            <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Result ({result.iterationCount} iterations):
              </Typography>
              <Typography
                variant="h5"
                fontWeight="bold"
                data-testid="summation-result"
              >
                {result.value}
              </Typography>
            </Box>
          )}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} data-testid="cancel-summation-button">
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleCalculate}
          disabled={!expression || !indexVariable || !lowerBound || !upperBound}
          data-testid="calculate-summation-button"
        >
          Calculate
        </Button>
        {result && !result.isError && (
          <Button
            variant="contained"
            color="success"
            onClick={handleUseResult}
            data-testid="use-summation-result-button"
          >
            Use Result
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
