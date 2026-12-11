import React from 'react';

const KEYPAD_BUTTONS = [
  {id: 'clear', label: 'C', kind: 'utility', testId: 'calculator-clear'},
  {
    id: 'negate',
    label: '±',
    kind: 'utility',
    operation: 'negate',
    testId: 'calculator-key',
    ariaLabel: 'Изменить знак',
  },
  {
    id: 'percent',
    label: '%',
    kind: 'utility',
    operation: 'percent',
    testId: 'calculator-key',
    ariaLabel: 'Процент',
  },
  {
    id: 'divide',
    label: '÷',
    value: '/',
    operation: 'divide',
    kind: 'operator',
    testId: 'calculator-key',
    ariaLabel: 'Разделить',
  },
  {id: '7', label: '7', value: '7', kind: 'digit', testId: 'calculator-key'},
  {id: '8', label: '8', value: '8', kind: 'digit', testId: 'calculator-key'},
  {id: '9', label: '9', value: '9', kind: 'digit', testId: 'calculator-key'},
  {
    id: 'multiply',
    label: '×',
    value: '*',
    operation: 'multiply',
    kind: 'operator',
    testId: 'calculator-key',
    ariaLabel: 'Умножить',
  },
  {id: '4', label: '4', value: '4', kind: 'digit', testId: 'calculator-key'},
  {id: '5', label: '5', value: '5', kind: 'digit', testId: 'calculator-key'},
  {id: '6', label: '6', value: '6', kind: 'digit', testId: 'calculator-key'},
  {
    id: 'subtract',
    label: '−',
    value: '-',
    operation: 'subtract',
    kind: 'operator',
    testId: 'calculator-key',
    ariaLabel: 'Вычесть',
  },
  {id: '1', label: '1', value: '1', kind: 'digit', testId: 'calculator-key'},
  {id: '2', label: '2', value: '2', kind: 'digit', testId: 'calculator-key'},
  {id: '3', label: '3', value: '3', kind: 'digit', testId: 'calculator-key'},
  {
    id: 'add',
    label: '+',
    value: '+',
    operation: 'add',
    kind: 'operator',
    testId: 'calculator-key',
    ariaLabel: 'Сложить',
  },
  {
    id: '0',
    label: '0',
    value: '0',
    kind: 'digit',
    wide: true,
    testId: 'calculator-key',
  },
  {
    id: 'dot',
    label: '.',
    value: '.',
    kind: 'digit',
    testId: 'calculator-key',
    ariaLabel: 'Десятичная точка',
  },
  {
    id: 'equals',
    label: '=',
    value: '=',
    kind: 'equals',
    testId: 'calculator-equals',
    ariaLabel: 'Вычислить',
  },
];

export default function CalculatorKeypad({activeOperation, onPress}) {
  return (
    <div className="calculator-keys">
      {KEYPAD_BUTTONS.map((button) => {
        const isActive =
          Boolean(button.operation) && activeOperation === button.operation;
        const classes = [
          'calculator-key',
          `calculator-key-${button.kind}`,
          button.wide ? 'calculator-key-wide' : '',
          isActive ? 'calculator-key-active' : '',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <button
            key={button.id}
            type="button"
            className={classes}
            data-testid={button.testId}
            data-value={button.value}
            data-operation={button.operation}
            aria-label={button.ariaLabel}
            aria-pressed={button.kind === 'operator' ? isActive : undefined}
            onClick={() => onPress(button)}
          >
            {button.label}
          </button>
        );
      })}
    </div>
  );
}
