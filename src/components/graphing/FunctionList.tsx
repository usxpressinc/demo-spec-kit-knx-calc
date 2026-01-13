import { Box, List, ListItem, IconButton, Typography, Chip } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import type { GraphFunction } from '../../types/graph';

interface FunctionListProps {
  functions: GraphFunction[];
  onRemove: (id: string) => void;
  onToggleVisibility: (id: string) => void;
}

export function FunctionList({ functions, onRemove, onToggleVisibility }: FunctionListProps) {
  if (functions.length === 0) {
    return (
      <Box data-testid="function-list" sx={{ py: 2, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          No functions added yet
        </Typography>
      </Box>
    );
  }

  return (
    <List data-testid="function-list" dense sx={{ py: 0 }}>
      {functions.map((fn, index) => (
        <ListItem
          key={fn.id}
          data-testid={`function-item-${index}`}
          data-visible={fn.visible}
          sx={{
            bgcolor: 'background.paper',
            borderRadius: 1,
            mb: 0.5,
            opacity: fn.visible ? 1 : 0.5,
          }}
          secondaryAction={
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              <IconButton
                size="small"
                onClick={() => onToggleVisibility(fn.id)}
                data-testid="toggle-visibility"
              >
                {fn.visible ? <VisibilityIcon fontSize="small" /> : <VisibilityOffIcon fontSize="small" />}
              </IconButton>
              <IconButton
                size="small"
                onClick={() => onRemove(fn.id)}
                data-testid="delete-function"
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Box>
          }
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                bgcolor: fn.color,
              }}
            />
            <Typography
              variant="body2"
              sx={{
                fontFamily: 'monospace',
                textDecoration: fn.isValid ? 'none' : 'line-through',
              }}
            >
              y = {fn.expression}
            </Typography>
            {!fn.isValid && (
              <Chip label="Invalid" size="small" color="error" sx={{ height: 20 }} />
            )}
          </Box>
        </ListItem>
      ))}
    </List>
  );
}
