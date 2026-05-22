const calc = createCalculator();

// ======================================
const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', () => {
  const html = document.documentElement;
  if (html.dataset.theme === 'dark') {
    html.dataset.theme = 'light';
  } else {
    html.dataset.theme = 'dark';
  }
});

// ======================================

const buttonsDiv = document.querySelector('.buttons');

buttonsDiv.addEventListener('click', function (e) {
  const action = e.target.dataset.action;
  const value = e.target.dataset.value;

  switch (action) {
    case 'digit':
      calc.pressDigit(value)
      break;
    case 'operator':
      calc.pressOperator(value)
      break;
    case 'decimal':
      calc.pressDecimal(value)
      break;
    case "negate":
      calc.pressNegate(value)
      break;
    case "equals":
      calc.pressEquals()
      break;
    case 'percent':
      calc.pressPercent()
      break;
    case 'clear':
      calc.pressClear()
      break;
    case "backspace":
      calc.pressBackspace()
      break;
  }
  document.getElementById('display').textContent = calc.getDisplay();
  document.getElementById('expression').textContent = calc.getExpression();

});


// ======================================
function createCalculator() {
  let digits = '';
  let pendingOperator = null;
  let previousValue = null;
  let finalResult = null;
  let history = '';

  function pressDigit(digit) {
    if (finalResult !== null) history = '';
    finalResult = null;
    digits += digit;
    history += digit;
  }

  function getDisplay() {
    if (finalResult !== null) {
      return finalResult
    }
    else {
      return digits || 0
    }
  }


  function pressOperator(op) {
    if (finalResult === null) {
      previousValue = digits;
      pendingOperator = op;
      digits = ''
      history += " " + op + " "
    } else {
      previousValue = finalResult;
      pendingOperator = op;
      digits = '';
      finalResult = null
      history = 'ANS' + " " + op + " "
    }
  }

  function pressDecimal() {
    if (!digits.includes('.')) {
      digits += "."
    }
  }

  function pressNegate() {
    if (finalResult !== null) {
      finalResult = -Number(finalResult);
    } else {
      digits = String(-Number(digits));
    }
  }

  function pressEquals() {
    if (pendingOperator === null) return;
    finalResult = calculate(previousValue, digits, pendingOperator);
    history += ' =';
    previousValue = null;
    pendingOperator = null;
    digits = '';
  }

  function pressPercent() {
    if (finalResult !== null) {
      finalResult = Number(finalResult) / 100;
    } else {
      digits = String(Number(digits) / 100);
    }
  }

  function pressClear() {
    digits = '';
    pendingOperator = null;
    previousValue = null;
    finalResult = null
    history = " "
  }

  function pressBackspace() {
    if (finalResult !== null) return;
    digits = digits.slice(0, -1);
    history = history.slice(0, -1)
  }

  function getExpression() {
    return history
  }

  function calculate(num1, num2, op) {
    switch (op) {
      case "+":
        return Number(num1) + Number(num2);
      case "-":
        return Number(num1) - Number(num2);
      case "*":
        return Number(num1) * Number(num2);
      case "/":
        if (num2 === '0') return "Error!";
        return Number(num1) / Number(num2);
      default:
        return num2;
    }

  }

  return { pressDigit, getDisplay, pressOperator, pressEquals, pressDecimal, pressNegate, pressPercent, pressClear, pressBackspace, getExpression }

}



