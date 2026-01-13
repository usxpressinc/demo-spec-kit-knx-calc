import { Box, IconButton, Tooltip } from '@mui/material';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';
import RestartAltIcon from '@mui/icons-material/RestartAlt';

interface GraphControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
}

export function GraphControls({ onZoomIn, onZoomOut, onReset }: GraphControlsProps) {
  return (
    <Box
      data-testid="graph-controls"
      sx={{
        display: 'flex',
        gap: 0.5,
        justifyContent: 'center',
      }}
    >
      <Tooltip title="Zoom In">
        <IconButton
          size="small"
          onClick={onZoomIn}
          data-testid="zoom-in-button"
        >
          <ZoomInIcon />
        </IconButton>
      </Tooltip>
      <Tooltip title="Zoom Out">
        <IconButton
          size="small"
          onClick={onZoomOut}
          data-testid="zoom-out-button"
        >
          <ZoomOutIcon />
        </IconButton>
      </Tooltip>
      <Tooltip title="Reset View">
        <IconButton
          size="small"
          onClick={onReset}
          data-testid="reset-view-button"
        >
          <RestartAltIcon />
        </IconButton>
      </Tooltip>
    </Box>
  );
}
