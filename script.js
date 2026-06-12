// Variable to store the current count
let count = 0;

// Find the display element and buttons by their ids
const display = document.getElementById('display');
const increaseBtn = document.getElementById('increaseBtn');
const decreaseBtn = document.getElementById('decreaseBtn');
const resetBtn = document.getElementById('resetBtn');

// Function to update the display
function updateDisplay() {
  display.textContent = count;
}

// Increase button - adds 1
increaseBtn.addEventListener('click', function () {
  count += 1;
  updateDisplay();
});

// Decrease button - subtracts 1
decreaseBtn.addEventListener('click', function () {
  count -= 1;
  updateDisplay();
});

// Reset button - sets count back to 0
resetBtn.addEventListener('click', function () {
  count = 0;
  updateDisplay();
});