import { useState } from 'react';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import darkTheme from './theme/darkTheme';
import { ScientificCalculator } from './components/scientific/ScientificCalculator';
import { GraphingCalculator } from './components/graphing/GraphingCalculator';
import { ModeToggle } from './components/common/ModeToggle';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import type { CalculatorMode } from './types';

function App() {
  const [mode, setMode] = useState<CalculatorMode>('scientific');

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <ErrorBoundary>
        <Box
          sx={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'background.default',
            p: 2,
          }}
        >
          <Box sx={{ mb: 2 }}>
            <ModeToggle currentMode={mode} onModeChange={setMode} />
          </Box>

          <Box data-testid="calculator-display" sx={{ width: '100%', maxWidth: 400 }}>
            {mode === 'scientific' ? (
              <Box data-testid="scientific-calculator">
                <ScientificCalculator />
              </Box>
            ) : (
              <Box data-testid="graphing-calculator">
                <GraphingCalculator />
              </Box>
            )}
          </Box>
        </Box>
      </ErrorBoundary>
    </ThemeProvider>
  );
}

export default App;
