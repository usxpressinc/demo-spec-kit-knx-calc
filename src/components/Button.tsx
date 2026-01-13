import { Button as MuiButton } from '@mui/material';

interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: 'digit' | 'operator' | 'equals' | 'clear';
  disabled?: boolean;
  gridSpan?: number;
}

function Button({
  label,
  onClick,
  variant = 'digit',
  disabled = false,
  gridSpan = 1,
}: ButtonProps) {
  const getBackgroundColor = () => {
    switch (variant) {
      case 'operator':
        return 'primary.main';
      case 'equals':
        return 'secondary.main';
      case 'clear':
        return 'error.main';
      default:
        return 'grey.800';
    }
  };

  return (
    <MuiButton
      variant="contained"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      sx={{
        minHeight: 60,
        fontSize: '1.25rem',
        fontWeight: 'bold',
        bgcolor: getBackgroundColor(),
        gridColumn: gridSpan > 1 ? `span ${gridSpan}` : undefined,
        '&:hover': {
          bgcolor: variant === 'digit' ? 'grey.700' : undefined,
        },
      }}
    >
      {label}
    </MuiButton>
  );
}

export default Button;
