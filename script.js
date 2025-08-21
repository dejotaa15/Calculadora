let expression = "";

function insertToDisplay(value) {
    const display = document.getElementById('display');

    if (value === '.') {
        const parts = display.value.split(/[^0-9]/);
        const lastPart = parts[parts.length - 1];
        if (lastPart.includes('.')) {
            return;
        }
    }
    display.value += value;
    expression += value;
}

function clean() {
    document.getElementById('display').value = '';
    expression = "";
}

function back() {
    const display = document.getElementById('display');
    display.value = display.value.slice(0, -1);
    expression = expression.slice(0, -1);
}

function result() {
    const display = document.getElementById('display');
    try {
        display.value = eval(expression);
        expression = display.value;
    } catch (error) {
        display.value = 'Error';
    }
}