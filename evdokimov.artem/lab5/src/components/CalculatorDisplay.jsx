import React from 'react';

export default function CalculatorDisplay({expression, value}) {
  return (
    <div className="calculator-screen">
      <div className="calculator-expression" aria-live="off">
        {expression || '\u00A0'}
      </div>
      <output
        className="calculator-display"
        data-testid="calculator-display"
        aria-live="polite"
      >
        {value}
      </output>
    </div>
  );
}
