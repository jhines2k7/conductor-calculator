// State management
let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetScreen = false;
let history = [];

const display = document.getElementById('display');
const previousOpDisplay = document.getElementById('previous-op');
const historyList = document.getElementById('history-list');

// Sidebar logic
const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggle-history');
const closeBtn = document.getElementById('close-sidebar');
const overlay = document.getElementById('overlay');

function toggleSidebar() {
    sidebar.classList.toggle('open');
}

if (toggleBtn) toggleBtn.addEventListener('click', toggleSidebar);
if (closeBtn) closeBtn.addEventListener('click', toggleSidebar);
if (overlay) overlay.addEventListener('click', toggleSidebar);

// Helper to update display
function updateDisplay() {
    display.textContent = currentInput;
    if (operator && previousInput) {
        let opSymbol = '';
        switch(operator) {
            case 'add': opSymbol = '+'; break;
            case 'subtract': opSymbol = '−'; break;
            case 'multiply': opSymbol = '×'; break;
            case 'divide': opSymbol = '÷'; break;
            case 'percent': opSymbol = '%'; break;
        }
        previousOpDisplay.textContent = `${previousInput} ${opSymbol}`;
    } else {
        previousOpDisplay.textContent = '';
    }
}

// Helper to update history UI
function updateHistoryUI() {
    if (!historyList) return;
    historyList.innerHTML = '';
    history.slice().reverse().forEach(item => {
        const div = document.createElement('div');
        div.className = 'group p-3 rounded-lg hover:bg-white dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all cursor-pointer';
        div.innerHTML = `
            <div class="text-xs text-slate-400 dark:text-slate-500 mb-1">Just now</div>
            <div class="text-sm text-slate-500 dark:text-slate-400">${item.calculation}</div>
            <div class="text-lg font-semibold text-slate-800 dark:text-slate-100">= ${item.result}</div>
        `;
        historyList.appendChild(div);
    });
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
    if (operator !== null && !shouldResetScreen) {
        calculate();
    }
    previousInput = currentInput;
    operator = op;
    shouldResetScreen = true;
    updateDisplay();
}

// Perform calculation using the Calculator engine
function calculate() {
    if (operator === null || shouldResetScreen) return;
    
    const a = parseFloat(previousInput);
    const b = parseFloat(currentInput);
    let result;

    try {
        let opSymbol = '';
        switch (operator) {
            case 'add':
                result = Calculator.add(a, b);
                opSymbol = '+';
                break;
            case 'subtract':
                result = Calculator.subtract(a, b);
                opSymbol = '−';
                break;
            case 'multiply':
                result = Calculator.multiply(a, b);
                opSymbol = '×';
                break;
            case 'divide':
                result = Calculator.divide(a, b);
                opSymbol = '÷';
                break;
            case 'percent':
                result = a * (b / 100);
                opSymbol = '% of';
                break;
            default:
                return;
        }
        
        const calculationString = `${a} ${opSymbol} ${b}`;
        history.push({ calculation: calculationString, result: result });
        
        currentInput = result.toString();
        operator = null;
        previousInput = '';
        updateDisplay();
        updateHistoryUI();
        shouldResetScreen = true;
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

function backspace() {
    if (shouldResetScreen) return;
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

// Event Listeners
document.querySelectorAll('button[data-number]').forEach(button => {
    button.addEventListener('click', () => appendNumber(button.dataset.number));
});

document.querySelectorAll('button[data-operator]').forEach(button => {
    button.addEventListener('click', () => setOperator(button.dataset.operator));
});

const decimalBtn = document.querySelector('button[data-decimal]');
if (decimalBtn) decimalBtn.addEventListener('click', appendDecimal);

const equalsBtn = document.getElementById('equals');
if (equalsBtn) equalsBtn.addEventListener('click', calculate);

const clearBtn = document.getElementById('clear');
if (clearBtn) clearBtn.addEventListener('click', clear);

const backspaceBtn = document.getElementById('backspace');
if (backspaceBtn) backspaceBtn.addEventListener('click', backspace);

const clearHistoryBtn = document.getElementById('clear-history');
if (clearHistoryBtn) clearHistoryBtn.addEventListener('click', () => {
    history = [];
    updateHistoryUI();
});
