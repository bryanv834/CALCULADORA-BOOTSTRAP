const operationDisplay = document.getElementById('operation');
const resultDisplay = document.getElementById('result');

let operation = '';

function addValue(value) {
  const lastCharacter = operation.slice(-1);
  const operators = ['+', '-', '*', '/'];

  if (operators.includes(value) && operation === '') {
    return;
  }

  if (operators.includes(value) && operators.includes(lastCharacter)) {
    operation = operation.slice(0, -1) + value;
  } else {
    operation += value;
  }

  updateScreen();
}

function updateScreen() {
  operationDisplay.textContent = formatOperation(operation);
  resultDisplay.textContent = operation || '0';
}

function clearCalculator() {
  operation = '';
  operationDisplay.textContent = '';
  resultDisplay.textContent = '0';
}

function deleteLast() {
  operation = operation.slice(0, -1);
  updateScreen();
}

function calculateResult() {
  if (operation === '') {
    return;
  }

  try {
    if (!isValidOperation(operation)) {
      throw new Error('Operación inválida');
    }

    const result = Function('return ' + operation)();

    if (!Number.isFinite(result)) {
      throw new Error('Resultado inválido');
    }

    operationDisplay.textContent = formatOperation(operation) + ' =';
    resultDisplay.textContent = Number.isInteger(result)
      ? result
      : result.toFixed(6).replace(/0+$/, '').replace(/\.$/, '');

    operation = resultDisplay.textContent;
  } catch (error) {
    operationDisplay.textContent = formatOperation(operation);
    resultDisplay.textContent = 'Error';
    operation = '';
  }
}

function isValidOperation(value) {
  return /^[0-9+\-*/.()\s]+$/.test(value);
}

function formatOperation(value) {
  return value
    .replaceAll('*', '×')
    .replaceAll('/', '÷')
    .replaceAll('-', '−');
}

document.addEventListener('keydown', function(event) {
  const key = event.key;

  if ('0123456789+-*/.'.includes(key)) {
    addValue(key);
  }

  if (key === 'Enter') {
    calculateResult();
  }

  if (key === 'Backspace') {
    deleteLast();
  }

  if (key === 'Escape') {
    clearCalculator();
  }
});
