const display = document.getElementById("display");
const toggle = document.getElementById("darkModeToggle");

// Append numbers to display
function appendNumber(number) {
  display.value += number;
}

// Append operator
function appendOperator(operator) {
  display.value += operator;
}

// Clear display
function clearDisplay() {
  display.value = "";
}

// Delete last character
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Calculate result
function calculateResult() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
}

// Keyboard support
document.addEventListener("keydown", function (e) {
  const key = e.key;

  if (!isNaN(key) || key === ".") {
    appendNumber(key);
  } else if (["+", "-", "*", "/", "%"].includes(key)) {
    appendOperator(key);
  } else if (key === "Enter") {
    e.preventDefault(); // prevent form submission
    calculateResult();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key === "Escape") {
    clearDisplay();
  }
});

// Dark mode toggle
toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
});
