import { useState, useEffect, useCallback } from 'react';
import { Paper, Box, Button, IconButton } from '@mui/material';
import HistoryIcon from '@mui/icons-material/History';
import { Display } from '../common/Display';
import { ScientificKeypad } from './ScientificKeypad';
import { SummationDialog } from '../common/SummationDialog';
import { HistoryPanel } from '../common/HistoryPanel';
import { useCalculator } from '../../hooks/useCalculator';

export function ScientificCalculator() {
  const {
    expression,
    result,
    history,
    angleUnit,
    appendToExpression,
    evaluate,
    clear,
    backspace,
    setAngleUnit,
    setExpression,
    clearHistory,
  } = useCalculator();

  const [summationOpen, setSummationOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      const key = event.key;

      if (/^[0-9]$/.test(key)) {
        appendToExpression(key);
      } else if (key === '.') {
        appendToExpression('.');
      } else if (key === '+') {
        appendToExpression('+');
      } else if (key === '-') {
        appendToExpression('-');
      } else if (key === '*') {
        appendToExpression('*');
      } else if (key === '/') {
        appendToExpression('/');
      } else if (key === '^') {
        appendToExpression('^');
      } else if (key === '(') {
        appendToExpression('(');
      } else if (key === ')') {
        appendToExpression(')');
      } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        evaluate();
      } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clear();
      } else if (key === 'Backspace') {
        backspace();
      }
    },
    [appendToExpression, evaluate, clear, backspace]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  const handleUseSummationResult = useCallback((value: number) => {
    setExpression(value.toString());
  }, [setExpression]);

  const handleSelectHistoryEntry = useCallback((expr: string) => {
    setExpression(expr);
    setHistoryOpen(false);
  }, [setExpression]);

  return (
    <Paper
      elevation={8}
      sx={{
        p: 2,
        borderRadius: 2,
        width: '100%',
        maxWidth: 400,
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <IconButton
            onClick={() => setHistoryOpen(true)}
            data-testid="history-toggle"
            size="small"
          >
            <HistoryIcon />
          </IconButton>
        </Box>
        <Display
          expression={expression}
          result={result?.isError ? null : result?.value?.toString() ?? null}
          error={result?.isError ? result.errorMessage ?? 'Error' : null}
          angleUnit={angleUnit}
          onAngleUnitChange={setAngleUnit}
        />
        <ScientificKeypad
          onInput={appendToExpression}
          onEvaluate={evaluate}
          onClear={clear}
          onBackspace={backspace}
        />
        <Button
          variant="outlined"
          onClick={() => setSummationOpen(true)}
          data-testid="summation-button"
          sx={{ fontFamily: 'serif', fontSize: '1.2rem' }}
        >
          Σ Summation
        </Button>
      </Box>
      <SummationDialog
        open={summationOpen}
        onClose={() => setSummationOpen(false)}
        onUseResult={handleUseSummationResult}
      />
      <HistoryPanel
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        history={history}
        onSelectEntry={handleSelectHistoryEntry}
        onClearHistory={clearHistory}
      />
    </Paper>
  );
}
