import React, {StrictMode, useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import './styles.css';

const ERROR = 'Ошибка';
const SYMBOLS = {add: '+', subtract: '−', multiply: '×', divide: '÷'};
const KEY_OPS = {'+': 'add', '-': 'subtract', '*': 'multiply', '/': 'divide'};

const KEYS = [
  {id: 'clear', label: 'C', kind: 'utility', testId: 'calculator-clear'},
  {id: 'negate', label: '±', op: 'negate', kind: 'utility'},
  {id: 'percent', label: '%', op: 'percent', kind: 'utility'},
  {id: 'divide', label: '÷', val: '/', op: 'divide', kind: 'operator'},
  {id: '7', label: '7', val: '7'},
  {id: '8', label: '8', val: '8'},
  {id: '9', label: '9', val: '9'},
  {id: 'multiply', label: '×', val: '*', op: 'multiply', kind: 'operator'},
  {id: '4', label: '4', val: '4'},
  {id: '5', label: '5', val: '5'},
  {id: '6', label: '6', val: '6'},
  {id: 'subtract', label: '−', val: '-', op: 'subtract', kind: 'operator'},
  {id: '1', label: '1', val: '1'},
  {id: '2', label: '2', val: '2'},
  {id: '3', label: '3', val: '3'},
  {id: 'add', label: '+', val: '+', op: 'add', kind: 'operator'},
  {id: '0', label: '0', val: '0', wide: true},
  {id: 'dot', label: '.', val: '.'},
  {
    id: 'equals',
    label: '=',
    val: '=',
    kind: 'equals',
    testId: 'calculator-equals',
  },
];

const INITIAL = {display: '0', left: null, op: null, waiting: false, expr: ''};

function formatNumber(num) {
  if (!Number.isFinite(num)) {
    return ERROR;
  }
  const clean = Number(num.toFixed(10));
  return Object.is(clean, -0) ? '0' : String(clean);
}

function compute(left, op, right) {
  const a = Number(left);
  const b = Number(right);
  if (op === 'add') {
    return formatNumber(a + b);
  }
  if (op === 'subtract') {
    return formatNumber(a - b);
  }
  if (op === 'multiply') {
    return formatNumber(a * b);
  }
  if (op === 'divide') {
    return b === 0 ? ERROR : formatNumber(a / b);
  }
  return formatNumber(b);
}

function App() {
  const [state, setState] = useState(INITIAL);

  const applyAction = (action) => {
    setState((prev) => {
      if (action.type === 'clear') {
        return INITIAL;
      }

      if (prev.display === ERROR) {
        if (action.type === 'digit') {
          return {
            ...INITIAL,
            display: action.value === '.' ? '0.' : action.value,
          };
        }
        return INITIAL;
      }

      if (action.type === 'digit') {
        if (prev.waiting) {
          return {
            ...prev,
            display: action.value === '.' ? '0.' : action.value,
            waiting: false,
            expr: prev.op ? prev.expr : '',
          };
        }
        if (action.value === '.' && prev.display.includes('.')) {
          return prev;
        }
        if (prev.display === '0' && action.value !== '.') {
          return {...prev, display: action.value};
        }
        return {...prev, display: `${prev.display}${action.value}`};
      }

      if (action.type === 'negate') {
        if (prev.display === '0') {
          return prev;
        }
        const next = prev.display.startsWith('-')
          ? prev.display.slice(1)
          : `-${prev.display}`;
        return {...prev, display: next};
      }

      if (action.type === 'percent') {
        const current = Number(prev.display);
        const value =
          prev.left !== null && (prev.op === 'add' || prev.op === 'subtract')
            ? (Number(prev.left) * current) / 100
            : current / 100;
        return {...prev, display: formatNumber(value), waiting: false};
      }

      if (action.type === 'backspace') {
        if (prev.waiting) {
          return prev;
        }
        if (
          prev.display.length <= 1 ||
          (prev.display.length === 2 && prev.display.startsWith('-'))
        ) {
          return {...prev, display: '0'};
        }
        return {...prev, display: prev.display.slice(0, -1)};
      }

      if (action.type === 'op') {
        const nextOp = action.value;
        if (prev.left !== null && prev.op && !prev.waiting) {
          const res = compute(prev.left, prev.op, prev.display);
          if (res === ERROR) {
            return {...INITIAL, display: ERROR};
          }
          return {
            display: res,
            left: res,
            op: nextOp,
            waiting: true,
            expr: `${res} ${SYMBOLS[nextOp]}`,
          };
        }
        return {
          ...prev,
          left: prev.display,
          op: nextOp,
          waiting: true,
          expr: `${prev.display} ${SYMBOLS[nextOp]}`,
        };
      }

      if (action.type === 'equals' && prev.left !== null && prev.op) {
        const res = compute(prev.left, prev.op, prev.display);
        return {
          display: res,
          left: null,
          op: null,
          waiting: true,
          expr: `${prev.left} ${SYMBOLS[prev.op]} ${prev.display} =`,
        };
      }

      return prev;
    });
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (/^\d$/.test(event.key) || event.key === '.' || event.key === ',') {
        event.preventDefault();
        applyAction({
          type: 'digit',
          value: event.key === ',' ? '.' : event.key,
        });
      } else if (event.key in KEY_OPS) {
        event.preventDefault();
        applyAction({type: 'op', value: KEY_OPS[event.key]});
      } else if (event.key === '%') {
        event.preventDefault();
        applyAction({type: 'percent'});
      } else if (event.key === 'Enter' || event.key === '=') {
        event.preventDefault();
        applyAction({type: 'equals'});
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        applyAction({type: 'backspace'});
      } else if (event.key === 'Escape' || event.key === 'Delete') {
        event.preventDefault();
        applyAction({type: 'clear'});
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handlePress = (key) => {
    if (key.id === 'clear') {
      applyAction({type: 'clear'});
    } else if (key.id === 'equals') {
      applyAction({type: 'equals'});
    } else if (key.op === 'negate' || key.op === 'percent') {
      applyAction({type: key.op});
    } else if (key.op) {
      applyAction({type: 'op', value: key.op});
    } else {
      applyAction({type: 'digit', value: key.val});
    }
  };

  return (
    <div className="calculator-page">
      <section className="calculator-card" aria-label="Калькулятор">
        <h1 className="calculator-title">Калькулятор</h1>
        <div className="calculator-screen">
          <div className="calculator-expression">{state.expr || '\u00A0'}</div>
          <output
            className="calculator-display"
            data-testid="calculator-display"
            aria-live="polite"
          >
            {state.display}
          </output>
        </div>
        <div className="calculator-keys">
          {KEYS.map((key) => {
            const active = state.waiting && state.op === key.op;
            const cls = [
              'calculator-key',
              key.kind ? `calculator-key-${key.kind}` : '',
              key.wide ? 'calculator-key-wide' : '',
              active ? 'calculator-key-active' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <button
                key={key.id}
                type="button"
                className={cls}
                data-testid={key.testId || 'calculator-key'}
                data-value={key.val}
                data-operation={key.op}
                onClick={() => handlePress(key)}
              >
                {key.label}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

const rootElement = document.querySelector('[data-testid="app"]');

if (!rootElement) {
  throw new Error('Корневой элемент приложения не найден.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
