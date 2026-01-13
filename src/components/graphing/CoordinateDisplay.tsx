import { Box, Typography } from '@mui/material';

interface CoordinateDisplayProps {
  x: number | null;
  y: number | null;
  visible?: boolean;
}

export function CoordinateDisplay({ x, y, visible = true }: CoordinateDisplayProps) {
  if (!visible || x === null || y === null) {
    return null;
  }

  const formatNumber = (n: number): string => {
    if (Math.abs(n) >= 1000 || (Math.abs(n) < 0.01 && n !== 0)) {
      return n.toExponential(2);
    }
    return n.toFixed(2);
  };

  return (
    <Box
      data-testid="coordinate-display"
      sx={{
        display: 'flex',
        gap: 2,
        justifyContent: 'center',
        py: 0.5,
        bgcolor: 'background.paper',
        borderRadius: 1,
      }}
    >
      <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
        x: {formatNumber(x)}
      </Typography>
      <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
        y: {formatNumber(y)}
      </Typography>
    </Box>
  );
}
