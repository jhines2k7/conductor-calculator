// State management
let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetScreen = false;

const display = document.getElementById('display');

// Helper to update display
function updateDisplay() {
    display.textContent = currentInput;
}

// Logic to handle numbers
function appendNumber(number) {
    if (currentInput === '0' || shouldResetScreen) {
        currentInput = number;
        shouldResetScreen = false;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

// Logic to handle decimals
function appendDecimal() {
    if (shouldResetScreen) {
        currentInput = '0.';
        shouldResetScreen = false;
    } else if (!currentInput.includes('.')) {
        currentInput += '.';
    }
    updateDisplay();
}

// Logic to handle operators
function setOperator(op) {
    if (operator !== null) {
        calculate();
    }
    previousInput = currentInput;
    operator = op;
    shouldResetScreen = true;
}

// Perform calculation using the Calculator engine
function calculate() {
    if (operator === null || shouldResetScreen) return;
    
    const a = parseFloat(previousInput);
    const b = parseFloat(currentInput);
    let result;

    try {
        switch (operator) {
            case 'add':
                result = Calculator.add(a, b);
                break;
            case 'subtract':
                result = Calculator.subtract(a, b);
                break;
            case 'multiply':
                result = Calculator.multiply(a, b);
                break;
            case 'divide':
                result = Calculator.divide(a, b);
                break;
            default:
                return;
        }
        currentInput = result.toString();
        operator = null;
        updateDisplay();
    } catch (error) {
        currentInput = 'Error';
        updateDisplay();
        shouldResetScreen = true;
    }
}

// Clear the calculator
function clear() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    shouldResetScreen = false;
    updateDisplay();
}

// Event Listeners
document.querySelectorAll('button[data-number]').forEach(button => {
    button.addEventListener('click', () => appendNumber(button.dataset.number));
});

document.querySelectorAll('button[data-operator]').forEach(button => {
    button.addEventListener('click', () => setOperator(button.dataset.operator));
});

document.querySelector('button[data-decimal]').addEventListener('click', appendDecimal);
document.getElementById('equals').addEventListener('click', calculate);
document.getElementById('clear').addEventListener('click', clear);
