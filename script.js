const container = document.querySelector(".container");
const buttons = container.querySelectorAll("button");
const display = document.querySelector(".display");
display.style.border = "solid black 2px";
let firstDigit, secondDigit, operator, result;
buttons.forEach((button) => {
  button.addEventListener("click", function (e) {
    let value = parseInt(e.target.value);
    if (e.target.value === "=") {
      result = calculate();
      displayResult();
    } else if (value && !firstDigit) {
      firstDigit = value;
      display.textContent = firstDigit;
    } else if (value && !secondDigit) {
      secondDigit = value;
      display.textContent += secondDigit;
    } else {
      operator = e.target.value;
      display.textContent += operator;
    }
  });
});

function calculate() {
  let result;
  switch (operator) {
    case "+":
      result = addDigits(firstDigit, secondDigit);
      break;
    case "-":
      result = minusDigits(firstDigit, secondDigit);
      break;
    case "*":
      result = multiplyDigits(firstDigit, secondDigit);
      break;
    case "/":
      result = divideDigits(firstDigit, secondDigit);
      break;
    default:
      break;
  }
  return result;
}

function addDigits(num1, num2) {
  return num1 + num2;
}

function minusDigits(num1, num2) {
  return num1 - num2;
}
function multiplyDigits(num1, num2) {
  return num1 * num2;
}

function divideDigits(num1, num2) {
  return num1 / num2;
}

function displayResult() {
  display.textContent = result;
}
