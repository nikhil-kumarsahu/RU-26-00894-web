// Practical 4 - Unit 4: JavaScript Fundamentals
// Interactive Simple Calculator

const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("resultBox");
const resultText = document.getElementById("resultText");

const addBtn = document.getElementById("addBtn");
const subBtn = document.getElementById("subBtn");
const mulBtn = document.getElementById("mulBtn");
const divBtn = document.getElementById("divBtn");
const clearBtn = document.getElementById("clearBtn");

// Separate functions for each calculation
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    // Conditional statement to prevent division by zero
    if (b === 0) {
        return "Error: Cannot divide by zero.";
    }
    return a / b;
}

// Helper function to validate inputs and display result using DOM methods
function calculate(operation) {
    const val1 = num1Input.value.trim();
    const val2 = num2Input.value.trim();

    if (val1 === "" || val2 === "") {
        resultBox.classList.add("error");
        resultText.textContent = "Please enter both numbers.";
        return;
    }

    const a = Number(val1);
    const b = Number(val2);

    if (isNaN(a) || isNaN(b)) {
        resultBox.classList.add("error");
        resultText.textContent = "Please enter valid numbers.";
        return;
    }

    let answer;
    if (operation === "add") {
        answer = add(a, b);
    } else if (operation === "subtract") {
        answer = subtract(a, b);
    } else if (operation === "multiply") {
        answer = multiply(a, b);
    } else if (operation === "divide") {
        answer = divide(a, b);
    }

    if (typeof answer === "string") {
        resultBox.classList.add("error");
        resultText.textContent = answer;
    } else {
        resultBox.classList.remove("error");
        resultText.textContent = Number.isInteger(answer) ? answer : Number(answer.toFixed(6));
    }
}

// Event listeners using addEventListener()
addBtn.addEventListener("click", function () {
    calculate("add");
});

subBtn.addEventListener("click", function () {
    calculate("subtract");
});

mulBtn.addEventListener("click", function () {
    calculate("multiply");
});

divBtn.addEventListener("click", function () {
    calculate("divide");
});

clearBtn.addEventListener("click", function () {
    num1Input.value = "";
    num2Input.value = "";
    resultBox.classList.remove("error");
    resultText.textContent = "0";
});
