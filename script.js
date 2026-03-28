var display = document.getElementById("current-operand");
var current = "0";
var previous = "";
var operator = "";

function updateDisplay() {
    display.innerText = current;
}

function addNum(num) {
    if (current === "0") {
        current = num;
    } else {
        current = current + num;
    }
    updateDisplay();
}

function setOp(op) {
    operator = op;
    previous = current;
    current = "0";
}

function calculate() {
    var a = parseFloat(previous);
    var b = parseFloat(current);
    var res = 0;

    if (operator == "+") res = a + b;
    if (operator == "-") res = a - b;
    if (operator == "*") res = a * b;
    if (operator == "/") res = a / b;

    current = res.toString();
    operator = "";
    updateDisplay();
}

function clearAll() {
    current = "0";
    previous = "";
    operator = "";
    updateDisplay();
}

function plusMinus() {
    current = (parseFloat(current) * -1).toString();
    updateDisplay();
}

function percent() {
    current = (parseFloat(current) / 100).toString();
    updateDisplay();
}
