import {
  Box,
  Drawer,
  Typography,
  List,
  ListItemButton,
  ListItemText,
  IconButton,
  Button,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import type { HistoryEntry } from '../../types';

interface HistoryPanelProps {
  open: boolean;
  onClose: () => void;
  history: HistoryEntry[];
  onSelectEntry: (expression: string) => void;
  onClearHistory: () => void;
}

export function HistoryPanel({
  open,
  onClose,
  history,
  onSelectEntry,
  onClearHistory,
}: HistoryPanelProps) {
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      data-testid="history-panel"
      PaperProps={{
        sx: { width: 300, bgcolor: 'background.default' },
      }}
    >
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">History</Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>

        {history.length === 0 ? (
          <Typography
            variant="body2"
            color="text.secondary"
            data-testid="history-empty"
            sx={{ textAlign: 'center', py: 4 }}
          >
            No calculations yet
          </Typography>
        ) : (
          <>
            <List sx={{ maxHeight: 'calc(100vh - 150px)', overflow: 'auto' }}>
              {history.map((entry) => (
                <ListItemButton
                  key={entry.id}
                  onClick={() => onSelectEntry(entry.expression)}
                  data-testid="history-entry"
                  sx={{
                    borderRadius: 1,
                    mb: 0.5,
                    bgcolor: 'background.paper',
                  }}
                >
                  <ListItemText
                    primary={entry.expression}
                    secondary={`= ${entry.result}`}
                    primaryTypographyProps={{
                      fontFamily: 'monospace',
                      fontSize: '0.9rem',
                    }}
                    secondaryTypographyProps={{
                      fontFamily: 'monospace',
                      color: 'primary.main',
                    }}
                  />
                </ListItemButton>
              ))}
            </List>
            <Button
              fullWidth
              variant="outlined"
              color="error"
              onClick={onClearHistory}
              data-testid="clear-history-button"
              sx={{ mt: 2 }}
            >
              Clear History
            </Button>
          </>
        )}
      </Box>
    </Drawer>
  );
}
