const display = document.getElementById('display');

function appendValue(value) {
    if (display.value === '0' && !isNaN (value)) {
        display.value = value; 
    } else {
    display.value += value;
    }
}

function clearDisplay () {
    display.value = '0';
}

function deleteLast () {
    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
    } else {
        display.value = '0';
    }
}

function calculate () {
    try {
        const result = eval (display.value);
        display.value = Number(result.toFixed(7));
    } catch (error) {
        display.value = 'Erro';
        setTimeout(clearDisplay, 1500);
        }
}

function percentage() {
    try {
        let expression = display.value;

        let match = expression.match(/(\d+\.?\d*)([\+\-\*\/])(\d+\.?\d*)$/);

        if (match) {
            let valor1 = parseFloat(match[1]);
            let operador = match[2];
            let valor2 = parseFloat(match[3]);

            let percentual = (valor1 * valor2) / 100;

            display.value = valor1 + operador + percentual;
        } else {
            display.value = eval(expression) / 100;
        }
    } catch (error) {
        display.value = 'Erro';
        setTimeout(clearDisplay, 1500);
    }
}