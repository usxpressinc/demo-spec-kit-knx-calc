import { Box, Button, Typography } from '@mui/material';
import type { GraphScale } from '../../types/graph';

interface ScaleControlsProps {
  scale: GraphScale;
  onScaleChange: (scale: GraphScale) => void;
}

export function ScaleControls({ scale, onScaleChange }: ScaleControlsProps) {
  const toggleXScale = () => {
    onScaleChange({
      ...scale,
      xScale: scale.xScale === 'linear' ? 'logarithmic' : 'linear',
    });
  };

  const toggleYScale = () => {
    onScaleChange({
      ...scale,
      yScale: scale.yScale === 'linear' ? 'logarithmic' : 'linear',
    });
  };

  return (
    <Box
      data-testid="scale-controls"
      sx={{
        display: 'flex',
        gap: 2,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <Typography variant="caption">X:</Typography>
        <Button
          size="small"
          variant="outlined"
          onClick={toggleXScale}
          data-testid="x-scale-toggle"
          sx={{ minWidth: 60, fontSize: '0.75rem' }}
        >
          {scale.xScale === 'linear' ? 'Linear' : 'Log'}
        </Button>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <Typography variant="caption">Y:</Typography>
        <Button
          size="small"
          variant="outlined"
          onClick={toggleYScale}
          data-testid="y-scale-toggle"
          sx={{ minWidth: 60, fontSize: '0.75rem' }}
        >
          {scale.yScale === 'linear' ? 'Linear' : 'Log'}
        </Button>
      </Box>
    </Box>
  );
}
