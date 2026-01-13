type Operator = '+' | '-' | '*' | '/';

interface Token {
  type: 'number' | 'operator';
  value: string;
}

function tokenize(expression: string): Token[] {
  const tokens: Token[] = [];
  let currentNumber = '';

  for (const char of expression) {
    if ('0123456789.'.includes(char)) {
      currentNumber += char;
    } else if ('+-*/'.includes(char)) {
      if (currentNumber) {
        tokens.push({ type: 'number', value: currentNumber });
        currentNumber = '';
      }
      tokens.push({ type: 'operator', value: char });
    }
  }

  if (currentNumber) {
    tokens.push({ type: 'number', value: currentNumber });
  }

  return tokens;
}

function applyOperator(left: number, operator: Operator, right: number): number {
  switch (operator) {
    case '+':
      return left + right;
    case '-':
      return left - right;
    case '*':
      return left * right;
    case '/':
      return left / right;
  }
}

function evaluateTokens(tokens: Token[]): number {
  if (tokens.length === 0) return 0;
  if (tokens.length === 1 && tokens[0].type === 'number') {
    return parseFloat(tokens[0].value);
  }

  const numbers: number[] = [];
  const operators: Operator[] = [];

  for (const token of tokens) {
    if (token.type === 'number') {
      numbers.push(parseFloat(token.value));
    } else {
      operators.push(token.value as Operator);
    }
  }

  let i = 0;
  while (i < operators.length) {
    if (operators[i] === '*' || operators[i] === '/') {
      const result = applyOperator(numbers[i], operators[i], numbers[i + 1]);
      numbers.splice(i, 2, result);
      operators.splice(i, 1);
    } else {
      i++;
    }
  }

  let result = numbers[0];
  for (let j = 0; j < operators.length; j++) {
    result = applyOperator(result, operators[j], numbers[j + 1]);
  }

  return result;
}

export function formatResult(num: number): string {
  if (!Number.isFinite(num)) return 'Error';
  if (Math.abs(num) > 999999999999999) return 'Overflow';

  const fixed = num.toFixed(8);
  return parseFloat(fixed).toString();
}

export function evaluate(expression: string): string {
  if (!expression || expression.trim() === '') {
    return '0';
  }

  try {
    const tokens = tokenize(expression);

    if (tokens.length === 0) {
      return '0';
    }

    const result = evaluateTokens(tokens);

    if (!Number.isFinite(result)) {
      return 'Error';
    }

    return formatResult(result);
  } catch {
    return 'Error';
  }
}
