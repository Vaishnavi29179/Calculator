const display = document.getElementById('display');

// Append number or dot
function appendNumber(num) {
  display.value += num;
}

// Append operators
function appendOperator(op) {
  const lastChar = display.value.slice(-1);
  if (!['+', '-', '*', '/', '%'].includes(lastChar)) {
    display.value += op;
  }
}

// Clear screen
function clearDisplay() {
  display.value = '';
}

// Calculate square
function square() {
  if (display.value !== '') {
    display.value = Math.pow(parseFloat(display.value), 2);
  }
}

// Calculate square root
function squareRoot() {
  if (display.value !== '') {
    display.value = Math.sqrt(parseFloat(display.value)).toFixed(5);
  }
}

// Evaluate expression
function calculate() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    alert("Invalid Expression");
  }
}

// Copy result
function copyResult() {
  if (display.value !== '') {
    navigator.clipboard.writeText(display.value);
    alert("Result copied to clipboard!");
  }
}

// Keyboard support
document.addEventListener('keydown', (e) => {
  const key = e.key;

  if (!isNaN(key) || ['+', '-', '*', '/', '%', '.'].includes(key)) {
    display.value += key;
  } else if (key === 'Enter') {
    calculate();
  } else if (key === 'Backspace') {
    display.value = display.value.slice(0, -1);
  } else if (key.toLowerCase() === 'c') {
    clearDisplay();
  }
});

