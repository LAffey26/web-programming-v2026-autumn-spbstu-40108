export const ERROR_TEXT = 'Ошибка';

export const OPERATION_SYMBOLS = {
  add: '+',
  subtract: '−',
  multiply: '×',
  divide: '÷',
};

export function formatNumber(value) {
  if (typeof value === 'string') {
    return value;
  }

  if (!Number.isFinite(value)) {
    return ERROR_TEXT;
  }

  const normalized = Number(value.toFixed(10));
  return Object.is(normalized, -0) ? '0' : String(normalized);
}

export function calculateBinary(leftValue, operation, rightValue) {
  const left = Number(leftValue);
  const right = Number(rightValue);

  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    return ERROR_TEXT;
  }

  if (operation === 'add') {
    return formatNumber(left + right);
  }

  if (operation === 'subtract') {
    return formatNumber(left - right);
  }

  if (operation === 'multiply') {
    return formatNumber(left * right);
  }

  if (operation === 'divide') {
    if (right === 0) {
      return ERROR_TEXT;
    }

    return formatNumber(left / right);
  }

  return formatNumber(right);
}

export function applyPercent(currentDisplay, leftValue, operation) {
  const current = Number(currentDisplay);

  if (!Number.isFinite(current)) {
    return ERROR_TEXT;
  }

  if (leftValue !== null && (operation === 'add' || operation === 'subtract')) {
    const base = Number(leftValue);
    return formatNumber((base * current) / 100);
  }

  return formatNumber(current / 100);
}

export function toggleDisplaySign(currentDisplay) {
  if (currentDisplay === ERROR_TEXT || currentDisplay === '0') {
    return currentDisplay;
  }

  if (currentDisplay.startsWith('-')) {
    return currentDisplay.slice(1);
  }

  return `-${currentDisplay}`;
}
