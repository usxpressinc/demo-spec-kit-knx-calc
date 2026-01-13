import { useState, useCallback } from 'react';
import { Box, TextField, IconButton, Alert } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

interface FunctionInputProps {
  onAddFunction: (expression: string) => { success: boolean; error?: string };
  disabled?: boolean;
}

export function FunctionInput({ onAddFunction, disabled = false }: FunctionInputProps) {
  const [expression, setExpression] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(() => {
    if (!expression.trim()) return;

    const result = onAddFunction(expression.trim());
    if (result.success) {
      setExpression('');
      setError(null);
    } else {
      setError(result.error || 'Invalid expression');
    }
  }, [expression, onAddFunction]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
      }
    },
    [handleSubmit]
  );

  return (
    <Box data-testid="function-input">
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Enter function (e.g., x^2, sin(x))"
          value={expression}
          onChange={(e) => {
            setExpression(e.target.value);
            setError(null);
          }}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          error={!!error}
          sx={{
            '& .MuiInputBase-input': {
              fontFamily: 'monospace',
            },
          }}
        />
        <IconButton
          color="primary"
          onClick={handleSubmit}
          disabled={disabled || !expression.trim()}
          data-testid="add-function-button"
        >
          <AddIcon />
        </IconButton>
      </Box>
      {error && (
        <Alert severity="error" sx={{ mt: 1 }} data-testid="function-error">
          {error}
        </Alert>
      )}
    </Box>
  );
}
