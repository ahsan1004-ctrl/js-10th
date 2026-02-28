// ── State ──
let expression = '';
let justEvaluated = false;

// ── DOM refs ──
const expressionEl = document.getElementById('expression');
const resultEl     = document.getElementById('result');

// ── Helpers ──
const updateDisplay = () => {
  expressionEl.textContent = expression;
};

const isOperator = char => ['+', '-', '*', '/'].includes(char);

const getLastChar = () => expression.slice(-1);

// ── Input handler ──
const handleInput = (val) => {
  if (justEvaluated && !isOperator(val)) {
    expression = '';
    resultEl.textContent = '0';
  }
  justEvaluated = false;

  // Prevent double operators
  if (isOperator(val) && isOperator(getLastChar())) {
    expression = expression.slice(0, -1);
  }

  // Prevent starting with operator (except minus)
  if (expression === '' && isOperator(val) && val !== '-') return;

  expression += val;
  updateDisplay();
};

// ── Clear ──
document.getElementById('clear').addEventListener('click', () => {
  expression = '';
  resultEl.textContent = '0';
  expressionEl.textContent = '';
  justEvaluated = false;
});

// ── Equals ──
document.getElementById('equals').addEventListener('click', () => {
  if (!expression) return;
  try {
    const evalResult = Function(`'use strict'; return (${expression})`)();
    expressionEl.textContent = expression + ' =';
    const formatted = parseFloat(evalResult.toFixed(10)).toString();
    resultEl.textContent = formatted;
    expression = formatted;
    justEvaluated = true;
  } catch {
    resultEl.textContent = 'Error';
    expression = '';
  }
});

// ── Number & Operator buttons ──
document.querySelectorAll('[data-val]').forEach(btn => {
  btn.addEventListener('click', () => handleInput(btn.dataset.val));
});

// ── Keyboard support ──
document.addEventListener('keydown', (e) => {
  const key = e.key;
  if ('0123456789.+-*/'.includes(key)) handleInput(key);
  else if (key === 'Enter' || key === '=') document.getElementById('equals').click();
  else if (key === 'Backspace') {
    expression = expression.slice(0, -1);
    updateDisplay();
  }
  else if (key === 'Escape') document.getElementById('clear').click();
});
