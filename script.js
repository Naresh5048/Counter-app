// Initial State
let count = 0;

// Selecting Elements
const display = document.getElementById('counter-display');
const plusBtn = document.getElementById('plus-btn');
const minusBtn = document.getElementById('minus-btn');

/**
 * Updates the UI based on the current count
 */
function updateUI() {
    display.innerText = count;

    // Optional visual cue when reaching limits
    if (count === 10 || count === 0) {
        display.classList.add('limit-reached');
    } else {
        display.classList.remove('limit-reached');
    }
}

// Plus Button Logic
plusBtn.addEventListener('click', () => {
    // Static behavior: only increment if less than 10
    if (count < 10) {
        count++;
        updateUI();
    } else {
        console.log("Maximum limit reached. Button is now static.");
    }
});

// Minus Button Logic
minusBtn.addEventListener('click', () => {
    // Static behavior: only decrement if greater than 0
    if (count > 0) {
        count--;
        updateUI();
    } else {
        console.log("Minimum limit reached. Button is now static.");
    }
});

// Run on page load
updateUI();