import { Box, Typography } from '@mui/material';

interface DisplayProps {
  value: string;
}

function Display({ value }: DisplayProps) {
  return (
    <Box
      data-testid="calculator-display"
      sx={{
        bgcolor: 'background.default',
        p: 2,
        borderRadius: 1,
        textAlign: 'right',
        minHeight: 60,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
      }}
    >
      <Typography
        variant="h4"
        component="div"
        sx={{
          fontFamily: 'monospace',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}

export default Display;
