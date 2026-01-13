import { Box, Paper, Typography, Chip } from '@mui/material';
import type { AngleUnit } from '../../types';

interface DisplayProps {
  expression: string;
  result: string | null;
  error: string | null;
  angleUnit: AngleUnit;
  onAngleUnitChange: (unit: AngleUnit) => void;
}

export function Display({
  expression,
  result,
  error,
  angleUnit,
  onAngleUnitChange,
}: DisplayProps) {
  const handleAngleToggle = () => {
    onAngleUnitChange(angleUnit === 'radians' ? 'degrees' : 'radians');
  };

  return (
    <Paper
      elevation={0}
      data-testid="display"
      sx={{
        p: 2,
        bgcolor: 'background.paper',
        borderRadius: 1,
        minHeight: 80,
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box sx={{ flex: 1, overflow: 'hidden' }}>
          <Typography
            variant="body2"
            color="text.secondary"
            data-testid="display-expression"
            sx={{
              fontFamily: 'monospace',
              minHeight: 24,
              wordBreak: 'break-all',
            }}
          >
            {expression || '\u00A0'}
          </Typography>
          {error ? (
            <Typography
              variant="h5"
              color="error"
              data-testid="display-error"
              sx={{ fontFamily: 'monospace' }}
            >
              {error}
            </Typography>
          ) : (
            <Typography
              variant="h4"
              data-testid="display-result"
              sx={{
                fontFamily: 'monospace',
                fontWeight: 500,
                wordBreak: 'break-all',
              }}
            >
              {result ?? '0'}
            </Typography>
          )}
        </Box>
        <Chip
          label={angleUnit === 'radians' ? 'RAD' : 'DEG'}
          size="small"
          onClick={handleAngleToggle}
          data-testid="angle-unit-toggle"
          sx={{ ml: 1, cursor: 'pointer' }}
        />
      </Box>
    </Paper>
  );
}
