import React, {useCallback, useEffect, useState} from 'react';
import {
  ERROR_TEXT,
  OPERATION_SYMBOLS,
  applyPercent,
  calculateBinary,
  toggleDisplaySign,
} from './calculator.js';
import CalculatorDisplay from './components/CalculatorDisplay.jsx';
import CalculatorKeypad from './components/CalculatorKeypad.jsx';

const KEY_TO_OPERATION = {
  '+': 'add',
  '-': 'subtract',
  '*': 'multiply',
  '/': 'divide',
};

const INITIAL_STATE = {
  display: '0',
  leftOperand: null,
  operation: null,
  waitingForOperand: false,
  expression: '',
};

export default function App() {
  const [state, setState] = useState(INITIAL_STATE);

  const handleDigit = useCallback((digit) => {
    setState((prev) => {
      if (prev.display === ERROR_TEXT || prev.waitingForOperand) {
        return {
          ...prev,
          display: digit,
          waitingForOperand: false,
          expression: prev.operation ? prev.expression : '',
        };
      }

      if (prev.display === '0') {
        return {
          ...prev,
          display: digit,
        };
      }

      if (prev.display.replace('-', '').length >= 15) {
        return prev;
      }

      return {
        ...prev,
        display: `${prev.display}${digit}`,
      };
    });
  }, []);

  const handleDecimal = useCallback(() => {
    setState((prev) => {
      if (prev.display === ERROR_TEXT || prev.waitingForOperand) {
        return {
          ...prev,
          display: '0.',
          waitingForOperand: false,
          expression: prev.operation ? prev.expression : '',
        };
      }

      if (prev.display.includes('.')) {
        return prev;
      }

      return {
        ...prev,
        display: `${prev.display}.`,
      };
    });
  }, []);

  const handleOperation = useCallback((nextOperation) => {
    setState((prev) => {
      if (prev.display === ERROR_TEXT) {
        return INITIAL_STATE;
      }

      const symbol = OPERATION_SYMBOLS[nextOperation];

      if (
        prev.leftOperand !== null &&
        prev.operation &&
        !prev.waitingForOperand
      ) {
        const result = calculateBinary(
          prev.leftOperand,
          prev.operation,
          prev.display,
        );

        if (result === ERROR_TEXT) {
          return {
            ...INITIAL_STATE,
            display: ERROR_TEXT,
            expression: `${prev.leftOperand} ${OPERATION_SYMBOLS[prev.operation]} ${prev.display} =`,
          };
        }

        return {
          display: result,
          leftOperand: result,
          operation: nextOperation,
          waitingForOperand: true,
          expression: `${result} ${symbol}`,
        };
      }

      return {
        ...prev,
        leftOperand: prev.display,
        operation: nextOperation,
        waitingForOperand: true,
        expression: `${prev.display} ${symbol}`,
      };
    });
  }, []);

  const handleEquals = useCallback(() => {
    setState((prev) => {
      if (prev.display === ERROR_TEXT) {
        return INITIAL_STATE;
      }

      if (prev.leftOperand === null || !prev.operation) {
        return prev;
      }

      const rightOperand = prev.display;
      const result = calculateBinary(
        prev.leftOperand,
        prev.operation,
        rightOperand,
      );
      const symbol = OPERATION_SYMBOLS[prev.operation];

      return {
        display: result,
        leftOperand: null,
        operation: null,
        waitingForOperand: true,
        expression: `${prev.leftOperand} ${symbol} ${rightOperand} =`,
      };
    });
  }, []);

  const handlePercent = useCallback(() => {
    setState((prev) => {
      if (prev.display === ERROR_TEXT) {
        return INITIAL_STATE;
      }

      const nextValue = applyPercent(
        prev.display,
        prev.leftOperand,
        prev.operation,
      );

      return {
        ...prev,
        display: nextValue,
        waitingForOperand: false,
      };
    });
  }, []);

  const handleToggleSign = useCallback(() => {
    setState((prev) => {
      if (prev.display === ERROR_TEXT) {
        return INITIAL_STATE;
      }

      return {
        ...prev,
        display: toggleDisplaySign(prev.display),
      };
    });
  }, []);

  const handleBackspace = useCallback(() => {
    setState((prev) => {
      if (prev.display === ERROR_TEXT || prev.waitingForOperand) {
        return prev;
      }

      if (
        prev.display.length <= 1 ||
        (prev.display.length === 2 && prev.display.startsWith('-'))
      ) {
        return {
          ...prev,
          display: '0',
        };
      }

      return {
        ...prev,
        display: prev.display.slice(0, -1),
      };
    });
  }, []);

  const handleClear = useCallback(() => {
    setState(INITIAL_STATE);
  }, []);

  const handleButtonPress = useCallback(
    (button) => {
      if (button.id === 'clear') {
        handleClear();
        return;
      }

      if (button.id === 'equals') {
        handleEquals();
        return;
      }

      if (button.operation === 'percent') {
        handlePercent();
        return;
      }

      if (button.operation === 'negate') {
        handleToggleSign();
        return;
      }

      if (button.operation) {
        handleOperation(button.operation);
        return;
      }

      if (button.value === '.') {
        handleDecimal();
        return;
      }

      if (button.value) {
        handleDigit(button.value);
      }
    },
    [
      handleClear,
      handleDecimal,
      handleDigit,
      handleEquals,
      handleOperation,
      handlePercent,
      handleToggleSign,
    ],
  );

  useEffect(() => {
    const onKeyDown = (event) => {
      if (/^\d$/.test(event.key)) {
        event.preventDefault();
        handleDigit(event.key);
        return;
      }

      if (event.key === '.' || event.key === ',') {
        event.preventDefault();
        handleDecimal();
        return;
      }

      if (event.key in KEY_TO_OPERATION) {
        event.preventDefault();
        handleOperation(KEY_TO_OPERATION[event.key]);
        return;
      }

      if (event.key === '%') {
        event.preventDefault();
        handlePercent();
        return;
      }

      if (event.key === 'Enter' || event.key === '=') {
        event.preventDefault();
        handleEquals();
        return;
      }

      if (event.key === 'Backspace') {
        event.preventDefault();
        handleBackspace();
        return;
      }

      if (event.key === 'Escape' || event.key === 'Delete') {
        event.preventDefault();
        handleClear();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [
    handleBackspace,
    handleClear,
    handleDecimal,
    handleDigit,
    handleEquals,
    handleOperation,
    handlePercent,
  ]);

  return (
    <div className="calculator-page">
      <section className="calculator-card" aria-label="Калькулятор">
        <header className="calculator-header">
          <p className="calculator-subtitle">Лабораторная работа 5</p>
          <h1 className="calculator-title">Калькулятор</h1>
        </header>

        <CalculatorDisplay
          expression={state.expression}
          value={state.display}
        />

        <CalculatorKeypad
          activeOperation={state.waitingForOperand ? state.operation : null}
          onPress={handleButtonPress}
        />
      </section>
    </div>
  );
}
