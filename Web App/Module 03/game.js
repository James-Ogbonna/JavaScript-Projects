// const for elements that never change
const scoreDisplay = document.getElementById("scoreDisplay");
const statusMsg = document.getElementById("statusMsg");
const addBtn = document.getElementById("addBtn");
const subtractBtn = document.getElementById("subtractBtn");
const resetBtn = document.getElementById("resetBtn");

// let for the score because it WILL change
let score = 0;
// This function updates what the user sees on screen
const updateDisplay = () => {
  scoreDisplay.textContent = `Score: ${score}`;
  // Change the colour based on the score value
  if (score > 0) {
    scoreDisplay.style.color = "green";
  } else if (score < 0) {
    scoreDisplay.style.color = "red";
  } else {
    scoreDisplay.style.color = "black";
  }
};
// Add 1 to the score
addBtn.addEventListener("click", () => {
  score += 1; // same as: score = score + 1
  statusMsg.textContent = "Point added!";
  updateDisplay();
});
// Subtract 1 from the score
subtractBtn.addEventListener("click", () => {
  score -= 1;
  statusMsg.textContent = "Point removed.";
  updateDisplay();
});
// Reset to zero
resetBtn.addEventListener("click", () => {
  score = 0; // reassign the variable
  statusMsg.textContent = "Score reset to zero.";
  updateDisplay();
});
