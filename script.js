
let currentValue = '0';
let previousValue = '';
let operator = null;
let waitingForOperand = false;

const currentDisplay = document.getElementById('currentDisplay');
const previousDisplay = document.getElementById('previousDisplay');

function updateDisplay() {
    currentDisplay.textContent = currentValue;
    if (operator && previousValue) {
        previousDisplay.textContent = `${previousValue} ${operator}`;
    } else {
        previousDisplay.textContent = '';
    }
}

function inputNumber(num) {
    if (waitingForOperand) {
        currentValue = num;
        waitingForOperand = false;
    } else {
        currentValue = currentValue === '0' ? num : currentValue + num;
    }
    updateDisplay();
}

function inputDecimal() {
    if (waitingForOperand) {
        currentValue = '0.';
        waitingForOperand = false;
    } else if (currentValue.indexOf('.') === -1) {
        currentValue += '.';
    }
    updateDisplay();
}

function inputOperator(nextOperator) {
    const inputValue = parseFloat(currentValue);

    if (previousValue === '') {
        previousValue = currentValue;
    } else if (operator) {
        const result = performCalculation();
        currentValue = String(result);
        previousValue = String(result);
    }

    waitingForOperand = true;
    operator = nextOperator;
    
    document.querySelectorAll('.btn-operator').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.querySelector(`[data-operator="${nextOperator}"]`)?.classList.add('active');
    
    updateDisplay();
}

function performCalculation() {
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);

    if (isNaN(prev) || isNaN(current)) return current;

    let result = 0;
    
    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '−':
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '÷':
            result = current !== 0 ? prev / current : 'Error';
            break;
        case '%':
            result = prev % current;
            break;
    }

    return typeof result === 'number' ? Math.round(result * 100000000) / 100000000 : result;
}


function calculate() {
    if (operator && previousValue !== '') {
        const result = performCalculation();
        currentValue = String(result);
        previousValue = '';
        operator = null;
        waitingForOperand = true;
        
        document.querySelectorAll('.btn-operator').forEach(btn => {
            btn.classList.remove('active');
        });
        
        updateDisplay();
    }
}

function clearAll() {
    currentValue = '0';
    previousValue = '';
    operator = null;
    waitingForOperand = false;
    
    
    document.querySelectorAll('.btn-operator').forEach(btn => {
        btn.classList.remove('active');
    });
    
    updateDisplay();
}

function deleteLast() {
    if (!waitingForOperand) {
        currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : '0';
        updateDisplay();
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') {
        inputNumber(e.key);
    } else if (e.key === '.') {
        inputDecimal();
    } else if (e.key === '+') {
        inputOperator('+');
    } else if (e.key === '-') {
        inputOperator('−');
    } else if (e.key === '*') {
        inputOperator('×');
    } else if (e.key === '/') {
        e.preventDefault();
        inputOperator('÷');
    } else if (e.key === '%') {
        inputOperator('%');
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
    } else if (e.key === 'Escape') {
        clearAll();
    } else if (e.key === 'Backspace') {
        e.preventDefault();
        deleteLast();
    }
});

updateDisplay();