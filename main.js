const display = document.getElementById('display');

const btns = document.querySelectorAll('.btn');

let number1 = null;
let operator = null;
let isNewNumber = false;

btns.forEach((btn) => {
    btn.addEventListener('click', () => {
        if (btn.dataset.number) {
            if (display.value === '0' || isNewNumber === true) {
                display.value = btn.dataset.number;
            } else {
                display.value += btn.dataset.number;
            }
            isNewNumber = false;
        } else if (btn.dataset.action === 'clear') {
            display.value = '0';
            number1 = null;
            operator = null;
            isNewNumber = false;
        } else if (btn.dataset.action === 'operator') {
            number1 = display.value;
            operator = btn.dataset.operator;
            isNewNumber = true;
        } else if (btn.dataset.action === 'decimal') {
            if (isNewNumber === true) {
                display.value = '0.';
                isNewNumber = false;
            } else if (!display.value.includes('.')) {
                display.value += '.';
            }
        } else if (btn.dataset.action === 'equals') {
            let number2 = display.value;

            if (operator === '+') {
                let num1 = Number.parseFloat(number1);
                let num2 = Number.parseFloat(number2);
                let result = num1 + num2;
                display.value = result;
            } else if (operator === '-') {
                let num1 = Number.parseFloat(number1);
                let num2 = Number.parseFloat(number2);
                let result = num1 - num2;
                display.value = result;
            } else if (operator === '*') {
                let num1 = Number.parseFloat(number1);
                let num2 = Number.parseFloat(number2);
                let result = num1 * num2;
                display.value = result;
            } else if (operator === '/') {
                let num1 = Number.parseFloat(number1);
                let num2 = Number.parseFloat(number2);
                let result = num1 / num2;
                display.value = result;
            }
            isNewNumber = true;
        }
    });
});